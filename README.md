# SlopTrap Angular SDK (`@sloptrap/angular`)

SSR-safe integration of [`@sloptrap/sdk`](https://github.com/FableStream/sloptrap-sdk-javascript) for **Angular** applications. Defers Web Component registration (`<sloptrap-rules-panel>`) to browser mount/hydration, formats 3-tier `clean` / `creative_ai` / `slop` thumbnail badges, and renders the required visible `"Powered by SlopTrap"` attribution link in the settings footer.

## Quick Start

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA, AfterViewInit, Inject, PLATFORM_ID } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { SlopTrapAngularAdapter } from "@sloptrap/angular";

@Component({
  selector: "app-sloptrap-settings",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <section>
      <sloptrap-rules-panel site="youtube" verified-only></sloptrap-rules-panel>
      <footer><a [href]="adapter.attributionUrl" target="_blank" rel="noopener">{{ adapter.attributionText }}</a></footer>
    </section>
  `,
})
export class SlopTrapSettingsComponent implements AfterViewInit {
  adapter: SlopTrapAngularAdapter;
  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.adapter = new SlopTrapAngularAdapter({ isBrowser: isPlatformBrowser(platformId) });
  }
  ngAfterViewInit() { this.adapter.initBrowserPanel(); }
}
```

## Attribution & License

See [LICENSE](LICENSE). When your application has a settings page or is a self-hosted site, keep the visible `"Powered by SlopTrap"` link to `https://sloptrap.github.io/` at the bottom of that settings page or site.
