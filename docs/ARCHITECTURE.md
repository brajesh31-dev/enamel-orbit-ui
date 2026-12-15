# Enamel Orbit architecture

[Studio](https://brajesh31-dev.github.io/enamel-orbit-ui/) · [API](API.md) · [Accessibility](../ACCESSIBILITY.md) · [Release checks](../RELEASE.md)

## Browser entry points

`index.html` is the studio gallery, `enamel-orbit-ui.js` is the umbrella module, and each top-level component is also its own entry point. For example, `wire-loop/wire-loop.js` registers only `<enamel-orbit-wire-loop>`. Keep a standalone module free of sibling imports and network assets so it can be used on its own. The test suite checks that the slug, tag, package name, demo route and export all agree.

| Layer | Responsibility |
| --- | --- |
| Native input in shadow DOM | Labels, keyboard behavior and logical user choices |
| Public values and events | Clamped or normalized values and synchronous `enamel-orbit-change` on effective user changes |
| Canvas artwork | An illustration of state, not the only path to information or interaction |
| Per-component folder | Browser module, isolated demo, API README, license and package manifest |
| Build and verification tools | Copy the explicit Pages inputs, stamp the source SHA, and test standalone packages and browser routes |

## Follow a Wire Loop interaction

1. The operator moves the labeled range with a pointer or keyboard.
2. The value becomes the logical 0–100 position; the component exposes that value and reports an effective user change.
3. The native control and textual output represent the choice. The drawing lets the brass guides lead the slower curve of the wire.
4. The drawing stops updating at rest. With reduced motion, it goes directly to the settled frame without changing the value or event contract.

Programmatic setters are silent. Use them when restoring state without recording another user gesture. An integration that uses server rendering should register modules in the browser and wait for `customElements.whenDefined` before reading or writing values. The component isn't a successful form control; mirror its value into a named field if the host submits it.

## Add a control without breaking the library

Choose a distinct input and state model before drawing effects. Give it a browser-only standalone entry, an isolated demo, a documented event/value contract and its own manifest. Test keyboard, touch, reduced motion and the isolated install before linking the gallery, umbrella or build allowlist. Keep existing tags, event payloads, subpath exports and Pages routes available. Artwork and sources belong in the relevant files; preserve any license or attribution notices.

## Distribution boundaries

Pages is a moving preview: `version.json` identifies the deployed commit. The tagged release carries immutable archives and checksums. The GitHub npm registry is a separate install channel from npmjs.com, and an install on one doesn't prove a publication on the other.


## From input to a host update

```mermaid
flowchart LR
  G[Gallery] --> U[Umbrella]
  Demo[Standalone route] --> M[Independent module]
  U --> M
  I[Native input] --> S[Normalize state]
  M --> I
  S --> V[Text and native control state]
  S --> A[Procedural Canvas follows state]
  S --> H[Effective user event reaches host]
  B[Programmatic preset] --> S
```

A programmatic setter doesn't emit the host event; the diagram's user event belongs to the native-input branch. Theme, Canvas approach and animation state are internal. The [studio recipe](../examples/studio-recipe/index.html) demonstrates hydrating values, committing a user change, and restoring defaults without firing another event. A renderer's frame is not a submit or persistence boundary. See [Integration](INTEGRATION.md).
