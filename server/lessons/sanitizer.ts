import type { LessonConceptCheck } from '../../src/types/app.ts';

const BOLD_SENTINEL = '\uE000';
const USSD_SENTINEL = '\uE001';

/**
 * Removes unrendered markdown single-asterisk (*italic*) and triple-asterisk (***bold-italic***)
 * syntax while preserving valid bold (**...**) spans (without asterisks inside them)
 * and Economics equilibrium symbols like P* / Q*.
 */
export function stripUnrenderedMarkdownStars(input: string): string {
  if (!input || !input.includes('*')) return input;

  return input
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      // Scene / horizontal dividers like "***"
      if (/^\*{3,}$/.test(trimmed)) {
        return '— • —';
      }

      // 0. Convert leading markdown `* bullet` (including indented `    * item`) to `• item` first!
      const starBulletMatch = line.match(/^([ \t]*)\*\s+(.*)$/);
      let out = starBulletMatch ? `• ${starBulletMatch[2]}` : line;

      // Protect Nigerian USSD shortcodes (*737#, *966#, *770#, etc.) outside/inside lines
      out = out.replace(/\*(\d{2,4}#)/g, `${USSD_SENTINEL}$1`);

      // 1. Upgrade *Problem:* / *Solution:* style labels into valid bold labels
      out = out.replace(
        /^(\s*)\*(Problem|Options|Step-by-Step Solution|Solution|Final Answer|Correct Answer|Answer):\*(\s*)/gi,
        '$1**$2:**$3',
      );
      out = out.replace(
        /^(\s*)\*(Problem|Options|Step-by-Step Solution|Solution|Final Answer|Correct Answer|Answer):(\s+)/gi,
        '$1**$2:**$3',
      );

      // 2. Fix bold spans ending with *bold *italic*** (e.g., **Example — *Phrase***)
      let prev = '';
      while (out !== prev) {
        prev = out;
        out = out.replace(
          /(\*\*(?:(?!\*\*).)*?)(?<![A-Za-z0-9*])\*([^\s*][^\n*]*?)\*\*\*/g,
          '$1$2**',
        );
      }

      // 3. Convert ***bold-italic*** -> **bold**
      out = out.replace(/\*{3}([^\n*]+?)\*{3}/g, '**$1**');

      // 4. Mask valid ** tokens temporarily so single * pairing works cleanly even across **...**
      out = out.replace(/\*\*/g, BOLD_SENTINEL);

      // 5. Strip paired *italic* spans (preserving P*, Q*, and binary math ` * `)
      prev = '';
      while (out !== prev) {
        prev = out;
        out = out.replace(
          /(?<![A-Za-z0-9*])\*([^\s*][^\n*]*?[^\s*]|[^\s*])\*(?![A-Za-z0-9*])/g,
          '$1',
        );
      }

      // 6. Strip unclosed parenthetical/leading italics like `*(Check notes...` or `• *Note:`
      out = out.replace(/(?<![A-Za-z0-9*])\*(?=[A-Za-z("'“‘])/g, '');
      // Strip orphan trailing punctuation italics like `word.*)` or `word!*`
      out = out.replace(/(?<=[.,;:!?)"”’])\*(?=[),.;:!?\]"”’\s]|$)/g, '');

      // 7. Restore masked ** tokens
      out = out.replaceAll(BOLD_SENTINEL, '**');

      // 8. Convert binary math operator `*` (e.g. `a * b`, `under *:`) to Unicode `∗`
      out = out.replace(/(\S) \* (\S)/g, '$1 ∗ $2');
      out = out.replace(/\boperation \* /gi, 'operation ∗ ');
      out = out.replace(/\bunder \*([.:?])/gi, 'under ∗$1');

      // 9. Ensure no **...** block wraps an asterisk (e.g. **P* = 16**) which breaks frontend bold parser
      out = out.replace(/\*\*([^*\n]*)\*([^*\n]*)\*\*/g, (_, before: string, after: string) => {
        return `**${before}∗${after}**`;
      });

      // 10. Restore protected USSD codes (*737#, *966#, *770#)
      out = out.replaceAll(USSD_SENTINEL, '*');

      return out;
    })
    .join('\n');
}

/**
 * Strips all markdown * and ** formatting for plain-text surfaces (Mock Exams, Quizzes, Concept Checks, Summaries).
 * Converts English phonology underline highlights like "b**oo**k" -> "b[oo]k" cleanly.
 */
export function cleanPlainQuestionText(input: string): string {
  if (!input) return input;
  let out = stripUnrenderedMarkdownStars(input);

  // Convert phonology letter highlights inside words like "b**oo**k", "**th**en", "mea**s**ure" -> "b[oo]k", "[th]en", "mea[s]ure"
  out = out.replace(
    /([A-Za-z]*)\*\*([A-Za-z]{1,4})\*\*([A-Za-z]*)/g,
    (match, pre: string, mid: string, post: string) => {
      if (pre.length > 0 || post.length > 0) {
        return `${pre}[${mid}]${post}`;
      }
      return mid;
    },
  );

  // Strip any remaining **bold** wrappers
  out = out.replace(/\*\*([^\n*]+?)\*\*/g, '$1').replace(/\*\*/g, '');

  // Clean binary operator ` * ` just in case
  out = out.replace(/(\S) \* (\S)/g, '$1 ∗ $2');
  out = out.replace(/\boperation \* /gi, 'operation ∗ ');
  out = out.replace(/under \*\./g, 'under ∗.');

  return out;
}

function stripOuterBold(text: string): string {
  const t = text.trim();
  if (t.startsWith('**') && t.endsWith('**') && t.indexOf('**', 2) === t.length - 2) {
    return t.slice(2, -2).trim();
  }
  return t;
}

function convertPipeTableBlock(rows: string[]): string[] {
  const parseCells = (row: string) =>
    row
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((c) => c.trim());

  const isSeparator = (row: string) =>
    /^\|[\s:|-]+\|$/.test(row.trim()) && row.includes('-');

  if (rows.length < 2) {
    return rows.map((r) => `• ${r.replace(/^\|+|\|+$/g, '').replace(/\s*\|\s*/g, ' — ').trim()}`);
  }

  const headers = parseCells(rows[0]).map((h) => h.replace(/\*\*/g, '').trim());
  const out: string[] = [];

  for (let i = 1; i < rows.length; i++) {
    if (isSeparator(rows[i])) continue;
    const cells = parseCells(rows[i]);
    if (cells.length === 0) continue;

    if (cells.length === 2 && headers.length >= 2) {
      const key = stripOuterBold(cells[0]).replace(/\*\*/g, '');
      const val = cells[1];
      out.push(`• **${key}:** ${val}`);
    } else if (cells.length >= 2) {
      const key = stripOuterBold(cells[0]).replace(/\*\*/g, '');
      const parts: string[] = [];
      for (let c = 1; c < cells.length; c++) {
        const colHeader = headers[c] ? `**${headers[c]}:** ` : '';
        if (cells[c]) parts.push(`${colHeader}${cells[c]}`);
      }
      out.push(`• **${key}** — ${parts.join(' | ')}`);
    } else {
      out.push(`• ${cells.join(' — ')}`);
    }
  }
  return out;
}

function isStandaloneBoldLine(trimmed: string): boolean {
  return (
    trimmed.startsWith('**') &&
    trimmed.endsWith('**') &&
    trimmed.indexOf('**', 2) === trimmed.length - 2 &&
    trimmed.length < 140
  );
}

function looksLikeFormulaOrReaction(inner: string): boolean {
  if (/^\d+\.\s/.test(inner) || /^[A-C]\.\s/.test(inner)) return false;
  if (/^(Section\s+[AB]|Exam Traps|JAMB Exam|Worked|Additional UTME|Syllabus|Concept)/i.test(inner)) {
    return false;
  }
  return (
    /[=→⇔≤≥±√∫∑]/.test(inner) ||
    /\b(lim|dy\/dx|sin|cos|tan|log_)\b/.test(inner)
  );
}

/**
 * Normalizes lesson markdown into clean, uncluttered structure compatible with LessonsSection.tsx's renderer:
 * - Removes duplicate `# TITLE` + `**Outline:**` lines that repeat the card header
 * - Strips all unrendered `*italic*` / `***bold-italic***` asterisks
 * - Converts markdown pipe tables (`| a | b |`) into crisp vertical bullets
 * - Converts en-dash / em-dash (`– `, `— `) sub-bullets into `• ` bullets so they never mash onto paragraphs
 * - Strips blockquote `> ` prefixes
 * - Merges or formats standalone bold formulas so they do not turn into bordered `<h3>` dividers that fracture Worked Examples or numbered lists
 * - Prevents numbered `<ol>` sequences (e.g., Section B MCQs 1..5 or Rules 1..4) from resetting to `1.` across sub-bullets or options
 */
export function sanitizeLessonContentForReader(rawContent: string): string {
  if (!rawContent) return rawContent;

  let text = stripUnrenderedMarkdownStars(rawContent);
  let lines = text.split('\n');

  // 1. Drop redundant top-of-card `# UPPERCASE TITLE` and `**Outline:** ...` (header card already renders title & summary)
  while (lines.length > 0 && !lines[0].trim()) lines.shift();
  if (lines.length > 0 && lines[0].trim().startsWith('# ')) {
    lines.shift();
    while (lines.length > 0 && !lines[0].trim()) lines.shift();
    if (lines.length > 0 && /^\*\*Outline:\*\*/i.test(lines[0].trim())) {
      lines.shift();
      while (lines.length > 0 && !lines[0].trim()) lines.shift();
    }
  }

  // 2. Fix single-line "**Worked Example:** problem text" -> split header + Problem
  const expandedLines: string[] = [];
  for (const line of lines) {
    const t = line.trim();
    const singleLineWorked = t.match(/^\*\*Worked (Example|Calculation|Analytical Example):\*\*\s+(.+)$/i);
    if (singleLineWorked) {
      expandedLines.push(`**Worked ${singleLineWorked[1]} — Solution Walkthrough**`);
      expandedLines.push(`**Problem:** ${singleLineWorked[2]}`);
      continue;
    }
    expandedLines.push(line);
  }
  lines = expandedLines;

  // 3. Convert markdown pipe tables & normalize blockquotes / en-dash bullets
  const normalizedLines: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();

    if (/^\|.*\|$/.test(t)) {
      const tableBlock: string[] = [t];
      while (i + 1 < lines.length && /^\|.*\|$/.test(lines[i + 1].trim())) {
        i++;
        tableBlock.push(lines[i].trim());
      }
      normalizedLines.push(...convertPipeTableBlock(tableBlock));
      continue;
    }

    // Blockquote prefix removal
    if (/^>\s+/.test(t)) {
      normalizedLines.push(t.replace(/^>\s+/, ''));
      continue;
    }

    // En-dash / Em-dash / Hyphen bullets (including indented) -> crisp `• ` bullets
    const dashBullet = t.match(/^[–—-]\s+(.*)$/);
    if (dashBullet) {
      normalizedLines.push(`• ${dashBullet[1]}`);
      continue;
    }

    normalizedLines.push(lines[i]);
  }
  lines = normalizedLines;

  // 4. Pre-scan heading-delimited blocks so ANY numbered list interrupted by formulas, options,
  // sub-bullets, or intermediate equations converts uniformly across ALL items without resetting HTML <ol> to `1.`
  const lineNumberMode = new Map<number, 'mcq' | 'question' | 'rule' | 'keep'>();
  {
    let seqIndices: number[] = [];
    let lastNum = 0;
    let hasMcqOptions = false;
    let sawGapBetweenNumberedItems = false;
    let hasAnyInterruption = false;

    const flushSequence = () => {
      if (seqIndices.length === 0) return;
      const mode: 'mcq' | 'question' | 'rule' | 'keep' = hasMcqOptions
        ? 'mcq'
        : hasAnyInterruption
          ? (() => {
              const firstBody = lines[seqIndices[0]].trim().replace(/^\d+\.\s+/, '');
              return /^\*\*.+\*\*:?/.test(firstBody) || seqIndices.length >= 2 ? 'rule' : 'question';
            })()
          : 'keep';
      for (const idx of seqIndices) {
        lineNumberMode.set(idx, mode);
      }
      seqIndices = [];
      lastNum = 0;
      hasMcqOptions = false;
      sawGapBetweenNumberedItems = false;
      hasAnyInterruption = false;
    };

    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      if (!t) continue;
      if (
        t.startsWith('# ') ||
        t.startsWith('## ') ||
        t.startsWith('### ') ||
        /^\*\*Worked (Example|Calculation|Analytical Example)[^*]*\*\*:?$/i.test(t) ||
        /^\*\*(Final Answer|Answer|Conclusion)\b/i.test(t)
      ) {
        flushSequence();
        continue;
      }
      if (isStandaloneBoldLine(t)) {
        const inner = t.slice(2, -2).trim();
        if (looksLikeFormulaOrReaction(inner)) {
          // Formula standalone line gets merged inline onto preceding numbered line in step 5 unless after prose
          continue;
        }
        if (/^(Problem|Options|Step-by-Step Solution|Solution):?$/i.test(inner)) {
          flushSequence();
          continue;
        }
        flushSequence();
        continue;
      }
      const m = t.match(/^(\d+)\.\s+/);
      if (m) {
        const num = Number(m[1]);
        if (num === 1 && seqIndices.length > 0) {
          flushSequence();
        }
        if (seqIndices.length > 0 && sawGapBetweenNumberedItems && num >= lastNum) {
          hasAnyInterruption = true;
        }
        seqIndices.push(i);
        lastNum = num;
        sawGapBetweenNumberedItems = false;
        continue;
      }
      if (seqIndices.length > 0) {
        if (/^\(A\)\s+/.test(t) && t.includes('(B)')) {
          hasMcqOptions = true;
          hasAnyInterruption = true;
        } else {
          sawGapBetweenNumberedItems = true;
          if (/^(?:\([a-e]\)|•)\s+/.test(t)) {
            hasAnyInterruption = true;
          }
        }
      }
    }
    flushSequence();
  }

  // 5. Clean Worked Example boundaries, standalone formula bold lines, and interrupted numbered sequences
  const outputLines: string[] = [];
  let inWorkedExample = false;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const t = raw.trim();

    if (!t) {
      outputLines.push('');
      continue;
    }

    if (t.startsWith('# ') || t.startsWith('## ')) {
      inWorkedExample = false;
      outputLines.push(t);
      continue;
    }

    if (/^\*\*Worked (Example|Calculation|Analytical Example)[^*]*\*\*:?$/i.test(t)) {
      inWorkedExample = true;
      outputLines.push(t);
      continue;
    }

    if (isStandaloneBoldLine(t)) {
      const inner = t.slice(2, -2).trim();
      const isMinorLabel =
        /^(Problem|Options|Step-by-Step Solution|Solution|Final Answer|Correct Answer|Answer):?$/i.test(
          inner,
        );

      if (isMinorLabel) {
        outputLines.push(t);
        continue;
      }

      // If it's a standalone bold formula / reaction / sequence (e.g. **aᵐ × aⁿ = aᵐ⁺ⁿ**)
      if (looksLikeFormulaOrReaction(inner)) {
        const prevIdx = outputLines.length - 1;
        const lastNonEmpty = [...outputLines].reverse().find((l) => l.trim().length > 0) ?? '';
        if (
          /^\d+\.\s+/.test(lastNonEmpty.trim()) &&
          prevIdx >= 0 &&
          outputLines[prevIdx].trim() === lastNonEmpty.trim()
        ) {
          outputLines[prevIdx] = `${outputLines[prevIdx].trim()} Formula: **${inner}**`;
          continue;
        }
        if (lastNonEmpty.trim().startsWith('• ')) {
          outputLines.push(`• Formula: **${inner}**`);
          continue;
        }
        outputLines.push(`Key Relation: **${inner}**`);
        continue;
      }

      // Major post-example / structural headings always exit Worked Example cleanly
      if (
        /^\d+\.\s+/.test(inner) ||
        /^(JAMB Exam Traps|Exam Traps|Additional UTME|Syllabus Mastery|Worked Examples|Chapter Summary|Graded Exercises|Key Points|Section\s+[AB])/i.test(
          inner,
        )
      ) {
        inWorkedExample = false;
        outputLines.push(`## ${inner}`);
        continue;
      }

      // If we are inside a Worked Example box, NEVER let an arbitrary sub-bold break the green box
      if (inWorkedExample) {
        outputLines.push(`• **${inner}**`);
        continue;
      }

      // Other standalone subheadings like `**Golden Rules of Double Entry:**` -> clean `### ...`
      inWorkedExample = false;
      outputLines.push(`### ${inner}`);
      continue;
    }

    // Prevent `### ` if ever accidentally inside a Worked Example
    if (t.startsWith('### ') && inWorkedExample) {
      outputLines.push(`• **${t.slice(4).trim()}**`);
      continue;
    }

    const numMatch = t.match(/^(\d+)\.\s+(.*)$/);
    const numMode = lineNumberMode.get(i);
    if (numMatch && numMode && numMode !== 'keep') {
      const qNum = numMatch[1];
      const qBody = numMatch[2];
      if (numMode === 'mcq') {
        outputLines.push(`**Q${qNum}.** ${qBody}`);
        continue;
      }
      if (numMode === 'rule') {
        outputLines.push(`**${qNum}.** ${qBody}`);
        continue;
      }
      outputLines.push(`**Question ${qNum}:** ${qBody}`);
      continue;
    }

    // Format `(A) ... (B) ... (C) ... (D) ...` as a crisp bullet line under **Q1.**
    if (/^\(A\)\s+/.test(t) && t.includes('(B)') && t.includes('(C)')) {
      const formattedOptions = t
        .replace(/\((A|B|C|D)\)\s+/g, ' · **($1)** ')
        .replace(/^\s*·\s*/, '');
      outputLines.push(`• ${formattedOptions}`);
      continue;
    }

    // Format `(a) ...` sub-parts cleanly as bullets so they line up vertically instead of merging onto 1 paragraph
    if (/^\([a-e]\)\s+/i.test(t)) {
      const subMatch = t.match(/^(\([a-e]\))\s+(.*)$/i);
      if (subMatch) {
        outputLines.push(`• **${subMatch[1]}** ${subMatch[2]}`);
        continue;
      }
    }

    outputLines.push(raw.replace(/\s+$/, ''));
  }

  // Collapse 3+ consecutive blank lines into at most 2 newlines (\n\n)
  return outputLines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function cleanOptionsList<T extends string[]>(options: T): T {
  return options.map((o) => cleanPlainQuestionText(o)) as T;
}

export function sanitizeConceptCheck(check: LessonConceptCheck): LessonConceptCheck {
  return {
    ...check,
    questionText: cleanPlainQuestionText(check.questionText),
    options: cleanOptionsList(check.options),
    explanation: cleanPlainQuestionText(check.explanation),
    reexplanation: check.reexplanation
      ? cleanPlainQuestionText(check.reexplanation)
      : check.reexplanation,
  };
}
