const SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  '−': '⁻',
  '=': '⁼',
  '(': '⁽',
  ')': '⁾',
  a: 'ᵃ',
  b: 'ᵇ',
  c: 'ᶜ',
  d: 'ᵈ',
  e: 'ᵉ',
  f: 'ᶠ',
  g: 'ᵍ',
  h: 'ʰ',
  i: 'ⁱ',
  j: 'ʲ',
  k: 'ᵏ',
  l: 'ˡ',
  m: 'ᵐ',
  n: 'ⁿ',
  o: 'ᵒ',
  p: 'ᵖ',
  r: 'ʳ',
  s: 'ˢ',
  t: 'ᵗ',
  u: 'ᵘ',
  v: 'ᵛ',
  w: 'ʷ',
  x: 'ˣ',
  y: 'ʸ',
  z: 'ᶻ',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  '+': '₊',
  '-': '₋',
  '=': '₌',
  '(': '₍',
  ')': '₎',
  a: 'ₐ',
  e: 'ₑ',
  h: 'ₕ',
  i: 'ᵢ',
  j: 'ⱼ',
  k: 'ₖ',
  l: 'ₗ',
  m: 'ₘ',
  n: 'ₙ',
  o: 'ₒ',
  p: 'ₚ',
  r: 'ᵣ',
  s: 'ₛ',
  t: 'ₜ',
  u: 'ᵤ',
  v: 'ᵥ',
  x: 'ₓ',
};

function toSuperscript(expr: string): string {
  const cleaned = expr.trim();
  if (!cleaned) return '';
  const mapped = [...cleaned].map((ch) => SUPERSCRIPT_MAP[ch] ?? null);
  if (mapped.every((m) => m !== null)) {
    return mapped.join('');
  }
  return cleaned.length === 1 ? `^${cleaned}` : `^(${cleaned})`;
}

function toSubscript(expr: string): string {
  const cleaned = expr.trim();
  if (!cleaned) return '';
  if (/^[0-9]+$/.test(cleaned)) {
    return [...cleaned].map((ch) => SUBSCRIPT_MAP[ch] ?? ch).join('');
  }
  if (!cleaned.includes("'") && /^[a-z0-9]{1,3}$/.test(cleaned) && [...cleaned].every((ch) => ch in SUBSCRIPT_MAP)) {
    return [...cleaned].map((ch) => SUBSCRIPT_MAP[ch]).join('');
  }
  return `(${cleaned})`;
}

function readBalancedBraces(input: string, startIndex: number): { content: string; nextIndex: number } | null {
  if (input[startIndex] !== '{') return null;
  let depth = 0;
  for (let i = startIndex; i < input.length; i += 1) {
    if (input[i] === '{') depth += 1;
    else if (input[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        return {
          content: input.slice(startIndex + 1, i),
          nextIndex: i + 1,
        };
      }
    }
  }
  return null;
}

function replaceLatexCommandWithOneArg(
  input: string,
  command: string,
  formatter: (arg: string) => string,
): string {
  let out = input;
  const token = `\\${command}`;
  let idx = out.indexOf(token);
  while (idx !== -1) {
    let cursor = idx + token.length;
    while (cursor < out.length && out[cursor] === ' ') cursor += 1;
    const braced = readBalancedBraces(out, cursor);
    if (!braced) {
      idx = out.indexOf(token, idx + token.length);
      continue;
    }
    const replacement = formatter(braced.content);
    out = out.slice(0, idx) + replacement + out.slice(braced.nextIndex);
    idx = out.indexOf(token, idx + replacement.length);
  }
  return out;
}

function replaceFractions(input: string): string {
  let out = input;
  for (const cmd of ['\\dfrac', '\\tfrac', '\\frac']) {
    let idx = out.indexOf(cmd);
    while (idx !== -1) {
      let cursor = idx + cmd.length;
      while (cursor < out.length && out[cursor] === ' ') cursor += 1;
      const num = readBalancedBraces(out, cursor);
      if (!num) {
        idx = out.indexOf(cmd, idx + cmd.length);
        continue;
      }
      cursor = num.nextIndex;
      while (cursor < out.length && out[cursor] === ' ') cursor += 1;
      const den = readBalancedBraces(out, cursor);
      if (!den) {
        idx = out.indexOf(cmd, idx + cmd.length);
        continue;
      }
      const n = replaceFractions(num.content.trim());
      const d = replaceFractions(den.content.trim());
      const simpleAtom = /^(?:\d+|[A-Za-zπθαβ]|√\d+|√[A-Za-z])$/;
      const numPart = simpleAtom.test(n) ? n : `(${n})`;
      const denPart = simpleAtom.test(d) ? d : `(${d})`;
      const prevChar = idx > 0 ? out[idx - 1] : '';
      const nextChar = den.nextIndex < out.length ? out[den.nextIndex] : '';
      const leadingSpace = /\d/.test(prevChar) ? ' ' : '';
      const trailingSpace = /[A-Za-z]/.test(nextChar) ? ' ' : '';
      const replacement = `${leadingSpace}${numPart}/${denPart}${trailingSpace}`;
      out = out.slice(0, idx) + replacement + out.slice(den.nextIndex);
      idx = out.indexOf(cmd, idx + replacement.length);
    }
  }
  return out;
}

