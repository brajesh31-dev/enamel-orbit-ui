# Integrate Enamel Orbit UI

## Load exactly what the page needs

For an unbundled page, serve the module with the correct JavaScript MIME type from your own site. When you only need Wire Loop, load its standalone file:

```html
<script type="module" src="./wire-loop/wire-loop.js"></script>
<enamel-orbit-wire-loop></enamel-orbit-wire-loop>
```

The umbrella registers all eight tags. Its subpath `@brajesh31-dev/enamel-orbit-ui/wire-loop` and the independent package `@brajesh31-dev/enamel-orbit-ui-wire-loop` are two ways of loading only one tag. Don't mix competing definitions for the same tag. In SSR, load the browser module during hydration then wait for `customElements.whenDefined` before reading it.

## Choose a distribution

Use GitHub Packages only after configuring `@brajesh31-dev:registry=https://npm.pkg.github.com` and an authorized credential outside the source. Pin `@brajesh31-dev/enamel-orbit-ui@1.0.0` or the relevant leaf. For offline use, get the tarball from the [v1.0.0 release](https://github.com/brajesh31-dev/enamel-orbit-ui/releases/tag/v1.0.0) and compare it against the checksum file; a browser ZIP can serve instead of a bundler. Scope and authentication are properties of that registry, not of public npm.

## Create one source of truth for studio settings

Select which values are meaningful. Read state and respond to the composed `enamel-orbit-change` event; the drawing and shadow-private nodes are not APIs. Set values silently when hydrating a preset. A user should not see their saved preset duplicated when the host applies it. If submitting a form, mirror the values to named inputs, validate them, and handle reset in the host because these elements are not form-associated.

The [studio recipe](../examples/studio-recipe/index.html) has three independent leaves, reads a JSON preview, and applies or resets a visual preset without network calls. See [API](API.md) for keys and [Privacy](../PRIVACY.md) for host boundaries.
