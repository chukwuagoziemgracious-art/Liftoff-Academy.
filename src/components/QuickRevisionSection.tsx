import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FlipHorizontal2,
  Layers,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  StickyNote,
} from 'lucide-react';
import { apiRequest } from '../lib/api';
import { getCachedRevisionData, saveCachedRevisionData } from '../lib/offlineDb';
import type {
  FlashcardMasteryStatus,
  FlashcardProgressRecord,
  RevisionItem,
  StickyDiagramKind,
  StickyNoteColor,
  SubjectSummary,
} from '../types/app';

interface RevisionApiResponse {
  items: RevisionItem[];
  subjects: SubjectSummary[];
  flashcardProgress: Record<string, FlashcardProgressRecord>;
}

interface Props {
  isSunday?: boolean;
  onNavigate?: (tab: 'lessons' | 'quizzes' | 'tutor') => void;
}

const STICKY_THEMES: Record<
  StickyNoteColor,
  {
    paper: string;
    stackBack1: string;
    stackBack2: string;
    tape: string;
    pill: string;
    cueBox: string;
    accent: string;
  }
> = {
  amber: {
    paper:
      'bg-[#FEF3C7] dark:bg-[#3B2E0E] border-amber-300/90 dark:border-amber-700/70 text-slate-900 dark:text-amber-50',
    stackBack1: 'bg-[#FDE68A] dark:bg-[#2B220B] border-amber-300/70 dark:border-amber-800/60',
    stackBack2: 'bg-[#FFFBEB] dark:bg-[#1E1808] border-amber-200/80 dark:border-amber-900/50',
    tape: 'bg-amber-400/80 dark:bg-amber-500/80',
    pill: 'bg-amber-200/85 dark:bg-amber-900/80 text-amber-950 dark:text-amber-200',
    cueBox: 'bg-white/65 dark:bg-slate-950/45 border-amber-300/60 dark:border-amber-700/50',
    accent: 'text-amber-900 dark:text-amber-300',
  },
  rose: {
    paper:
      'bg-[#FFE4E6] dark:bg-[#3C141F] border-rose-300/90 dark:border-rose-700/70 text-slate-900 dark:text-rose-50',
    stackBack1: 'bg-[#FECDD3] dark:bg-[#2D0F18] border-rose-300/70 dark:border-rose-800/60',
    stackBack2: 'bg-[#FFF1F2] dark:bg-[#200B11] border-rose-200/80 dark:border-rose-900/50',
    tape: 'bg-rose-400/80 dark:bg-rose-500/80',
    pill: 'bg-rose-200/85 dark:bg-rose-900/80 text-rose-950 dark:text-rose-200',
    cueBox: 'bg-white/65 dark:bg-slate-950/45 border-rose-300/60 dark:border-rose-700/50',
    accent: 'text-rose-900 dark:text-rose-300',
  },
  emerald: {
    paper:
      'bg-[#D1FAE5] dark:bg-[#0D3326] border-emerald-300/90 dark:border-emerald-700/70 text-slate-900 dark:text-emerald-50',
    stackBack1: 'bg-[#A7F3D0] dark:bg-[#0A261D] border-emerald-300/70 dark:border-emerald-800/60',
    stackBack2: 'bg-[#ECFDF5] dark:bg-[#071B14] border-emerald-200/80 dark:border-emerald-900/50',
    tape: 'bg-emerald-500/80 dark:bg-emerald-500/80',
    pill: 'bg-emerald-200/85 dark:bg-emerald-900/80 text-emerald-950 dark:text-emerald-200',
    cueBox: 'bg-white/65 dark:bg-slate-950/45 border-emerald-300/60 dark:border-emerald-700/50',
    accent: 'text-emerald-900 dark:text-emerald-300',
  },
  sky: {
    paper:
      'bg-[#E0F2FE] dark:bg-[#0F2C42] border-sky-300/90 dark:border-sky-700/70 text-slate-900 dark:text-sky-50',
    stackBack1: 'bg-[#BAE6FD] dark:bg-[#0B2133] border-sky-300/70 dark:border-sky-800/60',
    stackBack2: 'bg-[#F0F9FF] dark:bg-[#081724] border-sky-200/80 dark:border-sky-900/50',
    tape: 'bg-sky-400/80 dark:bg-sky-500/80',
    pill: 'bg-sky-200/85 dark:bg-sky-900/80 text-sky-950 dark:text-sky-200',
    cueBox: 'bg-white/65 dark:bg-slate-950/45 border-sky-300/60 dark:border-sky-700/50',
    accent: 'text-sky-900 dark:text-sky-300',
  },
  violet: {
    paper:
      'bg-[#EDE9FE] dark:bg-[#251845] border-violet-300/90 dark:border-violet-700/70 text-slate-900 dark:text-violet-50',
    stackBack1: 'bg-[#DDD6FE] dark:bg-[#1B1234] border-violet-300/70 dark:border-violet-800/60',
    stackBack2: 'bg-[#F5F3FF] dark:bg-[#130D24] border-violet-200/80 dark:border-violet-900/50',
    tape: 'bg-violet-400/80 dark:bg-violet-500/80',
    pill: 'bg-violet-200/85 dark:bg-violet-900/80 text-violet-950 dark:text-violet-200',
    cueBox: 'bg-white/65 dark:bg-slate-950/45 border-violet-300/60 dark:border-violet-700/50',
    accent: 'text-violet-900 dark:text-violet-300',
  },
  teal: {
    paper:
      'bg-[#CCFBF1] dark:bg-[#0C3332] border-teal-300/90 dark:border-teal-700/70 text-slate-900 dark:text-teal-50',
    stackBack1: 'bg-[#99F6E4] dark:bg-[#092726] border-teal-300/70 dark:border-teal-800/60',
    stackBack2: 'bg-[#F0FDFA] dark:bg-[#061C1B] border-teal-200/80 dark:border-teal-900/50',
    tape: 'bg-teal-500/80 dark:bg-teal-500/80',
    pill: 'bg-teal-200/85 dark:bg-teal-900/80 text-teal-950 dark:text-teal-200',
    cueBox: 'bg-white/65 dark:bg-slate-950/45 border-teal-300/60 dark:border-teal-700/50',
    accent: 'text-teal-900 dark:text-teal-300',
  },
};

