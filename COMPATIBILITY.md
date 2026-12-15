# Compatibility

Cloisonné-style instruments need native custom elements, Shadow DOM, ES modules and Canvas 2D, served over HTTP. Client entry points should be imported on the client in server-rendered sites. Node 22+ is declared for maintainer commands; CI uses pinned Node 24 and the runner's Chromium.

| Verified surface | Scope |
| --- | --- |
| Desktop Chromium | Eight native controls, composed state, Canvas timing and separate routes |
| 390px touch emulation | Layout, taps, semantic inputs and reduced-motion end poses |
| Offline package | Nine imports with exact intended tag boundaries |
| Assistive technology and other engines | Test the actual browser and reader combinations you support; no blanket certification |

The drawing does not replace labels or state. See [Accessibility](ACCESSIBILITY.md) and [Verification](docs/VERIFICATION.md).
