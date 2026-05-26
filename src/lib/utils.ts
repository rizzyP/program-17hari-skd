import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Phase color maps
export const PHASE_ACCENT: Record<string, string> = {
  blue: '#3b82f6',
  green: '#10b981',
  purple: '#8b5cf6',
  red: '#f43f5e',
  orange: '#ff5c1a',
};

export const PHASE_BORDER: Record<string, string> = {
  blue: 'border-l-blue-500',
  green: 'border-l-emerald-500',
  purple: 'border-l-violet-500',
  red: 'border-l-rose-500',
  orange: 'border-l-orange-500',
};

export const PHASE_TEXT: Record<string, string> = {
  blue: 'text-blue-400',
  green: 'text-emerald-400',
  purple: 'text-violet-400',
  red: 'text-rose-400',
  orange: 'text-orange-400',
};

export const PHASE_BG: Record<string, string> = {
  blue: 'bg-blue-500/10',
  green: 'bg-emerald-500/10',
  purple: 'bg-violet-500/10',
  red: 'bg-rose-500/10',
  orange: 'bg-orange-500/10',
};

export const PHASE_RING: Record<string, string> = {
  blue: 'ring-blue-500/30',
  green: 'ring-emerald-500/30',
  purple: 'ring-violet-500/30',
  red: 'ring-rose-500/30',
  orange: 'ring-orange-500/30',
};

export const TYPE_COLOR: Record<string, string> = {
  belajar: 'text-sky-400 bg-sky-400/10',
  praktik: 'text-emerald-400 bg-emerald-400/10',
  evaluasi: 'text-amber-400 bg-amber-400/10',
  aps: 'text-orange-400 bg-orange-400/10',
  tryout: 'text-rose-400 bg-rose-400/10',
  strategi: 'text-orange-300 bg-orange-300/10',
};
