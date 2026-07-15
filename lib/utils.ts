// ============================================================
// ViralSpike — Utility Functions
// ============================================================

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ClientStatus, Plan, ContactTag } from './data/mock-data';

// ─────────────────────────────────────────────
// cn — className merger (clsx + tailwind-merge)
// ─────────────────────────────────────────────

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ─────────────────────────────────────────────
// formatPKR — format Pakistani Rupees
// ─────────────────────────────────────────────

/**
 * Format a number as Pakistani Rupees.
 * Uses South Asian numbering for amounts >= 100,000 (lakhs/crores).
 * @param amount  Number to format
 * @param compact If true, abbreviate to K/L/Cr
 */
export function formatPKR(amount: number, compact: boolean = false): string {
  if (compact) {
    if (amount >= 10_000_000) {
      return `₨${(amount / 10_000_000).toFixed(2)}Cr`;
    }
    if (amount >= 100_000) {
      return `₨${(amount / 100_000).toFixed(1)}L`;
    }
    if (amount >= 1_000) {
      return `₨${(amount / 1_000).toFixed(0)}K`;
    }
    return `₨${amount}`;
  }

  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format as PKR without the currency symbol — just the number with commas.
 */
export function formatPKRNumber(amount: number): string {
  return new Intl.NumberFormat('en-PK', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// ─────────────────────────────────────────────
// formatNumber — compact number formatting
// ─────────────────────────────────────────────

/**
 * Format a number with K/M/B suffixes.
 * @param n         Number to format
 * @param decimals  Decimal places for compact values
 */
export function formatNumber(n: number, decimals: number = 1): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(decimals)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(decimals)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(decimals)}K`;
  return n.toString();
}

/**
 * Format number with locale commas (no abbreviation).
 */
export function formatLong(n: number): string {
  return new Intl.NumberFormat('en-PK').format(n);
}

/**
 * Format a percentage value.
 */
export function formatPercent(n: number, decimals: number = 1): string {
  return `${n >= 0 ? '+' : ''}${n.toFixed(decimals)}%`;
}

// ─────────────────────────────────────────────
// timeAgo — relative time from date string
// ─────────────────────────────────────────────

/**
 * Returns a human-readable relative time string.
 * @param date ISO date string or Date object
 */
export function timeAgo(date: string | Date): string {
  const now = new Date();
  const then = typeof date === 'string' ? new Date(date) : date;
  const diffMs = now.getTime() - then.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 30) return 'just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDay === 1) return 'yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;
  if (diffWeek < 4) return `${diffWeek}w ago`;
  if (diffMonth < 12) return `${diffMonth}mo ago`;
  return `${diffYear}y ago`;
}

/**
 * Format a date as a readable string (e.g. "15 Jul 2026").
 */
export function formatDate(date: string | Date, includeTime: boolean = false): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const opts: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(includeTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  };
  return d.toLocaleDateString('en-PK', opts);
}

// ─────────────────────────────────────────────
// getStatusColor — map status → Tailwind color classes
// ─────────────────────────────────────────────

export interface ColorSet {
  bg: string;
  text: string;
  border: string;
  dot: string;
  badge: string;
}

export function getStatusColor(status: ClientStatus): ColorSet {
  switch (status) {
    case 'active':
      return {
        bg: 'bg-green-primary/10',
        text: 'text-green-primary',
        border: 'border-green-primary/20',
        dot: 'bg-green-primary',
        badge: 'badge-green',
      };
    case 'trial':
      return {
        bg: 'bg-accent-blue/10',
        text: 'text-accent-blue',
        border: 'border-accent-blue/20',
        dot: 'bg-accent-blue',
        badge: 'badge-blue',
      };
    case 'inactive':
      return {
        bg: 'bg-gray-500/10',
        text: 'text-gray-400',
        border: 'border-gray-500/20',
        dot: 'bg-gray-500',
        badge: 'bg-gray-500/10 text-gray-400 border border-gray-500/20 px-2 py-0.5 rounded-full text-xs font-semibold',
      };
    case 'suspended':
      return {
        bg: 'bg-accent-red/10',
        text: 'text-accent-red',
        border: 'border-accent-red/20',
        dot: 'bg-accent-red',
        badge: 'badge-red',
      };
    default:
      return {
        bg: 'bg-gray-500/10',
        text: 'text-gray-400',
        border: 'border-gray-500/20',
        dot: 'bg-gray-500',
        badge: '',
      };
  }
}

export function getCampaignStatusColor(status: string): ColorSet {
  switch (status) {
    case 'running':
      return { bg: 'bg-green-primary/10', text: 'text-green-primary', border: 'border-green-primary/20', dot: 'bg-green-primary', badge: 'badge-green' };
    case 'scheduled':
      return { bg: 'bg-accent-blue/10', text: 'text-accent-blue', border: 'border-accent-blue/20', dot: 'bg-accent-blue', badge: 'badge-blue' };
    case 'completed':
      return { bg: 'bg-accent-purple/10', text: 'text-accent-purple', border: 'border-accent-purple/20', dot: 'bg-accent-purple', badge: 'bg-accent-purple/10 text-accent-purple border border-accent-purple/20 px-2 py-0.5 rounded-full text-xs font-semibold' };
    case 'paused':
      return { bg: 'bg-accent-amber/10', text: 'text-accent-amber', border: 'border-accent-amber/20', dot: 'bg-accent-amber', badge: 'badge-amber' };
    case 'draft':
      return { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/20', dot: 'bg-gray-500', badge: '' };
    default:
      return { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/20', dot: 'bg-gray-500', badge: '' };
  }
}

// ─────────────────────────────────────────────
// getPlanColor — map plan → color classes
// ─────────────────────────────────────────────

export interface PlanColorSet {
  bg: string;
  text: string;
  border: string;
  gradient: string;
  icon: string;
}

export function getPlanColor(plan: Plan): PlanColorSet {
  switch (plan) {
    case 'Starter':
      return {
        bg: 'bg-gray-500/10',
        text: 'text-gray-300',
        border: 'border-gray-500/20',
        gradient: 'from-gray-600 to-gray-400',
        icon: '🌱',
      };
    case 'Growth':
      return {
        bg: 'bg-accent-blue/10',
        text: 'text-accent-blue',
        border: 'border-accent-blue/20',
        gradient: 'from-blue-600 to-blue-400',
        icon: '📈',
      };
    case 'Pro':
      return {
        bg: 'bg-accent-purple/10',
        text: 'text-accent-purple',
        border: 'border-accent-purple/20',
        gradient: 'from-purple-600 to-purple-400',
        icon: '⚡',
      };
    case 'Enterprise':
      return {
        bg: 'bg-accent-amber/10',
        text: 'text-accent-amber',
        border: 'border-accent-amber/20',
        gradient: 'from-amber-600 to-amber-400',
        icon: '👑',
      };
    default:
      return {
        bg: 'bg-gray-500/10',
        text: 'text-gray-400',
        border: 'border-gray-500/20',
        gradient: 'from-gray-600 to-gray-400',
        icon: '•',
      };
  }
}

export function getTagColor(tag: ContactTag): string {
  switch (tag) {
    case 'hot': return 'badge-red';
    case 'vip': return 'badge-amber';
    case 'customer': return 'badge-green';
    case 'lead': return 'badge-blue';
    case 'follow-up': return 'badge-amber';
    case 'cold': return 'bg-gray-500/10 text-gray-400 border border-gray-500/20 px-2 py-0.5 rounded-full text-xs font-semibold';
    case 'vendor': return 'bg-accent-purple/10 text-accent-purple border border-accent-purple/20 px-2 py-0.5 rounded-full text-xs font-semibold';
    case 'supplier': return 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 px-2 py-0.5 rounded-full text-xs font-semibold';
    default: return 'badge-blue';
  }
}

export function getAgentTierColor(tier: string): ColorSet {
  switch (tier) {
    case 'Diamond':
      return { bg: 'bg-accent-blue/10', text: 'text-accent-blue', border: 'border-accent-blue/20', dot: 'bg-accent-blue', badge: 'badge-blue' };
    case 'Gold':
      return { bg: 'bg-accent-amber/10', text: 'text-accent-amber', border: 'border-accent-amber/20', dot: 'bg-accent-amber', badge: 'badge-amber' };
    case 'Silver':
      return { bg: 'bg-gray-400/10', text: 'text-gray-300', border: 'border-gray-400/20', dot: 'bg-gray-400', badge: '' };
    case 'Bronze':
      return { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/20', dot: 'bg-orange-400', badge: '' };
    default:
      return { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/20', dot: 'bg-gray-500', badge: '' };
  }
}

// ─────────────────────────────────────────────
// Misc helpers
// ─────────────────────────────────────────────

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Calculate percentage.
 */
export function pct(value: number, total: number, decimals: number = 1): number {
  if (total === 0) return 0;
  return parseFloat(((value / total) * 100).toFixed(decimals));
}

/**
 * Generate a random ID (for demo purposes).
 */
export function genId(prefix: string = ''): string {
  return `${prefix}${Math.random().toString(36).slice(2, 9).toUpperCase()}`;
}

/**
 * Truncate a string to maxLength with ellipsis.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength - 3)}...`;
}

/**
 * Capitalize first letter of each word.
 */
export function titleCase(str: string): string {
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Get initials from a name (up to 2 chars).
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

/**
 * Generate a consistent hue for avatar backgrounds from a name.
 */
export function nameToHue(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % 360;
}

/**
 * Format phone number to display format.
 */
export function formatPhone(phone: string): string {
  // +923001234567 → 0300-1234567
  const clean = phone.replace(/\D/g, '');
  if (clean.startsWith('92') && clean.length === 12) {
    const local = '0' + clean.slice(2);
    return `${local.slice(0, 4)}-${local.slice(4)}`;
  }
  return phone;
}

/**
 * Safely parse JSON with a fallback.
 */
export function safeParseJSON<T>(str: string, fallback: T): T {
  try {
    return JSON.parse(str) as T;
  } catch {
    return fallback;
  }
}

/**
 * Sleep for N milliseconds (use in async contexts).
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Debounce a function.
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
