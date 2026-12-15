# API and integration

Load one module in a browser client (or use the umbrella). Each component emits `enamel-orbit-change` on an effective user state change. Events bubble and cross the shadow root. Programmatic setters are silent and present the final state immediately. Read or write properties after `customElements.whenDefined` in framework integrations.

| Component | Initial state | Value and event.detail |
| --- | --- | --- |
| [Wire Loop](../wire-loop/README.md) | `{"value": 32}` | 0–100 percent; emits {value}. |
| [Enamel Pour](../enamel-pour/README.md) | `{"count": 0}` | Count value 0–4; emits {count}. |
| [Bloom Glint](../bloom-glint/README.md) | `{"layers": 3}` | Bitmask 1 teal, 2 rose, 4 violet; emits {layers}. |
| [Furnace Aperture](../furnace-aperture/README.md) | `{"open": false}` | Boolean open; emits {open}. Visual instrument only. |
| [Sector Gauge](../sector-gauge/README.md) | `{"count": 0}` | Quarter-turn index 0–3 with wrap; emits {count}. |
| [Glass Clarity](../glass-clarity/README.md) | `{"material": "translucent"}` | value frosted, translucent, or clear; emits {material}. |
| [Die Set](../die-set/README.md) | `{"yaw": -8, "pitch": 11}` | value {yaw,pitch}, integer −24 to +24 mm per axis. Emits {yaw,pitch}. |
| [Cool Halo](../cool-halo/README.md) | `{"value": 30}` | 0–100 visual percent; emits {value}. Not a physical temperature or safety instrument. |

For single-key controls write `element.value` (aliases: Furnace Aperture also exposes `open`); Die Set takes an object. Initial attributes use each schema key, except Glass Clarity reads `value` and Furnace Aperture uses the presence of `open`. Controls read initial attributes on connection and do not observe mutations. Numeric inputs clamp and round; Events update your state synchronously; animations are not a promise that an external operation succeeded.

These elements are browser-only and are not form-associated. For an application form mirror values into named fields, handle reset yourself and validate submitted values normally. The shadow structure and Canvas paths are not public APIs.


## Integration example

In the [studio recipe](../examples/studio-recipe/index.html), the guest page reads `wire.value`, `glass.value` and `die.value` into local JSON. It listens only for effective user changes, draws feedback separately, and sets all three public properties without treating programmatic restore as fresh input. Set two-axis values as an object and avoid inferring their relationship from visual translation. Use [Integration](INTEGRATION.md) for browser imports, SSR and packaging.
