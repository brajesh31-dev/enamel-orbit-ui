# Accessibility

The native controls and their text communicate the selection. Canvas is an illustration of that selection, not a required control or a substitute for a label.

| Control | Keyboard | Information to check |
| --- | --- | --- |
| Wire Loop | Tab to range; arrows, Home and End | Selected percent |
| Enamel Pour | Tab to fill and clear; Enter or Space | Count of filled cells, including empty and full |
| Bloom Glint | Tab to each petal; Space | Three independent checkbox states |
| Furnace Aperture | Tab to button; Enter or Space | Open or closed state |
| Sector Gauge | Tab to buttons; Enter or Space | Current quarter-turn selection |
| Glass Clarity | Tab to select; use native choice keys | Frosted, translucent or clear label |
| Die Set | Tab to each axis or Center; arrows/Home/End on each axis; Enter/Space on Center | Two labeled offsets |
| Cool Halo | Tab to range; arrows, Home and End | Visual cooling percent, not temperature |

## Reduced motion

With `prefers-reduced-motion: reduce`, the art renders the settled state immediately. Values, text, and user events are unchanged. No workflow requires timing an input to the illustration. To compare the two modes, use the same documented keyboard interaction in each and check that the final value is identical.

## Integrating safely

Place each control under a heading or label that describes its job in your application. Keep the visible focus treatment when theming the host. Don't infer state from the hue of glass, a shadow, an animation frame, or elapsed time. Use the [public values and events](docs/API.md) and supply application feedback separately when a save or external operation succeeds or fails. These components are not form-associated; the host owns form labels, submission and reset behavior for mirrored fields.

## Verification checklist

- Navigate an isolated [demo](https://brajesh31-dev.github.io/enamel-orbit-ui/) with Tab, Shift+Tab and the native keys above. Check focus is visible, names identify controls and their text matches state.
- Check a narrow viewport and zoom for clipped labels or unreachable actions.
- Repeat with reduced motion and confirm the final state and event payload do not change.
- Use your supported screen readers to verify names, roles and current values in the host app. The automated Chromium checks verify documented interactions and reduced-motion behavior, not full assistive-technology coverage or certification.

Report a reproducible issue with the component, browser, input device and expected result. Include assistive technology and version if relevant, but no personal information.


For a consuming application, include the control name in the surrounding content, preserve text and native focus, and use an appropriate live region only for genuinely new host feedback. Use equal native inputs under default and reduced motion to compare state parity. Test forced colors, zoom, and the screen readers your application supports. See [Compatibility](COMPATIBILITY.md) and [Support](SUPPORT.md).
