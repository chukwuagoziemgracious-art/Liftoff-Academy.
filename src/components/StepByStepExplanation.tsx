import React, { useState } from 'react';
import { Lightbulb, ListOrdered, Loader2, Sparkles } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { StepByStepExplanationResult } from '../types/app';

interface Props {
  subjectName?: string;
  topic?: string;
  questionText: string;
  options?: string[];
  correctIndex?: number;
  selectedIndex?: number | null;
  explanation: string;
  initialSteps?: string[];
  initialConceptTip?: string;
  allowDeepBreakdown?: boolean;
}

export function StepByStepExplanation({
  subjectName,
  topic,
  questionText,
  options,
  correctIndex,
  selectedIndex,
  explanation,
  initialSteps,
  initialConceptTip,
  allowDeepBreakdown = true,
}: Props) {
  const [deepResult, setDeepResult] = useState<StepByStepExplanationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const steps = deepResult?.steps ?? initialSteps ?? [];
  const tip = deepResult?.examTip ?? initialConceptTip;

  const handleRequestDeepBreakdown = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiRequest<StepByStepExplanationResult>('/api/learning/explain-step-by-step', {
        method: 'POST',
        body: {
          subjectName,
          topic,
          questionText,
          options,
          correctIndex,
          selectedIndex,
          explanation,
        },
        timeoutMs: 25_000,
      });
      setDeepResult(res);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to expand solution steps while offline.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 space-y-2.5 text-xs text-slate-700">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-bold text-slate-900">
          <ListOrdered className="w-3.5 h-3.5 text-emerald-700" />
          <span>Step-by-Step Solution</span>
        </span>
        {allowDeepBreakdown && !deepResult && (
          <button
            type="button"
            disabled={loading}
            onClick={handleRequestDeepBreakdown}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Sparkles className="w-3 h-3" />
            )}
            <span>{loading ? 'Breaking Down...' : 'Explain Deeper Step-by-Step'}</span>
          </button>
        )}
      </div>

      {steps.length > 0 ? (
        <ol className="space-y-1.5 pl-0 list-none">
          {steps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-2 leading-relaxed">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-100 font-mono text-[10px] font-bold text-emerald-800">
                {idx + 1}
              </span>
              <span className="text-slate-800">{step}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="leading-relaxed text-slate-700">{explanation}</p>
      )}

      {deepResult?.keyConcept && (
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 leading-relaxed">
          <strong className="text-slate-900">Core Principle:</strong> {deepResult.keyConcept}
        </div>
      )}

      {deepResult?.whyOtherOptionsFail && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-amber-950 leading-relaxed">
          <strong>Why Distractors Fail:</strong> {deepResult.whyOtherOptionsFail}
        </div>
      )}

      {tip && (
        <div className="flex items-start gap-1.5 text-[11px] text-emerald-900 bg-emerald-50/80 border border-emerald-200 rounded-lg px-2.5 py-2 leading-relaxed">
          <Lightbulb className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
          <span>{tip}</span>
        </div>
      )}

      {error && <div className="text-[11px] text-red-700">{error}</div>}
    </div>
  );
}
