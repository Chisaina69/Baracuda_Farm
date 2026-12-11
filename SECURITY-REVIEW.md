# Security Review Summary

## Resolved findings

| # | Severity | Package | Vulnerability | Confidence |
|---|----------|---------|---------------|------------|
| 1 | High | `vite` | Vite launch-editor command execution advisory in affected 8.2.0-8.2.2 versions | 10/10 |
| 2 | High | `source-map-js` | Event-loop denial of service through indexed source-map section offsets in versions 1.0.0-1.2.1 | 10/10 |

## Remediation

- Ran `npm audit fix`.
- Updated Vite to 8.4.2.
- Updated `source-map-js` to 1.3.0.
- Updated [package-lock.json](package-lock.json) with the remediated dependency tree.

## Verification

- `npm audit --omit=dev`: 0 vulnerabilities.
- `npm run build`: passed.
