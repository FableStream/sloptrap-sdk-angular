import { ATTRIBUTION_TEXT, ATTRIBUTION_URL, ensureRulesPanelDefined, formatVerdictBadge, renderSettingsSectionHtml } from "./shared.mjs";

export { ATTRIBUTION_TEXT, ATTRIBUTION_URL, ensureRulesPanelDefined, formatVerdictBadge, renderSettingsSectionHtml };

/**
 * SSR-safe Angular controller/service helper (`isPlatformBrowser` compatible).
 * Call `initBrowserPanel()` inside `ngAfterViewInit()` when running in browser platform.
 */
export class SlopTrapAngularAdapter {
  constructor({ isBrowser = typeof window !== "undefined", loader } = {}) {
    this.isBrowser = Boolean(isBrowser);
    this.loader = loader;
    this.attributionText = ATTRIBUTION_TEXT;
    this.attributionUrl = ATTRIBUTION_URL;
  }

  async initBrowserPanel() {
    if (!this.isBrowser) return false;
    return ensureRulesPanelDefined(this.loader);
  }

  badgeFor(verdict) {
    return formatVerdictBadge(verdict);
  }
}
