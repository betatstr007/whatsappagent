'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn, getInitials, nameToHue } from '@/lib/utils';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

type Role = 'client' | 'admin' | 'agent';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string | number;
  badgeColor?: 'green' | 'amber' | 'red' | 'blue';
}

interface UserInfo {
  name?: string;
  email?: string;
  avatar?: string;
  role?: string;
}

interface SidebarProps {
  role: Role;
  currentPath?: string;
  user?: UserInfo;
  onLogout?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

// ─────────────────────────────────────────────
// SVG Icons
// ─────────────────────────────────────────────

const Icons = {
  Overview: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 13a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1v-6z" />
    </svg>
  ),
  Campaigns: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
    </svg>
  ),
  Chatbot: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  Inbox: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
    </svg>
  ),
  Contacts: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Analytics: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Billing: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  Clients: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Revenue: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Agents: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  Projections: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Dashboard: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  Leads: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Commissions: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2zM10 8.5a.5.5 0 11-1 0 .5.5 0 011 0zm5 5a.5.5 0 11-1 0 .5.5 0 011 0z" />
    </svg>
  ),
  Onboarding: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  Settings: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Logout: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
  ),
  Menu: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  ChevronLeft: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  ),
  ChevronRight: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  ),
  WhatsApp: (
    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
};

// ─────────────────────────────────────────────
// Navigation config per role
// ─────────────────────────────────────────────

function getNavItems(role: Role): { section?: string; items: NavItem[] }[] {
  if (role === 'client') {
    return [
      {
        items: [
          { label: 'Overview', href: '/dashboard', icon: Icons.Overview },
          { label: 'Campaigns', href: '/dashboard/campaigns', icon: Icons.Campaigns },
          { label: 'Chatbot', href: '/dashboard/chatbot', icon: Icons.Chatbot },
          { label: 'Inbox', href: '/dashboard/inbox', icon: Icons.Inbox, badge: 3, badgeColor: 'green' },
          { label: 'Contacts', href: '/dashboard/contacts', icon: Icons.Contacts },
        ],
      },
      {
        section: 'Reports',
        items: [
          { label: 'Analytics', href: '/dashboard/analytics', icon: Icons.Analytics },
          { label: 'Billing', href: '/dashboard/billing', icon: Icons.Billing },
          { label: 'Settings', href: '/dashboard/settings', icon: Icons.Settings },
        ],
      },
    ];
  }

  if (role === 'admin') {
    return [
      {
        items: [
          { label: 'Overview', href: '/admin', icon: Icons.Overview },
          { label: 'Clients', href: '/admin/clients', icon: Icons.Clients },
          { label: 'Revenue', href: '/admin/revenue', icon: Icons.Revenue },
          { label: 'Agents', href: '/admin/agents', icon: Icons.Agents },
          { label: 'Projections', href: '/admin/projections', icon: Icons.Projections },
        ],
      },
      {
        section: 'System',
        items: [
          { label: 'Analytics', href: '/admin/analytics', icon: Icons.Analytics },
          { label: 'Campaigns', href: '/admin/campaigns', icon: Icons.Campaigns },
          { label: 'Settings', href: '/admin/settings', icon: Icons.Settings },
        ],
      },
    ];
  }

  // agent
  return [
    {
      items: [
        { label: 'Dashboard', href: '/agent', icon: Icons.Dashboard },
        { label: 'Leads', href: '/agent/leads', icon: Icons.Leads, badge: 'New', badgeColor: 'amber' },
        { label: 'Commissions', href: '/agent/commissions', icon: Icons.Commissions },
        { label: 'Onboarding', href: '/agent/onboarding', icon: Icons.Onboarding },
      ],
    },
    {
      section: 'Account',
      items: [
        { label: 'Analytics', href: '/agent/analytics', icon: Icons.Analytics },
        { label: 'Settings', href: '/agent/settings', icon: Icons.Settings },
      ],
    },
  ];
}

// ─────────────────────────────────────────────
// Role badge labels
// ─────────────────────────────────────────────

const roleMeta: Record<Role, { label: string; color: string }> = {
  client: { label: 'Client Portal', color: 'text-[#25D366]' },
  admin: { label: 'Admin Panel', color: 'text-amber-400' },
  agent: { label: 'Agent Portal', color: 'text-blue-400' },
};

// ─────────────────────────────────────────────
// Badge component
// ─────────────────────────────────────────────