function replaceSquareRoots(input: string): string {
  let out = input;
  // Optional index \sqrt[n]{x}
  out = out.replace(/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, (_m, n, body) => {
    const sup = toSuperscript(n);
    const inner = body.trim();
    return /^[A-Za-z0-9]$/.test(inner) ? `${sup}√${inner}` : `${sup}√(${inner})`;
  });

  let idx = out.indexOf('\\sqrt');
  while (idx !== -1) {
    let cursor = idx + 5;
    while (cursor < out.length && out[cursor] === ' ') cursor += 1;
    const braced = readBalancedBraces(out, cursor);
    if (!braced) {
      idx = out.indexOf('\\sqrt', idx + 5);
      continue;
    }
    const inner = replaceSquareRoots(braced.content.trim());
    const isSimple = /^[A-Za-z0-9]+$/.test(inner);
    const replacement = isSimple ? `√${inner}` : `√(${inner})`;
    out = out.slice(0, idx) + replacement + out.slice(braced.nextIndex);
    idx = out.indexOf('\\sqrt', idx + replacement.length);
  }
  return out;
}

const TEX_SYMBOL_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\\left\s*([(\[{|.])/g, '$1'],
  [/\\right\s*([)\]}|.])/g, '$1'],
  [/\\left\s*\\\{/g, '{'],
  [/\\right\s*\\\}/g, '}'],
  [/\\left\s*/g, ''],
  [/\\right\s*/g, ''],
  [/\\qquad/g, '  '],
  [/\\quad/g, ' '],
  [/\\[,;:!]/g, ' '],
  [/\^\s*\\circ/g, '°'],
  [/\\circ/g, '°'],
  [/\\degree/g, '°'],
  [/\\times/g, ' × '],
  [/\\cdot/g, ' · '],
  [/\\div/g, ' ÷ '],
  [/\\pm/g, ' ± '],
  [/\\mp/g, ' ∓ '],
  [/\\implies/g, ' ⇒ '],
  [/\\Longrightarrow/g, ' ⇒ '],
  [/\\Rightarrow/g, ' ⇒ '],
  [/\\iff/g, ' ⇔ '],
  [/\\Leftrightarrow/g, ' ⇔ '],
  [/\\rightarrow/g, ' → '],
  [/\\to(?![A-Za-z])/g, ' → '],
  [/\\leftarrow/g, ' ← '],
  [/\\neq|\\ne(?![A-Za-z])/g, ' ≠ '],
  [/\\approx/g, ' ≈ '],
  [/\\equiv/g, ' ≡ '],
  [/\\leq|\\le(?![A-Za-z])/g, ' ≤ '],
  [/\\geq|\\ge(?![A-Za-z])/g, ' ≥ '],
  [/\\propto/g, ' ∝ '],
  [/\\infty/g, '∞'],
  [/\\therefore/g, '∴ '],
  [/\\because/g, '∵ '],
  [/\\cdots|\\ldots|\\dots/g, '…'],
  [/\\alpha(?![A-Za-z])/g, 'α'],
  [/\\beta(?![A-Za-z])/g, 'β'],
  [/\\gamma(?![A-Za-z])/g, 'γ'],
  [/\\delta(?![A-Za-z])/g, 'δ'],
  [/\\Delta(?![A-Za-z])/g, 'Δ'],
  [/\\varepsilon|\\epsilon(?![A-Za-z])/g, 'ε'],
  [/\\theta(?![A-Za-z])/g, 'θ'],
  [/\\Theta(?![A-Za-z])/g, 'Θ'],
  [/\\lambda(?![A-Za-z])/g, 'λ'],
  [/\\mu(?![A-Za-z])/g, 'μ'],
  [/\\pi(?![A-Za-z])/g, 'π'],
  [/\\rho(?![A-Za-z])/g, 'ρ'],
  [/\\sigma(?![A-Za-z])/g, 'σ'],
  [/\\Sigma(?![A-Za-z])/g, 'Σ'],
  [/\\phi(?![A-Za-z])/g, 'φ'],
  [/\\omega(?![A-Za-z])/g, 'ω'],
  [/\\Omega(?![A-Za-z])/g, 'Ω'],
  [/\\sin(?![A-Za-z])/g, 'sin'],
  [/\\cos(?![A-Za-z])/g, 'cos'],
  [/\\tan(?![A-Za-z])/g, 'tan'],
  [/\\csc(?![A-Za-z])/g, 'csc'],
  [/\\sec(?![A-Za-z])/g, 'sec'],
  [/\\cot(?![A-Za-z])/g, 'cot'],
  [/\\log(?![A-Za-z])/g, 'log'],
  [/\\ln(?![A-Za-z])/g, 'ln'],
  [/\\lim(?![A-Za-z])/g, 'lim'],
  [/\\sum(?![A-Za-z])/g, 'Σ'],
  [/\\int(?![A-Za-z])/g, '∫'],
  [/\\in(?![A-Za-z])/g, ' ∈ '],
  [/\\notin(?![A-Za-z])/g, ' ∉ '],
  [/\\subset(?![A-Za-z])/g, ' ⊂ '],
  [/\\cup(?![A-Za-z])/g, ' ∪ '],
  [/\\cap(?![A-Za-z])/g, ' ∩ '],
  [/\\emptyset/g, '∅'],
  [/\\forall/g, '∀'],
  [/\\exists/g, '∃'],
];

