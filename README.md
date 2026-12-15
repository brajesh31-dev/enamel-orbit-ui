# Enamel Orbit UI

![An illustrated enamel medallion, curved brass partitions and luminous glass cells](docs/visuals/hero.svg)

[![Open the live studio](https://img.shields.io/badge/Demo-Enamel%20studio-237a83)](https://brajesh31-dev.github.io/enamel-orbit-ui/) [![GitHub Release v1.0.0](https://img.shields.io/badge/Release-v1.0.0-64455e)](https://github.com/brajesh31-dev/enamel-orbit-ui/releases/tag/v1.0.0) [![GitHub Packages: 8 standalone](https://img.shields.io/badge/GitHub%20Packages-8%20standalone-233e5d)](https://github.com/brajesh31-dev/enamel-orbit-ui/packages) [![MIT license](https://img.shields.io/badge/License-MIT-95684c)](LICENSE)

**Web Components · Canvas art · Custom elements · Motion design**

**An imagined enamel studio you can operate, not just watch.**

Bend a wire loop after its mandrel shoes move, fill four separate glaze cells, or open an eight-blade aperture and watch the glow reach its frame. Turn a weighted bezel, inspect etched glass, or position an independent die on two etched axes. Enamel Orbit pairs original procedural art with eight real browser controls and no runtime dependency.

[**Live studio**](https://brajesh31-dev.github.io/enamel-orbit-ui/) · [Collection](#collection) · [Quickstart](#quickstart) · [Technical documents](docs/README.md) · [Distribution](#distribution) · [Release v1.0.0](https://github.com/brajesh31-dev/enamel-orbit-ui/releases/tag/v1.0.0) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md)

## Contents

- [🎛️ Collection](#collection)
- [🎞️ Choreography study](#choreography-study)
- [⚡ Quickstart](#quickstart)
- [🧩 Reuse a control in a host](#reuse-a-control-in-a-host)
- [📦 Distribution](#distribution)
- [✅ Development and verification](#development-and-verification)
- [License and community](#license-and-community)

## Collection

| Component | Element | Studio action | Install from GitHub Packages |
| --- | --- | --- | --- |
| [Wire Loop](https://brajesh31-dev.github.io/enamel-orbit-ui/wire-loop/) · [API](wire-loop/README.md) | `<enamel-orbit-wire-loop>` | Move two mandrel shoes apart; the wire contour and adjoining partition bend after the shoes lead. | `npm install @brajesh31-dev/enamel-orbit-ui-wire-loop@1.0.0` |
| [Enamel Pour](https://brajesh31-dev.github.io/enamel-orbit-ui/enamel-pour/) · [API](enamel-pour/README.md) | `<enamel-orbit-enamel-pour>` | Complete or undo one pour at a time; molten-color graphics rise behind the moving tool and stay within four separate cells. | `npm install @brajesh31-dev/enamel-orbit-ui-enamel-pour@1.0.0` |
| [Bloom Glint](https://brajesh31-dev.github.io/enamel-orbit-ui/bloom-glint/) · [API](bloom-glint/README.md) | `<enamel-orbit-bloom-glint>` | Select three glass petals independently; their surface highlights and the neighboring metal ribs respond. | `npm install @brajesh31-dev/enamel-orbit-ui-bloom-glint@1.0.0` |
| [Furnace Aperture](https://brajesh31-dev.github.io/enamel-orbit-ui/furnace-aperture/) · [API](furnace-aperture/README.md) | `<enamel-orbit-furnace-aperture>` | Release an eight-blade aperture; the blades clear before the curved enamel glow reaches the frame. | `npm install @brajesh31-dev/enamel-orbit-ui-furnace-aperture@1.0.0` |
| [Sector Gauge](https://brajesh31-dev.github.io/enamel-orbit-ui/sector-gauge/) · [API](sector-gauge/README.md) | `<enamel-orbit-sector-gauge>` | Turn a weighted bezel a quarter rotation; a brass counterweight lags the outer selection ring. | `npm install @brajesh31-dev/enamel-orbit-ui-sector-gauge@1.0.0` |
| [Glass Clarity](https://brajesh31-dev.github.io/enamel-orbit-ui/glass-clarity/) · [API](glass-clarity/README.md) | `<enamel-orbit-glass-clarity>` | Select frosted, translucent, or clear enamel and see the underlying guilloche separate from the reflection. | `npm install @brajesh31-dev/enamel-orbit-ui-glass-clarity@1.0.0` |
| [Die Set](https://brajesh31-dev.github.io/enamel-orbit-ui/die-set/) · [API](die-set/README.md) | `<enamel-orbit-die-set>` | Move a two-axis punch over a guide grid; its die and separate target shadow reveal the selected offset. | `npm install @brajesh31-dev/enamel-orbit-ui-die-set@1.0.0` |
| [Cool Halo](https://brajesh31-dev.github.io/enamel-orbit-ui/cool-halo/) · [API](cool-halo/README.md) | `<enamel-orbit-cool-halo>` | Move a visual cooling level; concentric rings travel separately while a hot center settles to a cooler color. | `npm install @brajesh31-dev/enamel-orbit-ui-cool-halo@1.0.0` |

## Choreography study

![Chromium motion frames showing a bending wire, filling enamel cell and aperture glow](docs/visuals/contact-study.png)

The metal shoes lead the bending wire. The fill tool passes before glass coats its cell. The aperture opens in a different sequence from the glow, and on cooldown the rings and color settle at separate rates. The motion is illustrative, not an accurate historical tool or thermal simulation or an external confirmation. See [material notes and sources](docs/MATERIALS.md).

## Quickstart

Play with the development Pages URL without a package:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/enamel-orbit-ui/wire-loop/wire-loop.js"></script>
<enamel-orbit-wire-loop></enamel-orbit-wire-loop>
~~~

That URL is a moving preview, not a pinned release. For a local checkout, run `python3 -m http.server 8000 --bind 127.0.0.1` and open the gallery or any of its standalone routes. Use a browser entry point; do not import these element classes during SSR.

~~~js
await import('./bloom-glint/bloom-glint.js');
const proof = document.querySelector('enamel-orbit-bloom-glint');
proof.addEventListener('enamel-orbit-change', (event) => {
  console.log(event.detail.layers);
});
~~~

## Reuse a control in a host

Open the [studio recipe example](examples/studio-recipe/index.html) to combine **Wire Loop**, **Glass Clarity**, and **Die Set** into one local visual preset. The example reads semantic values, never pixels or animation frames. Try changing a control, reading the preset as JSON, and restoring it without triggering a second user event.

The elements are not form-associated. A host owns field names, validation, submission, and what it stores. The [integration guide](docs/INTEGRATION.md) covers client imports, standalone packages, and hydration. Compare the original [choreography](docs/CHOREOGRAPHY.md) in normal and reduced motion before making material changes.

## Distribution

| Channel | Status |
| --- | --- |
| GitHub Pages | [Live studio and isolated demos](https://brajesh31-dev.github.io/enamel-orbit-ui/) |
| GitHub Releases | [v1.0.0](https://github.com/brajesh31-dev/enamel-orbit-ui/releases/tag/v1.0.0): standalone tarballs, browser ZIP and checksums |
| GitHub Packages | [Published packages](https://github.com/brajesh31-dev/enamel-orbit-ui/packages), one umbrella plus eight standalone controls; requires GitHub Packages authentication |
| Public npm (npmjs.com) | Not published; the install commands above use the GitHub npm registry |

To use the table’s install commands, configure your project’s `.npmrc` to route this scope to GitHub Packages:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

Authenticate with a credential that has package read access and keep the token outside version control. Then install a standalone package such as `npm install @brajesh31-dev/enamel-orbit-ui-bloom-glint@1.0.0`; import it from your browser entry point and render `<enamel-orbit-bloom-glint></enamel-orbit-bloom-glint>`. For a no-auth alternative, download its tarball from the tagged release and install the downloaded file with npm.

Run `npm pack ./bloom-glint --ignore-scripts` from the root to get a standalone tarball, then install that local path in a browser app. The umbrella `@brajesh31-dev/enamel-orbit-ui` registers all eight or exposes one subpath per control.

## Development and verification

~~~sh
npm ci --ignore-scripts
npm test
npm run build
npm run test:packages
npm run test:browser
~~~

The [verification guide](docs/VERIFICATION.md) separates browser timing, docs, hosted security results and existing artifact digests. The browser test uses Chromium and the built Pages routes. Set `CHROME_PATH` if necessary. For keyboard and reduced-motion support see [ACCESSIBILITY](ACCESSIBILITY.md). The [API](docs/API.md) documents initial values, user events and integration limits. Read [RELEASE](RELEASE.md) before publishing.

## License and community

Use the [quickstart](QUICKSTART.md) for a short walkthrough, or the [documentation index](docs/README.md) for cross-platform verification, compatibility, asset notes and troubleshooting. See [Support](SUPPORT.md), [Code of Conduct](CODE_OF_CONDUCT.md), [Contributing](CONTRIBUTING.md), and [Security](SECURITY.md) for ways to participate.

Original code and procedural artwork © 2026 [Brajesh Kumar](https://github.com/brajesh31-dev), [MIT](LICENSE). Museum sources are linked for design context only; collection images and inscriptions are not used.
See [Notice](NOTICE.md), [Privacy](PRIVACY.md), and [Limitations](DISCLAIMER.md). The studio controls represent visual parameters, not real material settings or actual apparatus.
