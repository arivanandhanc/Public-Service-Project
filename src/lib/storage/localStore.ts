'use client';

import type { CategoryKey, Channel, GrievanceInput } from '@/types';

/**
 * Privacy-first local storage. Saved grievances live ONLY in the browser on the
 * user's device — nothing is sent to a server in the MVP. This backs the
 * personal complaint tracker; it is NOT a claim of access to government systems.
 */

const KEY = 'janseva.grievances';

export interface SavedGrievance {
  id: string;
  createdAt: string;
  category: CategoryKey;
  subject: string;
  channel: Channel;
  input: GrievanceInput;
  draftSimple: string;
  draftFormal: string;
  referenceNumber?: string;
  submittedAt?: string;
  reminderAt?: string;
}

function read(): SavedGrievance[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SavedGrievance[]) : [];
  } catch {
    return [];
  }
}

function write(list: SavedGrievance[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage full or unavailable — fail silently, never block the user */
  }
}

export function listGrievances(): SavedGrievance[] {
  return read().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function saveGrievance(g: Omit<SavedGrievance, 'id' | 'createdAt'>): SavedGrievance {
  const record: SavedGrievance = {
    ...g,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const list = read();
  list.push(record);
  write(list);
  return record;
}

export function updateGrievance(id: string, patch: Partial<SavedGrievance>): void {
  const list = read().map((g) => (g.id === id ? { ...g, ...patch } : g));
  write(list);
}

export function deleteGrievance(id: string): void {
  write(read().filter((g) => g.id !== id));
}

export function deleteAll(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
