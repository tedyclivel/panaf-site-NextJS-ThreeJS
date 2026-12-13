import { describe, expect, it, vi } from 'vitest';
import { isVideoRequest, parseRange, videoResponse } from '../../cloudflare/video-range.mjs';

const url = 'https://panaf.example/videos/vie.mp4';
const bytes = Uint8Array.from({ length: 20 }, (_, i) => i);
const asset = () => ({ fetch: vi.fn(async (req: Request) => new Response(req.method === 'HEAD' ? null : bytes, { headers: { 'Content-Length': '20', 'Content-Type': 'video/mp4', ETag: '"video-v1"' } })) });
const request = (range: string, extra: Record<string,string> = {}) => new Request(url, {headers: {Range: range, ...extra}});

describe('Cloudflare video ranges', () => {
  it('intercepts only the four video assets', () => {
    expect(isVideoRequest(new Request(url))).toBe(true);
    expect(isVideoRequest(new Request('https://panaf.example/api/contact'))).toBe(false);
    expect(isVideoRequest(new Request(url, {method:'POST'}))).toBe(false);
  });
  it('parses bounded, open-ended, suffix and invalid ranges', () => {
    expect(parseRange('bytes=2-5',20)).toEqual({start:2,end:5});
    expect(parseRange('bytes=18-',20)).toEqual({start:18,end:19});
    expect(parseRange('bytes=-3',20)).toEqual({start:17,end:19});
    expect(parseRange('bytes=18-99',20)).toEqual({start:18,end:19});
    expect(parseRange('bytes=20-',20)).toBe(false);
    expect(parseRange('bytes=-0',20)).toBe(false);
    expect(parseRange('bytes=0-1,3-4',20)).toBeNull();
  });
  it('returns the exact requested bytes even when the asset binding ignores Range', async () => {
    const a=asset(),r=await videoResponse(request('bytes=2-5'),a);
    expect(r.status).toBe(206);
    expect(r.headers.get('Content-Range')).toBe('bytes 2-5/20');
    expect(r.headers.get('Content-Length')).toBe('4');
    expect([...new Uint8Array(await r.arrayBuffer())]).toEqual([2,3,4,5]);
    expect(a.fetch.mock.calls[0][0].headers.has('Range')).toBe(false);
  });
  it('returns 416 for an unsatisfiable range',async()=>{
    const r=await videoResponse(request('bytes=20-'),asset());
    expect(r.status).toBe(416);expect(r.headers.get('Content-Range')).toBe('bytes */20');
  });
  it('honors If-Range and normal HEAD requests',async()=>{
    const stale=await videoResponse(request('bytes=0-1',{'If-Range':'"stale"'}),asset());
    expect(stale.status).toBe(200);expect((await stale.arrayBuffer()).byteLength).toBe(20);
    const fresh=await videoResponse(request('bytes=0-1',{'If-Range':'"video-v1"'}),asset());
    expect(fresh.status).toBe(206);
    const head=await videoResponse(new Request(url,{method:'HEAD'}),asset());
    expect(head.status).toBe(200);expect(head.headers.get('Accept-Ranges')).toBe('bytes');expect((await head.arrayBuffer()).byteLength).toBe(0);
  });
});
