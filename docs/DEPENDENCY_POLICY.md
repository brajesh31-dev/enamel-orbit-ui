# Dependency policy

The project has no runtime package dependencies. Playwright is a dev dependency locked for browser verification; it does not belong in the published component bundles. Review any proposed new runtime package against native platform features, isolation, install surface, license, and whether it compromises local demos.

Install from the lockfile without unnecessary lifecycle scripts, test exact SHA, and review Dependabot pull requests plus native findings. The CodeQL and redacted repository secret and malware checks are independent of registry integrity or GitHub's native alert panels. A green workflow does not dismiss an existing advisory. Keep permissions narrow and do not disclose credential values in any test output.

A release requires the applicable gates in [Release](../RELEASE.md); no credential or version change is authorized by a Pages maintenance commit. Use [Security](../SECURITY.md) when an update involves a sensitive finding.