const COLOR_CYCLE: StickyNoteColor[] = ['amber', 'sky', 'rose', 'emerald', 'violet', 'teal'];

function resolveStickyColor(item: RevisionItem, idx: number): StickyNoteColor {
  if (item.stickyColor && item.stickyColor in STICKY_THEMES) {
    return item.stickyColor;
  }
  return COLOR_CYCLE[idx % COLOR_CYCLE.length];
}

function StickyDiagram({ kind }: { kind: StickyDiagramKind }) {
  const strokeClass = 'stroke-slate-800 dark:stroke-slate-200';
  const fillTextClass = 'fill-slate-800 dark:fill-slate-200';

  switch (kind) {
    case 'right_triangle':
      return (
        <svg viewBox="0 0 180 86" className="w-40 h-20 mx-auto" aria-hidden="true">
          <polygon
            points="28,70 132,70 28,16"
            fill="none"
            className={strokeClass}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polyline points="28,58 40,58 40,70" fill="none" className={strokeClass} strokeWidth="1.6" />
          <text x="16" y="47" fontSize="11" fontWeight="700" className={fillTextClass}>A</text>
          <text x="76" y="83" fontSize="11" fontWeight="700" className={fillTextClass}>B</text>
          <text x="84" y="37" fontSize="11" fontWeight="700" className={fillTextClass}>C</text>
        </svg>
      );
    case 'cube_3d':
      return (
        <svg viewBox="0 0 150 86" className="w-36 h-20 mx-auto" aria-hidden="true">
          <rect x="42" y="28" width="42" height="42" fill="none" className={strokeClass} strokeWidth="2" />
          <polygon points="42,28 60,14 102,14 84,28" fill="none" className={strokeClass} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="84,28 102,14 102,56 84,70" fill="none" className={strokeClass} strokeWidth="2" strokeLinejoin="round" />
          <line x1="42" y1="70" x2="102" y2="14" className={strokeClass} strokeWidth="1.4" strokeDasharray="3 3" />
          <text x="60" y="82" fontSize="10" fontWeight="700" className={fillTextClass}>a</text>
          <text x="108" y="40" fontSize="10" fontWeight="700" className={fillTextClass}>V=a³</text>
        </svg>
      );
    case 'exp_curve':
      return (
        <svg viewBox="0 0 160 86" className="w-36 h-20 mx-auto" aria-hidden="true">
          <line x1="26" y1="12" x2="26" y2="72" className={strokeClass} strokeWidth="1.8" />
          <line x1="20" y1="72" x2="142" y2="72" className={strokeClass} strokeWidth="1.8" />
          <path d="M 32 68 Q 85 62 118 16" fill="none" className={strokeClass} strokeWidth="2.4" />
          <polygon points="118,13 111,21 121,23" className={fillTextClass} />
          <text x="12" y="20" fontSize="10" fontWeight="700" className={fillTextClass}>y</text>
          <text x="136" y="83" fontSize="10" fontWeight="700" className={fillTextClass}>x</text>
        </svg>
      );
    case 'sine_wave':
      return (
        <svg viewBox="0 0 176 84" className="w-40 h-20 mx-auto" aria-hidden="true">
          <line x1="18" y1="14" x2="18" y2="70" className={strokeClass} strokeWidth="1.6" />
          <line x1="14" y1="42" x2="162" y2="42" className={strokeClass} strokeWidth="1.6" />
          <path d="M 18 42 Q 36 10 54 42 L 18 42 Z" fill="currentColor" opacity="0.18" />
          <path d="M 18 42 Q 36 10 54 42 T 90 42 T 126 42 T 156 42" fill="none" className={strokeClass} strokeWidth="2.2" />
        </svg>
      );
    case 'coord_box':
      return (
        <svg viewBox="0 0 150 84" className="w-36 h-20 mx-auto" aria-hidden="true">
          <line x1="34" y1="12" x2="34" y2="68" className={strokeClass} strokeWidth="1.8" />
          <line x1="34" y1="68" x2="124" y2="68" className={strokeClass} strokeWidth="1.8" />
          <polyline points="34,26 88,26 88,68" fill="none" className={strokeClass} strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="88" cy="26" r="3" className={fillTextClass} />
          <text x="18" y="30" fontSize="10" fontWeight="700" className={fillTextClass}>y₂</text>
          <text x="84" y="81" fontSize="10" fontWeight="700" className={fillTextClass}>x₂</text>
        </svg>
      );
    case 'circle_centre':
      return (
        <svg viewBox="0 0 150 86" className="w-36 h-20 mx-auto" aria-hidden="true">
          <circle cx="75" cy="43" r="32" fill="none" className={strokeClass} strokeWidth="2" />
          <circle cx="75" cy="43" r="2.5" className={fillTextClass} />
          <polyline points="48,60 75,11 102,60" fill="none" className={strokeClass} strokeWidth="1.8" />
          <polyline points="48,60 75,43 102,60" fill="none" className={strokeClass} strokeWidth="1.8" />
          <text x="72" y="29" fontSize="10" fontWeight="700" className={fillTextClass}>θ</text>
          <text x="69" y="56" fontSize="10" fontWeight="700" className={fillTextClass}>2θ</text>
        </svg>
      );
    case 'projectile_arc':
      return (
        <svg viewBox="0 0 180 84" className="w-40 h-20 mx-auto" aria-hidden="true">
          <line x1="16" y1="68" x2="164" y2="68" className={strokeClass} strokeWidth="1.6" />
          <path d="M 22 68 Q 90 4 156 68" fill="none" className={strokeClass} strokeWidth="2.2" strokeDasharray="4 2" />
          <line x1="89" y1="36" x2="89" y2="68" className={strokeClass} strokeWidth="1.4" strokeDasharray="2 2" />
          <circle cx="89" cy="36" r="2.5" className={fillTextClass} />
          <text x="74" y="26" fontSize="9.5" fontWeight="700" className={fillTextClass}>vy = 0</text>
          <text x="93" y="56" fontSize="9.5" fontWeight="700" className={fillTextClass}>Hmax</text>
        </svg>
      );
    case 'series_parallel':
      return (
        <svg viewBox="0 0 170 82" className="w-40 h-20 mx-auto" aria-hidden="true">
          <line x1="18" y1="41" x2="46" y2="41" className={strokeClass} strokeWidth="2" />
          <line x1="46" y1="20" x2="46" y2="62" className={strokeClass} strokeWidth="2" />
          <line x1="46" y1="20" x2="66" y2="20" className={strokeClass} strokeWidth="2" />
          <rect x="66" y="13" width="34" height="14" fill="none" className={strokeClass} strokeWidth="1.8" />
          <line x1="100" y1="20" x2="122" y2="20" className={strokeClass} strokeWidth="2" />
          <line x1="46" y1="62" x2="66" y2="62" className={strokeClass} strokeWidth="2" />
          <rect x="66" y="55" width="34" height="14" fill="none" className={strokeClass} strokeWidth="1.8" />
          <line x1="100" y1="62" x2="122" y2="62" className={strokeClass} strokeWidth="2" />
          <line x1="122" y1="20" x2="122" y2="62" className={strokeClass} strokeWidth="2" />
          <line x1="122" y1="41" x2="152" y2="41" className={strokeClass} strokeWidth="2" />
          <text x="77" y="23" fontSize="9" fontWeight="700" className={fillTextClass}>R₁</text>
          <text x="77" y="65" fontSize="9" fontWeight="700" className={fillTextClass}>R₂</text>
        </svg>
      );
    case 'converging_lens':
      return (
        <svg viewBox="0 0 176 82" className="w-40 h-20 mx-auto" aria-hidden="true">
          <line x1="16" y1="41" x2="160" y2="41" className={strokeClass} strokeWidth="1.4" />
          <ellipse cx="88" cy="41" rx="7" ry="28" fill="none" className={strokeClass} strokeWidth="2" />
          <polyline points="22,25 88,25 142,52" fill="none" className={strokeClass} strokeWidth="1.8" />
          <polyline points="22,57 88,57 142,30" fill="none" className={strokeClass} strokeWidth="1.8" />
          <circle cx="120" cy="41" r="2.2" className={fillTextClass} />
          <text x="117" y="36" fontSize="9.5" fontWeight="700" className={fillTextClass}>F</text>
        </svg>
      );
    case 'half_life_decay':
      return (
        <svg viewBox="0 0 164 82" className="w-36 h-20 mx-auto" aria-hidden="true">
          <line x1="24" y1="12" x2="24" y2="68" className={strokeClass} strokeWidth="1.8" />
          <line x1="24" y1="68" x2="146" y2="68" className={strokeClass} strokeWidth="1.8" />
          <path d="M 28 18 Q 52 54 140 64" fill="none" className={strokeClass} strokeWidth="2.2" />
          <circle cx="28" cy="18" r="2.5" className={fillTextClass} />
          <circle cx="54" cy="43" r="2.5" className={fillTextClass} />
          <circle cx="84" cy="56" r="2.5" className={fillTextClass} />
          <text x="34" y="21" fontSize="9" fontWeight="700" className={fillTextClass}>N₀</text>
          <text x="58" y="42" fontSize="9" fontWeight="700" className={fillTextClass}>½N₀</text>
        </svg>
      );
    case 'ph_scale':
      return (
        <svg viewBox="0 0 180 62" className="w-44 h-16 mx-auto" aria-hidden="true">
          <rect x="16" y="20" width="50" height="14" rx="2" fill="#FB7185" opacity="0.7" />
          <rect x="66" y="20" width="48" height="14" rx="2" fill="#34D399" opacity="0.7" />
          <rect x="114" y="20" width="50" height="14" rx="2" fill="#60A5FA" opacity="0.7" />
          <text x="16" y="15" fontSize="9.5" fontWeight="700" className={fillTextClass}>0 Acid</text>
          <text x="74" y="15" fontSize="9.5" fontWeight="700" className={fillTextClass}>7 Neutral</text>
          <text x="129" y="15" fontSize="9.5" fontWeight="700" className={fillTextClass}>14 Base</text>
          <text x="64" y="50" fontSize="9.5" fontWeight="700" className={fillTextClass}>pH + pOH = 14</text>
        </svg>
      );
    case 'electrolysis_cell':
      return (
        <svg viewBox="0 0 166 84" className="w-36 h-20 mx-auto" aria-hidden="true">
          <polyline points="42,24 42,68 124,68 124,24" fill="none" className={strokeClass} strokeWidth="2" />
          <line x1="42" y1="36" x2="124" y2="36" className={strokeClass} strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="56" y="18" width="9" height="40" fill="none" className={strokeClass} strokeWidth="1.8" />
          <rect x="101" y="18" width="9" height="40" fill="none" className={strokeClass} strokeWidth="1.8" />
          <text x="53" y="13" fontSize="9.5" fontWeight="700" className={fillTextClass}>+Anode</text>
          <text x="95" y="13" fontSize="9.5" fontWeight="700" className={fillTextClass}>−Cath</text>
        </svg>
      );
    case 'equilibrium_shift':
      return (
        <svg viewBox="0 0 176 58" className="w-40 h-14 mx-auto" aria-hidden="true">
          <text x="14" y="34" fontSize="12" fontWeight="700" className={fillTextClass}>Reactants</text>
          <line x1="82" y1="25" x2="112" y2="25" className={strokeClass} strokeWidth="2" />
          <polyline points="106,20 112,25" fill="none" className={strokeClass} strokeWidth="2" />
          <line x1="82" y1="33" x2="112" y2="33" className={strokeClass} strokeWidth="2" />
          <polyline points="82,33 88,38" fill="none" className={strokeClass} strokeWidth="2" />
          <text x="118" y="34" fontSize="12" fontWeight="700" className={fillTextClass}>Products</text>
        </svg>
      );
    case 'periodic_arrows':
      return (
        <svg viewBox="0 0 166 80" className="w-36 h-20 mx-auto" aria-hidden="true">
          <rect x="24" y="24" width="114" height="44" rx="4" fill="none" className={strokeClass} strokeWidth="1.8" />
          <line x1="34" y1="14" x2="128" y2="14" className={strokeClass} strokeWidth="2" />
          <polygon points="132,14 124,10 124,18" className={fillTextClass} />
          <line x1="14" y1="26" x2="14" y2="62" className={strokeClass} strokeWidth="2" />
          <polygon points="14,66 10,58 18,58" className={fillTextClass} />
          <text x="48" y="42" fontSize="9.5" fontWeight="700" className={fillTextClass}>Radius ↓ · EN ↑</text>
          <text x="48" y="57" fontSize="9.5" fontWeight="700" className={fillTextClass}>Down ↓: Shells ↑</text>
        </svg>
      );
    case 'osmosis_cell':
      return (
        <svg viewBox="0 0 176 76" className="w-40 h-18 mx-auto" aria-hidden="true">
          <rect x="20" y="16" width="52" height="44" rx="6" fill="none" className={strokeClass} strokeWidth="2" />
          <rect x="26" y="22" width="40" height="32" rx="4" fill="none" className={strokeClass} strokeWidth="1.4" strokeDasharray="3 2" />
          <text x="27" y="72" fontSize="9" fontWeight="700" className={fillTextClass}>Turgid</text>
          <circle cx="128" cy="38" r="20" fill="none" className={strokeClass} strokeWidth="1.6" strokeDasharray="3 2" />
          <path d="M 118 30 L 128 24 L 138 30 L 134 44 L 120 46 Z" fill="none" className={strokeClass} strokeWidth="1.8" />
          <text x="108" y="72" fontSize="9" fontWeight="700" className={fillTextClass}>Shrunk</text>
        </svg>
      );
    case 'punnett_square':
      return (
        <svg viewBox="0 0 130 82" className="w-32 h-20 mx-auto" aria-hidden="true">
          <rect x="34" y="20" width="60" height="52" fill="none" className={strokeClass} strokeWidth="1.8" />
          <line x1="64" y1="20" x2="64" y2="72" className={strokeClass} strokeWidth="1.6" />
          <line x1="34" y1="46" x2="94" y2="46" className={strokeClass} strokeWidth="1.6" />
          <text x="45" y="15" fontSize="10" fontWeight="700" className={fillTextClass}>A</text>
          <text x="76" y="15" fontSize="10" fontWeight="700" className={fillTextClass}>a</text>
          <text x="21" y="36" fontSize="10" fontWeight="700" className={fillTextClass}>A</text>
          <text x="21" y="63" fontSize="10" fontWeight="700" className={fillTextClass}>a</text>
          <text x="42" y="37" fontSize="10" fontWeight="700" className={fillTextClass}>AA</text>
          <text x="73" y="37" fontSize="10" fontWeight="700" className={fillTextClass}>Aa</text>
          <text x="42" y="63" fontSize="10" fontWeight="700" className={fillTextClass}>Aa</text>
          <text x="73" y="63" fontSize="10" fontWeight="700" className={fillTextClass}>aa</text>
        </svg>
      );
    case 'nitrogen_cycle':
      return (
        <svg viewBox="0 0 184 56" className="w-44 h-14 mx-auto" aria-hidden="true">
          <text x="6" y="31" fontSize="10.5" fontWeight="700" className={fillTextClass}>N₂ → NH₄⁺ → NO₂⁻ → NO₃⁻</text>
          <text x="18" y="48" fontSize="8.5" fontWeight="600" className={fillTextClass}>Rhizobium   Nitrosomonas   Nitrobacter</text>
        </svg>
      );
    case 'heart_chambers':
      return (
        <svg viewBox="0 0 140 82" className="w-32 h-20 mx-auto" aria-hidden="true">
          <rect x="34" y="16" width="72" height="54" rx="10" fill="none" className={strokeClass} strokeWidth="2" />
          <line x1="70" y1="16" x2="70" y2="70" className={strokeClass} strokeWidth="1.8" />
          <line x1="34" y1="43" x2="106" y2="43" className={strokeClass} strokeWidth="1.6" />
          <text x="45" y="33" fontSize="10" fontWeight="700" className={fillTextClass}>RA</text>
          <text x="82" y="33" fontSize="10" fontWeight="700" className={fillTextClass}>LA</text>
          <text x="45" y="60" fontSize="10" fontWeight="700" className={fillTextClass}>RV</text>
          <text x="82" y="60" fontSize="10" fontWeight="700" className={fillTextClass}>LV</text>
        </svg>
      );
    case 'supply_demand':
      return (
        <svg viewBox="0 0 160 82" className="w-36 h-20 mx-auto" aria-hidden="true">
          <line x1="26" y1="12" x2="26" y2="68" className={strokeClass} strokeWidth="1.8" />
          <line x1="26" y1="68" x2="140" y2="68" className={strokeClass} strokeWidth="1.8" />
          <line x1="38" y1="20" x2="124" y2="60" className={strokeClass} strokeWidth="2" />
          <line x1="38" y1="60" x2="124" y2="20" className={strokeClass} strokeWidth="2" />
          <circle cx="81" cy="40" r="3" className={fillTextClass} />
          <text x="128" y="23" fontSize="10" fontWeight="700" className={fillTextClass}>S</text>
          <text x="128" y="62" fontSize="10" fontWeight="700" className={fillTextClass}>D</text>
          <text x="12" y="43" fontSize="9.5" fontWeight="700" className={fillTextClass}>Pe</text>
        </svg>
      );
    case 'cost_curves_mc_ac':
      return (
        <svg viewBox="0 0 160 82" className="w-36 h-20 mx-auto" aria-hidden="true">
          <line x1="24" y1="12" x2="24" y2="68" className={strokeClass} strokeWidth="1.8" />
          <line x1="24" y1="68" x2="140" y2="68" className={strokeClass} strokeWidth="1.8" />
          <path d="M 38 28 Q 84 68 128 28" fill="none" className={strokeClass} strokeWidth="2" />
          <path d="M 48 58 Q 76 62 108 14" fill="none" className={strokeClass} strokeWidth="2.2" />
          <circle cx="84" cy="48" r="2.8" className={fillTextClass} />
          <text x="109" y="18" fontSize="9.5" fontWeight="700" className={fillTextClass}>MC</text>
          <text x="128" y="34" fontSize="9.5" fontWeight="700" className={fillTextClass}>AC</text>
        </svg>
      );
    case 'contours_valley':
      return (
        <svg viewBox="0 0 160 82" className="w-36 h-20 mx-auto" aria-hidden="true">
          <path d="M 24 62 Q 66 56 80 18 Q 94 56 136 62" fill="none" className={strokeClass} strokeWidth="1.8" />
          <path d="M 38 68 Q 70 64 80 34 Q 90 64 122 68" fill="none" className={strokeClass} strokeWidth="1.8" />
          <text x="66" y="15" fontSize="9.5" fontWeight="700" className={fillTextClass}>300m ↑</text>
          <text x="66" y="79" fontSize="9.5" fontWeight="700" className={fillTextClass}>100m</text>
        </svg>
      );
    case 'ruminant_stomach':
      return (
        <svg viewBox="0 0 184 54" className="w-44 h-14 mx-auto" aria-hidden="true">
          <rect x="6" y="14" width="38" height="24" rx="5" fill="none" className={strokeClass} strokeWidth="1.6" />
          <rect x="52" y="14" width="38" height="24" rx="5" fill="none" className={strokeClass} strokeWidth="1.6" />
          <rect x="98" y="14" width="36" height="24" rx="5" fill="none" className={strokeClass} strokeWidth="1.6" />
          <rect x="142" y="14" width="36" height="24" rx="5" fill="none" className={strokeClass} strokeWidth="2.2" />
          <text x="11" y="30" fontSize="9" fontWeight="700" className={fillTextClass}>Rumen</text>
          <text x="58" y="30" fontSize="9" fontWeight="700" className={fillTextClass}>Retic</text>
          <text x="103" y="30" fontSize="9" fontWeight="700" className={fillTextClass}>Omas</text>
          <text x="148" y="30" fontSize="9" fontWeight="700" className={fillTextClass}>Abom</text>
        </svg>
      );
    case 't_account':
      return (
        <svg viewBox="0 0 164 76" className="w-36 h-18 mx-auto" aria-hidden="true">
          <line x1="20" y1="22" x2="144" y2="22" className={strokeClass} strokeWidth="2" />
          <line x1="82" y1="22" x2="82" y2="68" className={strokeClass} strokeWidth="2" />
          <text x="28" y="16" fontSize="10" fontWeight="700" className={fillTextClass}>Dr (+DEAD)</text>
          <text x="90" y="16" fontSize="10" fontWeight="700" className={fillTextClass}>Cr (+CLIC)</text>
          <text x="26" y="42" fontSize="9" className={fillTextClass}>Exp · Asset</text>
          <text x="90" y="42" fontSize="9" className={fillTextClass}>Liab · Inc</text>
        </svg>
      );
    default:
      return null;
  }
}

