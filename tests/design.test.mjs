import assert from 'node:assert/strict';
import { test } from 'node:test';
import { exists, read } from './helpers.mjs';

const css = read('style.css');
const token = name => {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`));
  assert.ok(match, `token --${name} mancante`);
  return match[1];
};
const luminance = hex => {
  const channels = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('caratteri: Barlow e Barlow Condensed locali, con font-display swap', () => {
  const faces = css.match(/@font-face\s*\{[^}]*\}/g) ?? [];
  assert.equal(faces.length, 5);
  for (const face of faces) {
    assert.match(face, /font-display:\s*swap/);
    const src = face.match(/url\("([^"]+)"\)/)[1];
    assert.ok(!/^https?:/.test(src), `carattere esterno: ${src}`);
    assert.ok(exists(src), `${src} mancante`);
  }
  assert.ok(exists('assets/fonts/OFL-Barlow.txt') && exists('assets/fonts/OFL-Barlow-Condensed.txt'), 'licenza OFL mancante');
});

test('contrasto: testo ≥ 4,5:1 sui fondi del redesign', () => {
  for (const [fg, bg] of [['bianco', 'notte'], ['bianco', 'asfalto'], ['grigio-cartello', 'notte'], ['grigio-cartello', 'asfalto'], ['grigio-cartello', 'asfalto-chiaro'], ['notte', 'giallo-segnale'], ['giallo-segnale', 'notte'], ['giallo-segnale', 'asfalto']]) {
    const ratio = contrast(token(fg), token(bg));
    assert.ok(ratio >= 4.5, `${fg} su ${bg}: ${ratio.toFixed(2)}:1`);
  }
});

test('contrasto: bordi dei controlli ≥ 3:1 (WCAG 1.4.11)', () => {
  for (const bg of ['notte', 'asfalto']) {
    const ratio = contrast(token('bordo-controllo'), token(bg));
    assert.ok(ratio >= 3, `bordo-controllo su ${bg}: ${ratio.toFixed(2)}:1`);
  }
  for (const selector of ['.button-outline', '.filters button']) {
    const rule = css.match(new RegExp(`${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{[^}]*\\}`))[0];
    assert.match(rule, /var\(--bordo-controllo\)/, `${selector} senza bordo-controllo`);
  }
  // Schede «targa» (TL-24): azioni su fondo bianco, bordo notte.
  assert.ok(contrast(token('notte'), token('bianco')) >= 3);
  assert.match(css.match(/\.car-actions > \* \{[^}]*\}/)[0], /border: 2px solid var\(--notte\)/);
});

test('focus: anello giallo di almeno 2 px su collegamenti, pulsanti e riepiloghi', () => {
  const rule = css.match(/a:focus-visible,\s*button:focus-visible,\s*summary:focus-visible\s*\{([^}]*)\}/);
  assert.ok(rule, 'regola di focus mancante');
  const width = Number(rule[1].match(/outline:\s*(\d+)px solid var\(--giallo-segnale\)/)[1]);
  assert.ok(width >= 2);
});
