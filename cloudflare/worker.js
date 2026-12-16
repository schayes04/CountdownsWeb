// The site itself is the static files in _site/, which Cloudflare serves without running
// this script. The script only exists for the daily rebuild: the days-until calculator's
// popular dates and the home page's seasonal link are built from that day's date, so the
// site has to be rebuilt every morning.
export default {
  // Reached only if a request matches no file; answers with the site's 404 page.
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },

  // Runs on the cron in wrangler.jsonc.
  async scheduled(controller, env) {
    if (!env.DEPLOY_HOOK_URL) {
      throw new Error("DEPLOY_HOOK_URL secret is not set, so the daily rebuild can't start.");
    }
    const response = await fetch(env.DEPLOY_HOOK_URL, { method: "POST" });
    if (!response.ok) {
      throw new Error(`Deploy hook returned ${response.status}: ${await response.text()}`);
    }
  },
};
