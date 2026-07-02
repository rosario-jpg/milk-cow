/// <reference types="@cloudflare/workers-types" />

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    // ── Redirects ────────────────────────────────────────────
    // Add your redirect rules here. Examples:

    // Redirect /old-page to / (301 permanent)
    if (path === '/old-home' || path === '/old-home/') {
      return Response.redirect(new URL('/', url), 301);
    }

    // Redirect /shop to /#products (302 temporary)
    if (path === '/shop' || path === '/shop/') {
      return Response.redirect(new URL('/#products', url), 302);
    }

    // Redirect /contact-us to /#contact
    if (path === '/contact-us' || path === '/contact-us/') {
      return Response.redirect(new URL('/#contact', url), 301);
    }

    // ── All other requests → served from assets/ ────────────
    // Cloudflare Workers with `assets` config handles this
    // automatically. If we get here and no asset matched,
    // fall back to the index (SPA-friendly).
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

interface Env {
  ASSETS: Fetcher;
}
