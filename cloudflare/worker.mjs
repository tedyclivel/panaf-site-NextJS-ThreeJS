// Keep OpenNext's generated handler and named exports for all non-video requests.
import next from '../.open-next/worker.js';
import { videoResponse, isVideoRequest } from './video-range.mjs';
export * from '../.open-next/worker.js';

export default {
  ...next,
  async fetch(request, env, ctx) {
    if (isVideoRequest(request)) return videoResponse(request, env.ASSETS);
    return next.fetch(request, env, ctx);
  }
};