interface StickyStackCardProps {
  subjectName: string;
  items: RevisionItem[];
  memoryLock: boolean;
  isExpandedView: boolean;
  onSelectSubject?: () => void;
}

function StickySubjectStack({
  subjectName,
  items,
  memoryLock,
  isExpandedView,
  onSelectSubject,
}: StickyStackCardProps) {
  const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));
  const [cursor, setCursor] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  useEffect(() => {
    setOrder(items.map((_, i) => i));
    setCursor(0);
    setRevealed(false);
    setDragOffsetX(0);
  }, [items.map((x) => x.id).join('|')]);

  if (items.length === 0) return null;

  const safeCursor = cursor % order.length;
  const itemIdx = order[safeCursor] ?? 0;
  const current = items[itemIdx];
  const nextItem1 = items[order[(safeCursor + 1) % order.length] ?? 0];
  const nextItem2 = items[order[(safeCursor + 2) % order.length] ?? 0];

  const theme = STICKY_THEMES[resolveStickyColor(current, itemIdx)];
  const backTheme1 = STICKY_THEMES[resolveStickyColor(nextItem1, itemIdx + 1)];
  const backTheme2 = STICKY_THEMES[resolveStickyColor(nextItem2, itemIdx + 2)];

  const hidden = memoryLock && !revealed;

  function goPrev() {
    setCursor((prev) => (prev - 1 + order.length) % order.length);
    setRevealed(false);
    setDragOffsetX(0);
  }

  function goNext() {
    setCursor((prev) => (prev + 1) % order.length);
    setRevealed(false);
    setDragOffsetX(0);
  }

  function shuffleDeck() {
    const next = [...order];
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
    setCursor(0);
    setRevealed(false);
  }

  return (
    <section
      className={`space-y-3 ${isExpandedView ? 'max-w-md mx-auto w-full' : 'w-full'}`}
      aria-label={`${subjectName} sticky note stack`}
    >
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="min-w-0">
          <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
            {subjectName}
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Swipe note left or right · {safeCursor + 1} of {items.length}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!isExpandedView && onSelectSubject && (
            <button
              type="button"
              onClick={onSelectSubject}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              Focus
            </button>
          )}
          <button
            type="button"
            onClick={shuffleDeck}
            aria-label={`Shuffle ${subjectName} sticky notes`}
            title="Shuffle stack"
            className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center justify-center"
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Physical Stacked Sticky Note Deck */}
      <div className="relative pt-2 pb-3 px-2 select-none">
        {items.length > 2 && (
          <div
            className={`absolute inset-x-4 top-4 bottom-1 rounded-2xl border rotate-[2.2deg] pointer-events-none ${backTheme2.stackBack2}`}
            aria-hidden="true"
          />
        )}
        {items.length > 1 && (
          <div
            className={`absolute inset-x-3 top-3 bottom-2 rounded-2xl border -rotate-[1.6deg] pointer-events-none shadow-xs ${backTheme1.stackBack1}`}
            aria-hidden="true"
          />
        )}

        <article
          onPointerDown={(e) => {
            pointerStartX.current = e.clientX;
          }}
          onPointerMove={(e) => {
            if (pointerStartX.current === null) return;
            const delta = e.clientX - pointerStartX.current;
            setDragOffsetX(Math.max(-90, Math.min(90, delta)));
          }}
          onPointerUp={() => {
            if (pointerStartX.current !== null) {
              if (dragOffsetX < -42) {
                goNext();
              } else if (dragOffsetX > 42) {
                goPrev();
              } else if (memoryLock && Math.abs(dragOffsetX) < 8) {
                setRevealed((r) => !r);
              }
            }
            pointerStartX.current = null;
            setDragOffsetX(0);
          }}
          onPointerCancel={() => {
            pointerStartX.current = null;
            setDragOffsetX(0);
          }}
          style={{
            transform: `translateX(${dragOffsetX}px) rotate(${(dragOffsetX * 0.04).toFixed(2)}deg)`,
          }}
          className={`relative rounded-2xl border p-5 sm:p-6 min-h-[290px] flex flex-col justify-between gap-4 shadow-md transition-transform duration-150 touch-pan-y cursor-grab active:cursor-grabbing ${theme.paper}`}
        >
          {/* Sticky Tape Top Strip */}
          <div className="flex items-center justify-between gap-2">
            <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${theme.pill}`}>
              <StickyNote className="w-3 h-3" />
              {current.topic}
            </span>
            <span className={`h-2 w-10 rounded-full ${theme.tape}`} aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold opacity-75 tabular-nums">
              #{safeCursor + 1}
            </span>
          </div>

          {/* Single Visual Focus Area */}
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-1">
            <h3 className={`font-display text-sm sm:text-base font-bold ${theme.accent}`}>
              {current.title}
            </h3>

            {hidden ? (
              <div className="w-full rounded-xl border border-dashed border-black/25 dark:border-white/25 bg-white/50 dark:bg-black/25 px-4 py-6 space-y-1.5">
                <Eye className="w-4 h-4 mx-auto opacity-75" />
                <div className="text-xs font-bold">Tap note to reveal formula / fact</div>
              </div>
            ) : (
              <>
                {current.diagramKind && (
                  <div className="w-full py-1">
                    <StickyDiagram kind={current.diagramKind} />
                  </div>
                )}

                <div className={`w-full rounded-xl border px-3.5 py-3 font-mono sm:font-sans text-sm sm:text-[15px] font-bold leading-snug ${theme.cueBox}`}>
                  {current.visualCue || current.summary}
                </div>
              </>
            )}
          </div>

          {/* Bottom Micro Hook */}
          <div className="pt-2 border-t border-black/10 dark:border-white/10 text-center text-[11px] sm:text-xs font-medium opacity-85 min-h-[20px]">
            {hidden ? 'Recall Check Active' : current.memoryHook || current.subjectName}
          </div>
        </article>
      </div>

      {/* Simple Navigation Row */}
      <div className="flex items-center justify-between gap-3 px-1">
        <button
          type="button"
          onClick={goPrev}
          aria-label={`Previous ${subjectName} sticky note`}
          className="min-h-[38px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Prev</span>
        </button>

        <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden max-w-[140px]">
          <div
            className="h-full bg-emerald-600 dark:bg-emerald-500 rounded-full transition-all"
            style={{ width: `${Math.round(((safeCursor + 1) / items.length) * 100)}%` }}
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={`Next ${subjectName} sticky note`}
          className="min-h-[38px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

interface FlashcardDeckProps {
  subjectName: string;
  cards: RevisionItem[];
  progress: Record<string, FlashcardProgressRecord>;
  savingId: string | null;
  isExpandedView: boolean;
  onMarkStatus: (itemId: string, status: FlashcardMasteryStatus) => Promise<void>;
  onSelectSubject?: () => void;
}

function FlashcardSubjectDeck({
  subjectName,
  cards,
  progress,
  savingId,
  isExpandedView,
  onMarkStatus,
  onSelectSubject,
}: FlashcardDeckProps) {
  const [cursor, setCursor] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setCursor(0);
    setFlipped(false);
  }, [cards.map((c) => c.id).join('|')]);

  if (cards.length === 0) return null;

  const safeCursor = cursor % cards.length;
  const card = cards[safeCursor];
  const cardStatus = progress[card.id]?.status ?? 'new';
  const masteredCount = cards.filter((c) => progress[c.id]?.status === 'mastered').length;

  function move(delta: number) {
    setCursor((prev) => (prev + delta + cards.length) % cards.length);
    setFlipped(false);
  }

  return (
    <section
      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 ${
        isExpandedView ? 'max-w-xl mx-auto w-full' : 'w-full'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
            {subjectName}
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            Card {safeCursor + 1} of {cards.length} · Mastered {masteredCount}/{cards.length}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
              cardStatus === 'mastered'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : cardStatus === 'learning'
                  ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {cardStatus === 'mastered' ? 'Mastered' : cardStatus === 'learning' ? 'Reviewing' : 'New'}
          </span>
          {!isExpandedView && onSelectSubject && (
            <button
              type="button"
              onClick={onSelectSubject}
              className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
            >
              Focus
            </button>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className={`w-full text-left rounded-xl border p-4 sm:p-5 min-h-[168px] flex flex-col justify-between gap-3 transition ${
          flipped
            ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/55 dark:bg-emerald-950/40'
            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100/70 dark:hover:bg-slate-800'
        }`}
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>{card.topic}</span>
            <span>{flipped ? 'Answer' : 'Tap to Flip'}</span>
          </div>
          <p className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-white whitespace-pre-line leading-relaxed">
            {flipped ? card.flashcardBack || card.summary : card.flashcardFront || card.title}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <FlipHorizontal2 className="w-3.5 h-3.5" />
            <span>{flipped ? 'Show Prompt' : 'Reveal Answer'}</span>
          </span>
          {flipped && card.memoryHook && (
            <span className="text-[11px] text-amber-800 dark:text-amber-300 font-medium truncate">
              {card.memoryHook}
            </span>
          )}
        </div>
      </button>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous flashcard"
          className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          disabled={savingId === card.id}
          onClick={async () => {
            await onMarkStatus(card.id, 'learning');
            move(1);
          }}
          className="min-h-[38px] flex-1 px-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-900 dark:text-amber-200 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Review</span>
        </button>

        <button
          type="button"
          disabled={savingId === card.id}
          onClick={async () => {
            await onMarkStatus(card.id, 'mastered');
            move(1);
          }}
          className="min-h-[38px] flex-1 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Know It</span>
        </button>

        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next flashcard"
          className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

export function QuickRevisionSection({ onNavigate }: Props) {
  const [items, setItems] = useState<RevisionItem[]>([]);
  const [subjects, setSubjects] = useState<SubjectSummary[]>([]);
  const [progress, setProgress] = useState<Record<string, FlashcardProgressRecord>>({});
  const [loading, setLoading] = useState(true);
  const [offlineFallback, setOfflineFallback] = useState(false);

  const [activeTab, setActiveTab] = useState<'note' | 'flashcard'>('note');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [memoryLock, setMemoryLock] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const cached = await getCachedRevisionData();
      if (cached && active) {
        setItems(cached.items);
        setSubjects(cached.subjects);
        setProgress(cached.flashcardProgress ?? {});
        setLoading(false);
      }

      try {
        const res = await apiRequest<RevisionApiResponse>('/api/revision');
        if (!active) return;
        setItems(res.items);
        setSubjects(res.subjects);
        setProgress(res.flashcardProgress ?? {});
        setOfflineFallback(false);
        await saveCachedRevisionData({
          items: res.items,
          subjects: res.subjects,
          flashcardProgress: res.flashcardProgress ?? {},
        });
      } catch {
        if (active && cached) {
          setOfflineFallback(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const visibleSubjects = useMemo(() => {
    const eligible = subjects.filter((s) => s.isEligibleUtme !== false);
    if (subjectFilter === 'all') {
      return eligible;
    }
    return eligible.filter((s) => s.id === subjectFilter);
  }, [subjects, subjectFilter]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const normalizedType = item.type === 'formula' ? 'note' : item.type;
      if (normalizedType !== activeTab) return false;
      if (subjectFilter !== 'all' && item.subjectId !== subjectFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.visualCue ?? '').toLowerCase().includes(q) ||
        (item.memoryHook ?? '').toLowerCase().includes(q) ||
        (item.flashcardFront ?? '').toLowerCase().includes(q) ||
        (item.flashcardBack ?? '').toLowerCase().includes(q)
      );
    });
  }, [items, activeTab, subjectFilter, searchQuery]);

  const countsByType = useMemo(() => {
    const subjectScoped = items.filter(
      (item) => subjectFilter === 'all' || item.subjectId === subjectFilter,
    );
    return {
      note: subjectScoped.filter((i) => i.type === 'note' || i.type === 'formula').length,
      flashcard: subjectScoped.filter((i) => i.type === 'flashcard').length,
    };
  }, [items, subjectFilter]);

  const flashcardStats = useMemo(() => {
    const cards = items.filter((i) => i.type === 'flashcard');
    const mastered = cards.filter((c) => progress[c.id]?.status === 'mastered').length;
    return { total: cards.length, mastered };
  }, [items, progress]);

  const handleMarkFlashcard = async (itemId: string, status: FlashcardMasteryStatus) => {
    setSavingId(itemId);
    const optimistic: FlashcardProgressRecord = {
      itemId,
      status,
      reviewCount: (progress[itemId]?.reviewCount ?? 0) + 1,
      updatedAt: new Date().toISOString(),
    };
    const nextProgress = { ...progress, [itemId]: optimistic };
    setProgress(nextProgress);
    await saveCachedRevisionData({ items, subjects, flashcardProgress: nextProgress });

    try {
      const res = await apiRequest<{ progress: FlashcardProgressRecord }>(
        `/api/revision/flashcards/${itemId}/status`,
        {
          method: 'POST',
          body: { status },
        },
      );
      setProgress((prev) => ({ ...prev, [itemId]: res.progress }));
    } catch {
      // Keep local IndexedDB progress smoothly if offline
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-24 rounded-2xl bg-slate-200/70 dark:bg-slate-800 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-72 rounded-2xl bg-slate-200/70 dark:bg-slate-800 animate-pulse" />
          <div className="h-72 rounded-2xl bg-slate-200/70 dark:bg-slate-800 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Sticky Notes &amp; Flashcards
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Neat swipeable visual stacks per subject—one simple diagram, formula, or key fact per sticky note.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 tabular-nums">
            <span className="text-slate-500 dark:text-slate-400">Flashcards Mastered:</span>{' '}
            <strong className="text-emerald-700 dark:text-emerald-400">
              {flashcardStats.mastered}/{flashcardStats.total}
            </strong>
          </div>
          {offlineFallback && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 px-3 py-2 font-semibold text-amber-900 dark:text-amber-200">
              Offline Cache Active
            </div>
          )}
        </div>
      </div>

      {/* Mode Switcher + Subject Filter + Search */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                {
                  id: 'note' as const,
                  label: `Sticky Notes (${countsByType.note})`,
                  icon: StickyNote,
                },
                {
                  id: 'flashcard' as const,
                  label: `Flashcards (${countsByType.flashcard})`,
                  icon: Layers,
                },
              ]
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-emerald-700 text-white'
                      : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {activeTab === 'note' && (
              <button
                type="button"
                onClick={() => setMemoryLock((prev) => !prev)}
                className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  memoryLock
                    ? 'border-amber-400 bg-amber-100 dark:bg-amber-950/60 text-amber-950 dark:text-amber-200'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {memoryLock ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{memoryLock ? 'Memory Lock On' : 'Test Recall Mode'}</span>
              </button>
            )}

            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by topic or formula..."
                className="w-full min-h-[40px] pl-8 pr-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition ${
              subjectFilter === 'all'
                ? 'bg-slate-900 dark:bg-emerald-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            All My Subjects
          </button>
          {subjects
            .filter((s) => s.isEligibleUtme !== false)
            .map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSubjectFilter(subj.id)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition ${
                  subjectFilter === subj.id
                    ? 'bg-slate-900 dark:bg-emerald-600 text-white'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {subj.name}
              </button>
            ))}
        </div>
      </div>

      {/* Neat Swipeable Stacks per Subject */}
      {filteredItems.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No {activeTab === 'note' ? 'sticky notes' : 'flashcards'} match your current search.
          </p>
        </div>
      ) : activeTab === 'note' ? (
        <div
          className={
            subjectFilter === 'all' && visibleSubjects.length > 1
              ? 'grid grid-cols-1 md:grid-cols-2 gap-6 items-start'
              : 'py-2'
          }
        >
          {visibleSubjects.map((subj) => {
            const subjNotes = filteredItems.filter((item) => item.subjectId === subj.id);
            if (subjNotes.length === 0) return null;
            return (
              <StickySubjectStack
                key={subj.id}
                subjectName={subj.name}
                items={subjNotes}
                memoryLock={memoryLock}
                isExpandedView={subjectFilter !== 'all' || visibleSubjects.length === 1}
                onSelectSubject={() => setSubjectFilter(subj.id)}
              />
            );
          })}
        </div>
      ) : (
        <div
          className={
            subjectFilter === 'all' && visibleSubjects.length > 1
              ? 'grid grid-cols-1 md:grid-cols-2 gap-5 items-start'
              : 'py-2'
          }
        >
          {visibleSubjects.map((subj) => {
            const subjCards = filteredItems.filter((item) => item.subjectId === subj.id);
            if (subjCards.length === 0) return null;
            return (
              <FlashcardSubjectDeck
                key={subj.id}
                subjectName={subj.name}
                cards={subjCards}
                progress={progress}
                savingId={savingId}
                isExpandedView={subjectFilter !== 'all' || visibleSubjects.length === 1}
                onMarkStatus={handleMarkFlashcard}
                onSelectSubject={() => setSubjectFilter(subj.id)}
              />
            );
          })}
        </div>
      )}

      {onNavigate && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
            <Sparkles className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>Want to test these concepts under timed UTME conditions?</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('quizzes')}
              className="min-h-[38px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              Take CBT Drill
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tutor')}
              className="min-h-[38px] px-3.5 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-emerald-500"
            >
              Ask AI Tutor
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