function NavBadge({ value, color }: { value: string | number; color?: string }) {
  const colorClasses = {
    green: 'bg-[#25D366]/10 text-[#25D366] border-[#25D366]/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  };

  return (
    <span
      className={cn(
        'ml-auto px-1.5 py-0.5 text-[10px] font-bold rounded-full border',
        colorClasses[color as keyof typeof colorClasses] ?? colorClasses.green,
      )}
    >
      {value}
    </span>
  );
}

// ─────────────────────────────────────────────
// User Avatar
// ─────────────────────────────────────────────

function UserAvatar({ name, avatar, size = 'md' }: { name: string; avatar?: string; size?: 'sm' | 'md' }) {
  const hue = nameToHue(name);
  const initials = getInitials(name);
  const sizeClass = size === 'sm' ? 'w-8 h-8 text-xs' : 'w-10 h-10 text-sm';

  if (avatar) {
    return (
      <img
        src={avatar}
        alt={name}
        className={cn('rounded-xl object-cover flex-shrink-0', sizeClass)}
      />
    );
  }

  return (
    <div
      className={cn('rounded-xl flex items-center justify-center font-bold flex-shrink-0', sizeClass)}
      style={{ background: `hsl(${hue}, 60%, 30%)`, color: `hsl(${hue}, 80%, 80%)` }}
    >
      {initials}
    </div>
  );
}

// ─────────────────────────────────────────────
// Sidebar Component
// ─────────────────────────────────────────────

export default function Sidebar({
  role,
  currentPath,
  user = { name: 'ViralSpike User', email: 'user@viralspike.pk', role: 'User' },
  onLogout,
  collapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const pathname = usePathname();
  const activePath = currentPath ?? pathname;
  const navGroups = getNavItems(role);
  const meta = roleMeta[role];

  const [mobileOpen, setMobileOpen] = useState(false);

  // ── Nav Link
  function NavLink({ item }: { item: NavItem }) {
    const isActive =
      activePath === item.href ||
      (item.href !== '/dashboard' &&
        item.href !== '/admin' &&
        item.href !== '/agent' &&
        activePath.startsWith(item.href));

    return (
      <Link
        href={item.href}
        onClick={() => setMobileOpen(false)}
        className={cn(
          'flex items-center gap-3 px-3 py-2.5 rounded-xl',
          'text-sm font-medium transition-all duration-200',
          'group relative',
          isActive
            ? 'bg-[#25D366]/10 text-[#25D366]'
            : 'text-gray-400 hover:text-white hover:bg-white/5',
          collapsed && 'justify-center px-2',
        )}
      >
        {/* Active indicator bar */}
        {isActive && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-[#25D366] rounded-full" />
        )}

        {/* Icon */}
        <span
          className={cn(
            'flex-shrink-0 transition-colors',
            isActive ? 'text-[#25D366]' : 'text-gray-500 group-hover:text-gray-300',
          )}
        >
          {item.icon}
        </span>

        {/* Label */}
        {!collapsed && (
          <span className="flex-1 truncate">{item.label}</span>
        )}

        {/* Badge */}
        {!collapsed && item.badge !== undefined && (
          <NavBadge value={item.badge} color={item.badgeColor} />
        )}

        {/* Tooltip for collapsed mode */}
        {collapsed && (
          <div className="absolute left-full ml-2 z-50 hidden group-hover:block">
            <div className="bg-[#1A2235] text-white text-xs font-medium px-2.5 py-1.5 rounded-lg border border-white/10 whitespace-nowrap shadow-xl">
              {item.label}
              {item.badge !== undefined && (
                <NavBadge value={item.badge} color={item.badgeColor} />
              )}
            </div>
          </div>
        )}
      </Link>
    );
  }

  // ── Sidebar inner content
  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* ── Logo */}
      <div
        className={cn(
          'flex items-center gap-3 px-4 py-5 border-b border-white/[0.06]',
          collapsed && 'justify-center px-2',
        )}
      >
        {/* WhatsApp Logo */}
        <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
          {Icons.WhatsApp}
        </div>

        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-base leading-none font-heading">
              ViralSpike
            </p>
            <p className={cn('text-xs font-semibold mt-0.5', meta.color)}>
              {meta.label}
            </p>
          </div>
        )}

        {/* Collapse toggle (desktop only) */}
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className={cn(
              'hidden lg:flex items-center justify-center w-6 h-6 rounded-lg',
              'text-gray-500 hover:text-white hover:bg-white/10 transition-colors',
              'flex-shrink-0',
              collapsed && 'ml-0',
            )}
          >
            {collapsed ? Icons.ChevronRight : Icons.ChevronLeft}
          </button>
        )}
      </div>

      {/* ── Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-hide">
        {navGroups.map((group, gi) => (
          <div key={gi}>
            {/* Section label */}
            {group.section && !collapsed && (
              <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest px-3 mb-2">
                {group.section}
              </p>
            )}
            {group.section && collapsed && (
              <div className="border-t border-white/[0.06] my-2" />
            )}

            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* ── Bottom user section */}
      <div className="border-t border-white/[0.06] p-3 space-y-2">
        {/* User card */}
        <div
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-xl',
            'hover:bg-white/5 transition-colors cursor-pointer',
            collapsed && 'justify-center px-2',
          )}
        >
          <UserAvatar name={user.name ?? 'VS User'} avatar={user.avatar} />
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {user.name ?? 'ViralSpike User'}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {user.email ?? 'user@viralspike.pk'}
              </p>
            </div>
          )}
        </div>

        {/* Logout button */}
        <button
          onClick={onLogout}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl',
            'text-sm font-medium text-gray-500',
            'hover:text-red-400 hover:bg-red-500/10 transition-all duration-200',
            'group',
            collapsed && 'justify-center px-2',
          )}
        >
          <span className="flex-shrink-0 group-hover:text-red-400 transition-colors">
            {Icons.Logout}
          </span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Mobile hamburger */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-[#141A26] border border-white/10 text-gray-400 hover:text-white transition-colors shadow-lg"
        onClick={() => setMobileOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        {Icons.Menu}
      </button>

      {/* ── Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Mobile sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 bottom-0 z-40 w-64',
          'bg-[#0B0F17] border-r border-white/[0.06]',
          'transform transition-transform duration-300 ease-out',
          'lg:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {sidebarContent}
      </aside>

      {/* ── Desktop sidebar */}
      <aside
        className={cn(
          'hidden lg:flex flex-col',
          'fixed top-0 left-0 bottom-0 z-30',
          'bg-[#0B0F17] border-r border-white/[0.06]',
          'transition-all duration-300 ease-out',
          collapsed ? 'w-[72px]' : 'w-64',
        )}
      >
        {sidebarContent}
      </aside>

      {/* ── Desktop spacer to offset content */}
      <div
        className={cn(
          'hidden lg:block flex-shrink-0 transition-all duration-300',
          collapsed ? 'w-[72px]' : 'w-64',
        )}
      />
    </>
  );
}
