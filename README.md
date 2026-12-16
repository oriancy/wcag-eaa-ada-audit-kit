# WCAG 2.2 AA · EU EAA / BFSG · ADA Title II (April 2026) Audit Kit (MIT)

Zero-dependency WCAG 2.2 AA contrast ratio CLI + regulatory compliance checklists accompanying **[AccessProof](https://accessproof.oriancy.com)** (100% local, zero-overlay Chrome MV3 accessibility auditor).

- **Install Chrome Extension (LIVE on Chrome Web Store):** [AccessProof Chrome MV3](https://chromewebstore.google.com/detail/oldlknepcjfpgdcncgkldpnkiahfeinc)
- **Free Browser Contrast Checker (0 Upload):** [https://accessproof.oriancy.com/contrast-checker.html](https://accessproof.oriancy.com/contrast-checker.html)
- **Sample Client Print-PDF Report:** [https://accessproof.oriancy.com/sample-report.html](https://accessproof.oriancy.com/sample-report.html)

## Quickstart

```bash
node contrast.mjs '#141413' '#F7F5F0'
node --test test.mjs
```

## Why Zero-Overlay Local Auditing?

Accessibility overlays do not achieve WCAG 2.2 AA, EU EAA / German BFSG, or US ADA Title II compliance. AccessProof runs strictly inside your browser (zero DOM upload, zero third-party script injection) to produce verifiable source-level remediation reports.
