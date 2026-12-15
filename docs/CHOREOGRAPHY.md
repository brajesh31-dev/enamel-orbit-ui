# Motion choreography: substrate, contact and settle

![Wire, fill, and aperture frames captured from Chromium](visuals/contact-study.png)

An Enamel Orbit interaction has two separate tracks. Native input commits a logical state immediately, while Canvas illustrates a sequence of material responses. A glass highlight following the tool is a visual relationship, not a transaction. The [material sources](MATERIALS.md) are context for the visual language, not how-to instructions.

| Effect | Lead layer | Follow-through | Independent meaning |
| --- | --- | --- | --- |
| Wire Loop | Metal mandrel shoes | Wire contour and inner partition bend | Native range in percent |
| Enamel Pour | Fill tool advances | Color rises inside its own cell | Bounded count, reversible one at a time |
| Bloom Glint | Selected petal | Specular response and ribs react | Checked states and bitmask |
| Aperture | Eight blades clear | Glowing curved glass reaches outer frame | Boolean |
| Sector Gauge | Outer selection starts | Counterweight catches up | Wrapped index 0–3 |
| Glass Clarity | Coarse material choice | Etching separates from reflection | Named finish |
| Die Set | Guide point moves | Matte target and tool keep distinct poses | Two signed axes |
| Cool Halo | Ring changes | Each ring and center color settles independently | Visual percent only |

```mermaid
sequenceDiagram
  participant User
  participant Control as Native control
  participant Host
  participant Canvas
  User->>Control: Input
  Control-->>Host: Current accepted detail
  alt reduced motion
    Control->>Canvas: Final pose
  else normal motion
    Control->>Canvas: Lead, intermediate response, settle
  end
```

Compare a frozen initial, intermediate and settled frame without conflating a visual paint with a new decision. After a rapid reversal confirm the displayed value and new geometry agree. With no change pending, no animation should keep running. Verify the [accessible behaviors](../ACCESSIBILITY.md) and [workflow](VERIFICATION.md) rather than relying on captions alone.
