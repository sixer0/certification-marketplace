'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  BookOpen,
  LayoutDashboard,
  ShoppingCart,
  BarChart3,
  Users,
  Settings,
  Shield,
  FileText,
  CreditCard,
  Archive,
} from 'lucide-react'
import { cn } from '@/utils/cn'

interface NavGroup {
  label: string
  items: NavItem[]
}

interface NavItem {
  href: string
  label: string
  icon: React.ReactNode
}

interface SidebarProps {
  role?: 'admin' | 'participant'
}

/**
 * Sidebar component with collapsible navigation.
 * Features: Grouped navigation items, active state indicators, uses surface.elevated.
 */
export function Sidebar({ role = 'participant' }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  const myLearningGroup: NavGroup = {
    label: 'My Learning',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
      { href: '/my-learning', label: 'My Courses', icon: <BookOpen className="h-5 w-5" /> },
      { href: '/enrollments', label: 'Enrollments', icon: <ShoppingCart className="h-5 w-5" /> },
      { href: '/certificates', label: 'Certificates', icon: <FileText className="h-5 w-5" /> },
    ],
  }

  const adminGroup: NavGroup = {
    label: 'Admin',
    items: [
      { href: '/admin', label: 'Admin Panel', icon: <Shield className="h-5 w-5" /> },
      { href: '/admin/users', label: 'Users', icon: <Users className="h-5 w-5" /> },
      { href: '/admin/programs', label: 'Programs', icon: <BookOpen className="h-5 w-5" /> },
      { href: '/admin/analytics', label: 'Analytics', icon: <BarChart3 className="h-5 w-5" /> },
    ],
  }

  const financeGroup: NavGroup = {
    label: 'Finance',
    items: [
      { href: '/billing', label: 'Billing', icon: <CreditCard className="h-5 w-5" /> },
      { href: '/invoices', label: 'Invoices', icon: <FileText className="h-5 w-5" /> },
    ],
  }

  const settingsGroup: NavGroup = {
    label: 'Settings',
    items: [
      { href: '/settings', label: 'Settings', icon: <Settings className="h-5 w-5" /> },
    ],
  }

  const navGroups: NavGroup[] = role === 'admin'
    ? [myLearningGroup, adminGroup, financeGroup, settingsGroup]
    : [myLearningGroup, financeGroup, settingsGroup]

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <aside
      className={cn(
        'bg-surface-elevated border-r border-surface-subtle h-screen sticky top-0 transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Collapse toggle */}
      <div className="flex justify-end p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 text-gray-600 hover:text-primary rounded hover:bg-surface-subtle"
        >
          {collapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
        </button>
      </div>

      {/* Navigation groups */}
      <nav className="px-2 pb-4 overflow-y-auto h-[calc(100vh-3rem)]">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-4">
            {!collapsed && (
              <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                {group.label}
              </h3>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item.href}>
                  {isActive(item.href) ? (
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                        collapsed ? 'justify-center' : '',
                        'text-primary bg-white shadow-sm'
                      )}
                    >
                      {item.icon}
                      {!collapsed && <span>{item.label}</span>}
                    </Link>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                        collapsed ? 'justify-center' : '',
                        'text-gray-600 hover:text-primary hover:bg-white'
                      )}
                    >
                      {item.icon}
                      {!collapsed && <span>{item.label}</span>}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}