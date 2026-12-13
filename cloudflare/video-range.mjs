// The four checked-in videos are small (largest approximately 2 MiB).
// Only these assets use the Worker; all other requests retain OpenNext behavior.
const paths = new Set(["/videos/interieur-preview.mp4","/videos/interieur.mp4","/videos/vie-preview.mp4","/videos/vie.mp4"]);
export const isVideoRequest = request =>
  ['GET', 'HEAD'].includes(request.method) && paths.has(new URL(request.url).pathname);

export function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if (!m || (!m[1] && !m[2])) return null;
  if (!Number.isSafeInteger(size) || size <= 0) return false;
  if (m[1]) {
    const start = Number(m[1]), last = m[2] ? Number(m[2]) : size - 1;
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(last) || start >= size || last < start) return false;
    return { start, end: Math.min(size - 1, last) };
  }
  const suffix = Number(m[2]);
  if (!Number.isSafeInteger(suffix) || suffix === 0) return false;
  return { start: Math.max(0, size - suffix), end: size - 1 };
}

export async function videoResponse(request, assets) {
  const range = request.headers.get('Range');
  if (!range || request.method === 'HEAD') {
    const response = await assets.fetch(request);
    const headers = new Headers(response.headers);
    if (response.ok) headers.set('Accept-Ranges', 'bytes');
    return new Response(request.method === 'HEAD' ? null : response.body, { status: response.status, headers });
  }
  // Request the complete representation without conditional/range headers,
  // because the local asset runtime can ignore Range.
  const response = await assets.fetch(new Request(request.url));
  if (!response.ok) return response;
  const data = await response.arrayBuffer(), size = data.byteLength;
  const headers = new Headers(response.headers);
  headers.delete('Content-Encoding');
  headers.delete('Content-Range');
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Content-Type', 'video/mp4');
  const ifRange = request.headers.get('If-Range');
  const etag = headers.get('ETag');
  const matches = !ifRange || (etag && !etag.startsWith('W/') && ifRange === etag) || ifRange === headers.get('Last-Modified');
  const selection = matches ? parseRange(range, size) : null;
  if (selection === false) {
    headers.set('Content-Range', 'bytes */' + size);
    headers.set('Content-Length', '0');
    return new Response(null, { status: 416, headers });
  }
  if (!selection) {
    headers.set('Content-Length', String(size));
    return new Response(data, { status: 200, headers });
  }
  const { start, end } = selection;
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(data.slice(start, end + 1), { status: 206, headers });
}
