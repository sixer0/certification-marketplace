'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  User,
  ChevronDown,
  BookOpen,
  Shield,
  LayoutDashboard,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { Container } from './Container'

interface NavLink {
  href: string
  label: string
  icon?: React.ReactNode
}

interface NavbarProps {
  role?: 'admin' | 'participant'
  userName?: string
}

/**
 * Navbar component with role-aware navigation.
 * Features: Professional logo placement, user profile dropdown, responsive mobile menu.
 */
export function Navbar({ role = 'participant', userName = 'User' }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  const pathname = usePathname()

  const participantLinks: NavLink[] = [
    { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { href: '/programs', label: 'Programs', icon: <BookOpen className="h-4 w-4" /> },
    { href: '/my-learning', label: 'My Learning' },
  ]

  const adminLinks: NavLink[] = [
    { href: '/admin', label: 'Admin Panel', icon: <Shield className="h-4 w-4" /> },
    { href: '/admin/programs', label: 'Manage Programs' },
    { href: '/admin/users', label: 'Users' },
  ]

  const navLinks = role === 'admin' ? [...adminLinks, ...participantLinks] : participantLinks

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <nav className="bg-white border-b border-surface-subtle sticky top-0 z-50">
      <Container>
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center mr-2">
                <span className="text-white font-bold text-lg">CM</span>
              </div>
              <span className="font-heading font-semibold text-xl text-gray-900">
                Certification Marketplace
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  isActive(link.href) ? 'text-primary' : 'text-gray-600'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* User Profile */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary rounded-lg hover:bg-surface-subtle transition-colors"
              >
                <div className="h-8 w-8 bg-surface-elevated rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-gray-600" />
                </div>
                <span>{userName}</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-surface-subtle py-1 z-50">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-surface-subtle"
                  >
                    Profile
                  </Link>
                  <Link
                    href="/settings"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-surface-subtle"
                  >
                    Settings
                  </Link>
                  <hr className="my-1 border-surface-subtle" />
                  <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-surface-subtle">
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-primary rounded-lg hover:bg-surface-subtle"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-surface-subtle py-4">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg',
                    isActive(link.href)
                      ? 'text-primary bg-surface-elevated'
                      : 'text-gray-600 hover:text-primary hover:bg-surface-subtle'
                  )}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}
              <hr className="my-2 border-surface-subtle" />
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary hover:bg-surface-subtle rounded-lg"
              >
                Profile
              </Link>
              <button className="w-full text-left px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary hover:bg-surface-subtle rounded-lg">
                Sign Out
              </button>
            </div>
          </div>
        )}
      </Container>
    </nav>
  )
}