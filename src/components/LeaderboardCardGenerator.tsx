import { useEffect, useRef } from 'react';
import { Download } from 'lucide-react';
import type { LeaderboardEntry } from '../types/app';

interface LeaderboardCardGeneratorProps {
  examDateLabel: string;
  entries: LeaderboardEntry[];
}

export function LeaderboardCardGenerator({
  examDateLabel,
  entries,
}: LeaderboardCardGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1080;
    const H = 1480;
    canvas.width = W;
    canvas.height = H;

    // Clean academic editorial dark green + ivory card
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#0f172a');
    bgGrad.addColorStop(1, '#064e3b');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle geometric accent rings
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(960, 140, 220, 0, Math.PI * 2);
    ctx.stroke();

    // Header
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('LIFTOFF ACADEMY  ·  POWERED BY THE ABBASON HUB', 72, 95);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 58px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('WEEKLY JAMB MOCK', 72, 175);
    ctx.fillText('LEADERBOARD', 72, 240);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 26px "Manrope", sans-serif';
    ctx.fillText(
      `Saturday Exam Date: ${examDateLabel}  ·  Practice Scoring Over 400`,
      72,
      295,
    );

    // Card container
    const cardY = 340;
    const cardH = 955;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(64, cardY, W - 128, cardH, 32);
    ctx.fill();

    // Table Header
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 22px "Manrope", sans-serif';
    ctx.fillText('RANK', 104, cardY + 56);
    ctx.fillText('CANDIDATE & SUBJECT SCORES (/100)', 210, cardY + 56);
    ctx.fillText('TOTAL / 400', 810, cardY + 56);

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(100, cardY + 78);
    ctx.lineTo(W - 100, cardY + 78);
    ctx.stroke();

    const topRows = entries.slice(0, 10);
    if (topRows.length === 0) {
      ctx.fillStyle = '#64748b';
      ctx.font = '600 28px "Manrope", sans-serif';
      ctx.fillText('No submitted mock exam results recorded for this week yet.', 120, cardY + 180);
    } else {
      topRows.forEach((row, idx) => {
        const y = cardY + 132 + idx * 82;
        if (idx < 3) {
          ctx.fillStyle = idx === 0 ? '#ecfdf5' : '#f8fafc';
          ctx.beginPath();
          ctx.roundRect(92, y - 40, W - 184, 70, 14);
          ctx.fill();
        }

        ctx.fillStyle = idx === 0 ? '#047857' : '#0f172a';
        ctx.font = 'bold 28px "JetBrains Mono", monospace';
        ctx.fillText(`#${row.rank}`, 108, y - 4);

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
        const nameTrimmed =
          row.studentName.length > 28 ? `${row.studentName.slice(0, 27)}…` : row.studentName;
        ctx.fillText(nameTrimmed, 210, y - 12);

        const subjLine =
          row.subjectScores && row.subjectScores.length > 0
            ? row.subjectScores
                .map((s) => `${s.subjectName.replace(/^Use of /, '').slice(0, 4).toUpperCase()} ${s.scoreOver100}`)
                .join(' · ')
            : row.combinationLabel;
        ctx.fillStyle = '#475569';
        ctx.font = '600 17px "JetBrains Mono", monospace';
        ctx.fillText(subjLine, 210, y + 16);

        ctx.fillStyle = idx === 0 ? '#047857' : '#0f172a';
        ctx.font = 'bold 28px "JetBrains Mono", monospace';
        ctx.fillText(`${row.scoreOver400} / 400`, 810, y - 4);
      });
    }

    // Motivational Closing Footer
    ctx.fillStyle = '#ecfdf5';
    ctx.font = '600 26px "Manrope", sans-serif';
    ctx.fillText(
      '“You don’t have to be great to start, but you have to start to be great.”',
      72,
      1365,
    );
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '500 20px "Manrope", sans-serif';
    ctx.fillText(
      'LiftOff Academy JAMB-format practice weighting (Use of English 60 Q + 3 Subjects × 40 Q).',
      72,
      1410,
    );
  }, [examDateLabel, entries]);

  function handleDownloadPng() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `LiftOff-Weekly-Leaderboard-${examDateLabel}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Shareable Weekly Leaderboard Card
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Download a high-resolution PNG card for WhatsApp groups and student celebration.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownloadPng}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Download Leaderboard PNG</span>
        </button>
      </div>

      <div className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden bg-slate-900 max-w-md">
        <canvas ref={canvasRef} className="w-full h-auto block" />
      </div>
    </div>
  );
}
