import { useState, useEffect } from 'react';

const STORAGE_KEY = 'program-17hari-progress-v1';

export function useProgress() {
  const [completedDays, setCompletedDays] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return new Set(JSON.parse(stored) as number[]);
    } catch {}
    return new Set<number>();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedDays]));
    } catch {}
  }, [completedDays]);

  const toggleDay = (dayId: number) => {
    setCompletedDays(prev => {
      const next = new Set(prev);
      if (next.has(dayId)) next.delete(dayId);
      else next.add(dayId);
      return next;
    });
  };

  const isCompleted = (dayId: number) => completedDays.has(dayId);
  const completedCount = completedDays.size;
  const completionPercent = Math.round((completedCount / 17) * 100);

  return { completedDays, toggleDay, isCompleted, completedCount, completionPercent };
}
