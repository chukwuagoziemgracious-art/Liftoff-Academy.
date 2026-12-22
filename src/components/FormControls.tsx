import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  id: string;
  showPassword: boolean;
  onToggleVisibility: () => void;
}

export function PasswordInput({
  id,
  showPassword,
  onToggleVisibility,
  className = '',
  ...props
}: PasswordInputProps) {
  return (
    <div className="relative">
      <input
        id={id}
        type={showPassword ? 'text' : 'password'}
        className={`w-full min-h-[48px] pl-4 pr-12 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/70 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600 ${className}`}
        {...props}
      />
      <button
        type="button"
        onClick={onToggleVisibility}
        aria-label={showPassword ? 'Hide password' : 'Show password'}
        className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors"
      >
        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
}

export const INPUT_CLASS =
  'w-full min-h-[48px] px-4 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/70 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600';

export const BTN_PRIMARY =
  'min-h-[48px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.985] disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-[transform,background-color,opacity] whitespace-nowrap';

export const BTN_DARK =
  'min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 active:scale-[0.985] disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-[transform,background-color,opacity] whitespace-nowrap';

export const BTN_SECONDARY =
  'min-h-[46px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.985] disabled:opacity-50 text-slate-800 dark:text-slate-100 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-[transform,background-color,border-color,opacity] whitespace-nowrap';
