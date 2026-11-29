import test from "node:test";
import assert from "node:assert/strict";
import * as mod from "../src/index.js";

test("@sloptrap/angular SSR safety, attribution footer, and badge formatting", async () => {
  assert.equal(mod.ATTRIBUTION_TEXT, "Powered by SlopTrap");
  assert.equal(mod.ATTRIBUTION_URL, "https://sloptrap.github.io/");
  assert.equal(await mod.ensureRulesPanelDefined(async () => { throw new Error("must not run on server"); }), false);

  const html = mod.renderSettingsSectionHtml({ site: "youtube", verifiedOnly: true });
  assert.match(html, /<sloptrap-rules-panel site="youtube" verified-only><\/sloptrap-rules-panel>/);
  assert.match(html, /<a href="https:\/\/sloptrap\.github\.io\/" target="_blank" rel="noopener">Powered by SlopTrap<\/a>/);

  const creative = mod.formatVerdictBadge({ classification: "creative_ai", channel_tag: "creative-content", action: "allow" });
  assert.equal(creative.tone, "emerald");
  assert.equal(creative.dimThumbnail, false);

  const slop = mod.formatVerdictBadge({ classification: "slop", channel_tag: "slop-news-chyron", action: "block", score: 89 });
  assert.equal(slop.tone, "crimson");
  assert.equal(slop.dimThumbnail, true);
  assert.equal(slop.label, "Slop · News Chyron · 89");

  const ssrAdapter = new mod.SlopTrapAngularAdapter({ isBrowser: false });
  assert.equal(await ssrAdapter.initBrowserPanel(), false);
  assert.equal(ssrAdapter.attributionUrl, "https://sloptrap.github.io/");
  assert.equal(ssrAdapter.badgeFor({ classification: "slop", channel_tag: "slop-documentary", action: "block", score: 88 }).label, "Slop · Documentary · 88");
});
