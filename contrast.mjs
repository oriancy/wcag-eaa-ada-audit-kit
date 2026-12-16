#!/usr/bin/env node
export function hexToRgb(hex) {
  const clean = String(hex || '').replace(/^#/, '').trim();
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) throw new Error(`Invalid hex: ${hex}`);
  return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16));
}
export function relLuminance([r, g, b]) {
  const lin = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
export function contrastRatio(fg, bg) {
  const l1 = relLuminance(hexToRgb(fg)), l2 = relLuminance(hexToRgb(bg));
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const [fg = '#141413', bg = '#F7F5F0'] = process.argv.slice(2);
  const ratio = contrastRatio(fg, bg);
  console.log(JSON.stringify({ fg, bg, ratio, wcagAA_normal: ratio >= 4.5, wcagAA_large: ratio >= 3.0, wcagAAA: ratio >= 7.0, chromeExtension: 'https://chromewebstore.google.com/detail/oldlknepcjfpgdcncgkldpnkiahfeinc', interactiveTool: 'https://accessproof.oriancy.com/contrast-checker.html' }, null, 2));
}
