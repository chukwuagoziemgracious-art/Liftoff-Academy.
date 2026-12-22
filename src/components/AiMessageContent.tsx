import type { ReactNode } from 'react';
import { cleanAiMathText } from '../lib/cleanAiMath';

interface AiMessageContentProps {
  text: string;
  isUser?: boolean;
}

function renderInline(str: string): ReactNode[] {
  const tokens = str.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2 && !part.startsWith('**')) {
      return (
        <em key={idx} className="italic text-slate-800 dark:text-slate-200">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-900 dark:text-emerald-300 font-mono text-xs"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part.replace(/\*\*/g, '');
  });
}

export function AiMessageContent({ text, isUser = false }: AiMessageContentProps) {
  if (isUser) {
    return <span className="whitespace-pre-wrap">{text}</span>;
  }

  const cleaned = cleanAiMathText(text);
  const lines = cleaned.split('\n');
  const elements: ReactNode[] = [];

  let bulletBuffer: string[] = [];
  let orderedBuffer: Array<{ num: string; text: string }> = [];
  let quoteBuffer: string[] = [];

  function flushLists() {
    if (bulletBuffer.length > 0) {
      const items = [...bulletBuffer];
      bulletBuffer = [];
      elements.push(
        <ul key={`ul-${elements.length}`} className="my-1.5 ml-4 list-disc space-y-1.5 text-slate-800 dark:text-slate-200">
          {items.map((item, idx) => (
            <li key={idx} className="pl-1 leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ul>,
      );
    }
    if (orderedBuffer.length > 0) {
      const items = [...orderedBuffer];
      orderedBuffer = [];
      elements.push(
        <div key={`ol-${elements.length}`} className="my-1.5 space-y-1.5 text-slate-800 dark:text-slate-200">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 leading-relaxed">
              <span className="font-semibold text-emerald-800 dark:text-emerald-400 shrink-0 tabular-nums">
                {item.num}.
              </span>
              <div className="flex-1">{renderInline(item.text)}</div>
            </div>
          ))}
        </div>,
      );
    }
  }

  function flushQuote() {
    if (quoteBuffer.length === 0) return;
    const quoteLines = [...quoteBuffer];
    quoteBuffer = [];
    elements.push(
      <div
        key={`q-${elements.length}`}
        className="my-2 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/55 dark:bg-emerald-950/35 px-4 py-3 space-y-1.5 text-slate-800 dark:text-slate-200"
      >
        {quoteLines.map((qLine, idx) => (
          <p key={idx} className="leading-relaxed">
            {renderInline(qLine)}
          </p>
        ))}
      </div>,
    );
  }

  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      flushLists();
      flushQuote();
      continue;
    }

    // Horizontal rule --- / *** / ___
    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      flushLists();
      flushQuote();
      elements.push(<hr key={`hr-${i}`} className="border-slate-200 dark:border-slate-700 my-2.5" />);
      continue;
    }

    // Blockquote lines (> ...)
    if (trimmed.startsWith('>')) {
      flushLists();
      const inner = trimmed.replace(/^>+\s?/, '').trim();
      if (inner) quoteBuffer.push(inner);
      continue;
    }
    flushQuote();

    // Headings #, ##, ###, ####
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushLists();
      const level = headingMatch[1].length;
      const title = headingMatch[2];
      if (level <= 2) {
        elements.push(
          <h3 key={`h-${i}`} className="font-display font-bold text-emerald-950 dark:text-emerald-300 text-base pt-2">
            {renderInline(title)}
          </h3>,
        );
      } else {
        elements.push(
          <h4 key={`h-${i}`} className="font-display font-bold text-slate-900 dark:text-white text-sm pt-1.5">
            {renderInline(title)}
          </h4>,
        );
      }
      continue;
    }

    // Bullet list items (- , * , • )
    const bulletMatch = trimmed.match(/^(?:[-*•])\s+(.+)$/);
    if (bulletMatch) {
      if (orderedBuffer.length > 0) flushLists();
      bulletBuffer.push(bulletMatch[1]);
      continue;
    }

    // Numbered list items (1. , 2. , etc.)
    const orderedMatch = trimmed.match(/^(\d+)[.)]\s+(.+)$/);
    if (orderedMatch) {
      if (bulletBuffer.length > 0) flushLists();
      orderedBuffer.push({ num: orderedMatch[1], text: orderedMatch[2] });
      continue;
    }

    flushLists();
    elements.push(
      <p key={`p-${i}`} className="leading-relaxed text-slate-800 dark:text-slate-200">
        {renderInline(trimmed)}
      </p>,
    );
  }

  flushLists();
  flushQuote();

  return <div className="space-y-2">{elements}</div>;
}