function convertMathExpression(expr: string): string {
  let out = expr.trim();

  // Unwrap \text{...}, \mathrm{...}, \mathbf{...}, \vec{...}, etc.
  for (const cmd of ['text', 'mathrm', 'mathbf', 'mathit', 'mathsf', 'operatorname', 'vec', 'hat', 'bar', 'overline', 'underline', 'boxed']) {
    out = replaceLatexCommandWithOneArg(out, cmd, (arg) => arg);
  }

  // Convert symbols before fractions/roots so √3 inside fractions simplifies nicely
  for (const [pattern, replacement] of TEX_SYMBOL_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }

  out = replaceSquareRoots(out);
  out = replaceFractions(out);

  // Convert braced superscripts ^{...} and single-char superscripts ^2, ^n
  let supIdx = out.indexOf('^{');
  while (supIdx !== -1) {
    const braced = readBalancedBraces(out, supIdx + 1);
    if (!braced) break;
    const replacement = toSuperscript(braced.content);
    out = out.slice(0, supIdx) + replacement + out.slice(braced.nextIndex);
    supIdx = out.indexOf('^{', supIdx + replacement.length);
  }
  out = out.replace(/\^([0-9A-Za-z])/g, (_m, ch) => toSuperscript(ch));

  // Convert braced subscripts _{...} and simple _0, _1
  let subIdx = out.indexOf('_{');
  while (subIdx !== -1) {
    const braced = readBalancedBraces(out, subIdx + 1);
    if (!braced) break;
    const replacement = toSubscript(braced.content);
    out = out.slice(0, subIdx) + replacement + out.slice(braced.nextIndex);
    subIdx = out.indexOf('_{', subIdx + replacement.length);
  }
  out = out.replace(/_([0-9])/g, (_m, ch) => toSubscript(ch));

  // Strip any leftover backslashes before letters and tidy spacing
  out = out.replace(/\\([A-Za-z]+)/g, '$1');
  out = out.replace(/\s{2,}/g, ' ').trim();
  out = out.replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');
  return out;
}

export function cleanAiMathText(raw: string): string {
  if (!raw) return '';
  let text = raw.replace(/\r\n/g, '\n');

  // 1. Display math blocks: $$...$$ and \[...\]
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_m, inner) => {
    const converted = convertMathExpression(inner);
    return `\n${converted}\n`;
  });
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_m, inner) => {
    const converted = convertMathExpression(inner);
    return `\n${converted}\n`;
  });

  // 2. Inline math: \(...\) and $...$
  text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_m, inner) => convertMathExpression(inner));
  text = text.replace(/\$([^$\n]+?)\$/g, (full, inner) => {
    // Only treat as currency prose if the slice has leading/trailing spaces between two unrelated $ amounts
    if (/^\s|\s$/.test(inner)) {
      return full;
    }
    return convertMathExpression(inner);
  });

  // 3. Catch any stray TeX commands left outside $...$ line-by-line to preserve newlines
  text = text
    .split('\n')
    .map((line) =>
      /\\(?:frac|dfrac|tfrac|sqrt|times|cdot|circ|implies|Rightarrow|text|vec|alpha|beta|gamma|theta|pi|pm|leq|le|geq|ge|neq|ne|approx)\b/.test(
        line,
      )
        ? convertMathExpression(line)
        : line,
    )
    .join('\n');

  // Collapse excessive blank lines
  text = text.replace(/\n{3,}/g, '\n\n').trim();
  return text;
}
