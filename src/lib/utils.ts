import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Phase color maps
export const PHASE_ACCENT: Record<string, string> = {
  blue: '#0071E3',
  green: '#34C759',
  purple: '#AF52DE',
  red: '#FF3B30',
  orange: '#FF9500',
};

export const PHASE_BORDER: Record<string, string> = {
  blue: 'border-l-blue-500',
  green: 'border-l-emerald-500',
  purple: 'border-l-purple-500',
  red: 'border-l-red-500',
  orange: 'border-l-orange-500',
};

export const PHASE_TEXT: Record<string, string> = {
  blue: 'text-blue-600',
  green: 'text-emerald-600',
  purple: 'text-purple-600',
  red: 'text-red-600',
  orange: 'text-orange-600',
};

export const PHASE_BG: Record<string, string> = {
  blue: 'bg-blue-50',
  green: 'bg-emerald-50',
  purple: 'bg-purple-50',
  red: 'bg-red-50',
  orange: 'bg-orange-50',
};

export const PHASE_RING: Record<string, string> = {
  blue: 'ring-blue-500/20',
  green: 'ring-emerald-500/20',
  purple: 'ring-purple-500/20',
  red: 'ring-red-500/20',
  orange: 'ring-orange-500/20',
};

export const TYPE_COLOR: Record<string, string> = {
  belajar: 'text-blue-600 bg-blue-50',
  praktik: 'text-emerald-600 bg-emerald-50',
  evaluasi: 'text-amber-600 bg-amber-50',
  aps: 'text-purple-600 bg-purple-50',
  tryout: 'text-red-600 bg-red-50',
  strategi: 'text-orange-600 bg-orange-50',
};
