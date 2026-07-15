'use client';

import React from 'react';
import { cn } from '@/lib/utils';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

type ChangeType = 'up' | 'down' | 'neutral';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeType?: ChangeType;
  changeSuffix?: string;
  changeLabel?: string;
  icon?: React.ReactNode;
  color?: 'green' | 'blue' | 'amber' | 'purple' | 'red' | 'gray';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  subtitle?: string;
  footer?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  animated?: boolean;
  delay?: number;
}

// ─────────────────────────────────────────────
// Color maps
// ─────────────────────────────────────────────

const colorMap = {
  green: {
    iconBg: 'bg-[#25D366]/10',
    iconText: 'text-[#25D366]',
    border: 'hover:border-[#25D366]/30',
    glow: 'hover:shadow-[0_0_30px_rgba(37,211,102,0.1)]',
    trend: 'text-[#25D366]',
    trendBg: 'bg-[#25D366]/10',
    bar: 'bg-[#25D366]',
  },
  blue: {
    iconBg: 'bg-blue-500/10',
    iconText: 'text-blue-400',
    border: 'hover:border-blue-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]',
    trend: 'text-blue-400',
    trendBg: 'bg-blue-500/10',
    bar: 'bg-blue-500',
  },
  amber: {
    iconBg: 'bg-amber-500/10',
    iconText: 'text-amber-400',
    border: 'hover:border-amber-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]',
    trend: 'text-amber-400',
    trendBg: 'bg-amber-500/10',
    bar: 'bg-amber-500',
  },
  purple: {
    iconBg: 'bg-purple-500/10',
    iconText: 'text-purple-400',
    border: 'hover:border-purple-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]',
    trend: 'text-purple-400',
    trendBg: 'bg-purple-500/10',
    bar: 'bg-purple-500',
  },
  red: {
    iconBg: 'bg-red-500/10',
    iconText: 'text-red-400',
    border: 'hover:border-red-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(239,68,68,0.1)]',
    trend: 'text-red-400',
    trendBg: 'bg-red-500/10',
    bar: 'bg-red-500',
  },
  gray: {
    iconBg: 'bg-gray-500/10',
    iconText: 'text-gray-400',
    border: 'hover:border-gray-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(107,114,128,0.05)]',
    trend: 'text-gray-400',
    trendBg: 'bg-gray-500/10',
    bar: 'bg-gray-500',
  },
};

// ─────────────────────────────────────────────
// Shimmer Skeleton
// ─────────────────────────────────────────────

function SkeletonPulse({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'rounded-md animate-pulse',
        'bg-gradient-to-r from-white/5 via-white/10 to-white/5 bg-[length:200%_100%]',
        'animate-shimmer',
        className,
      )}
    />
  );
}

// ─────────────────────────────────────────────
// Trend Arrow Icon
// ─────────────────────────────────────────────

function TrendIcon({ type }: { type: ChangeType }) {
  if (type === 'up') {
    return (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    );
  }
  if (type === 'down') {
    return (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    );
  }
  return (
    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
    </svg>
  );
}

// ─────────────────────────────────────────────
// Main StatCard Component
// ─────────────────────────────────────────────

export default function StatCard({
  title,
  value,
  change,
  changeType = 'neutral',
  changeSuffix = '%',
  changeLabel,
  icon,
  color = 'green',
  size = 'md',
  loading = false,
  subtitle,
  footer,
  className,
  onClick,
  animated = true,
  delay = 0,
}: StatCardProps) {
  const colors = colorMap[color];

  const trendColor =
    changeType === 'up'
      ? 'text-[#25D366] bg-[#25D366]/10'
      : changeType === 'down'
      ? 'text-red-400 bg-red-500/10'
      : 'text-gray-400 bg-gray-500/10';

  const sizeClasses = {
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
  };

  const valueSizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  const iconSizeClasses = {
    sm: 'w-9 h-9 text-base',
    md: 'w-11 h-11 text-lg',
    lg: 'w-13 h-13 text-xl',
  };

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
      style={
        animated
          ? { animationDelay: `${delay}ms`, animationFillMode: 'both' }
          : undefined
      }
      className={cn(
        // Base
        'relative overflow-hidden rounded-2xl',
        'bg-[#141A26] border border-white/[0.07]',
        'transition-all duration-300 ease-out',
        // Hover glow + border
        colors.border,
        colors.glow,
        // Card lift on hover
        'hover:-translate-y-1',
        'hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]',
        // Animation
        animated && 'animate-fade-up',
        // Cursor
        onClick && 'cursor-pointer',
        // Size padding
        sizeClasses[size],
        className,
      )}
    >
      {/* Subtle top gradient line */}
      <div
        className={cn(
          'absolute top-0 left-0 right-0 h-[1px]',
          'opacity-0 group-hover:opacity-100 transition-opacity',
        )}
        style={{
          background: `linear-gradient(90deg, transparent, ${
            color === 'green' ? 'rgba(37,211,102,0.4)' :
            color === 'blue' ? 'rgba(59,130,246,0.4)' :
            color === 'amber' ? 'rgba(245,158,11,0.4)' :
            color === 'purple' ? 'rgba(139,92,246,0.4)' :
            color === 'red' ? 'rgba(239,68,68,0.4)' :
            'rgba(107,114,128,0.4)'
          }, transparent)`,
        }}
      />

      {/* Background corner glow */}
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{
          background:
            color === 'green' ? '#25D366' :
            color === 'blue' ? '#3B82F6' :
            color === 'amber' ? '#F59E0B' :
            color === 'purple' ? '#8B5CF6' :
            color === 'red' ? '#EF4444' :
            '#6B7280',
        }}
      />

      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-4">
        {/* Title + subtitle */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <SkeletonPulse className="h-4 w-24 mb-1" />
          ) : (
            <p className="text-sm font-medium text-gray-400 leading-tight truncate">
              {title}
            </p>
          )}
          {subtitle && !loading && (
            <p className="text-xs text-gray-600 mt-0.5 truncate">{subtitle}</p>
          )}
        </div>

        {/* Icon */}
        {icon && (
          <div
            className={cn(
              'flex items-center justify-center rounded-xl flex-shrink-0',
              'transition-transform duration-200',
              colors.iconBg,
              colors.iconText,
              iconSizeClasses[size],
            )}
          >
            {icon}
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mb-3">
        {loading ? (
          <SkeletonPulse className="h-8 w-36 mb-1" />
        ) : (
          <p
            className={cn(
              'font-bold text-white leading-none font-heading tracking-tight',
              valueSizeClasses[size],
            )}
          >
            {value}
          </p>
        )}
      </div>

      {/* Change indicator */}
      {(change !== undefined || changeLabel) && (
        <div className="flex items-center gap-2">
          {change !== undefined && !loading && (
            <span
              className={cn(
                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold',
                trendColor,
              )}
            >
              <TrendIcon type={changeType} />
              {Math.abs(change)}{changeSuffix}
            </span>
          )}
          {loading ? (
            <SkeletonPulse className="h-3 w-28" />
          ) : (
            <span className="text-xs text-gray-500 truncate">
              {changeLabel ?? 'vs last month'}
            </span>
          )}
        </div>
      )}

      {/* Footer slot */}
      {footer && !loading && (
        <div className="mt-4 pt-4 border-t border-white/[0.06]">
          {footer}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// StatCard Grid wrapper
// ─────────────────────────────────────────────

interface StatCardGridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
  className?: string;
}

export function StatCardGrid({ children, columns = 4, className }: StatCardGridProps) {
  const colClasses = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={cn('grid gap-4', colClasses[columns], className)}>
      {children}
    </div>
  );
}
