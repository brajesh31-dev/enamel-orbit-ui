# Troubleshooting

| Symptom | Check |
| --- | --- |
| The custom element has no drawing | Serve over HTTP; confirm module MIME and that the specific tag is defined |
| One demo registers every control | Import a leaf or subpath instead of the umbrella |
| A Pages doc visual works on GitHub but fails on the site | Verify docs were staged and the link is relative to the project subpath |
| Changing a property produces no event | Programmatic assignment is intentionally silent; attach your listener to native changes |
| Die Set yaw changed and pitch didn't | The axes are independent; expected unless the host explicitly changes both |
| Aperture moves without a glow or skips intermediate paint | Check motion settings and validate the Boolean output independently |
| A host form misses settings | The components are not form-associated. Mirror to named inputs and read actual form data |
| Package install fails | Check authorized GitHub Packages scope and exact version; verify tagged tarball as an offline fallback |

For a report, include the instrument, exact browser/route/version, action, motion preference, expected native output and observed drawing or event. Do not post real manufacturing designs, credentials or unrelated personal data. Use [Support](../SUPPORT.md) for ordinary bugs and [Security](../SECURITY.md) for vulnerabilities.
