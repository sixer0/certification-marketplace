"use client";

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { 
  LayoutDashboard, 
  User, 
  BookOpen, 
  CreditCard, 
  Award, 
  ClipboardCheck, 
  Settings, 
  LogOut 
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const MENU_ITEMS = {
  Participant: [
    { name: 'My Dashboard', icon: LayoutDashboard, path: '/dashboard/participant' },
    { name: 'My Programs', icon: BookOpen, path: '/dashboard/participant/programs' },
    { name: 'Certificates', icon: Award, path: '/dashboard/participant/certificates' },
    { name: 'Profile', icon: User, path: '/profile' },
  ],
  Admin: [
    { name: 'Overview', icon: LayoutDashboard, path: '/dashboard/admin' },
    { name: 'Manage Programs', icon: BookOpen, path: '/dashboard/admin/programs' },
    { name: 'Verify Participants', icon: ClipboardCheck, path: '/dashboard/admin/verify' },
    { name: 'System Settings', icon: Settings, path: '/dashboard/admin/settings' },
  ],
  Finance: [
    { name: 'Finance Overview', icon: LayoutDashboard, path: '/dashboard/finance' },
    { name: 'Invoices', icon: CreditCard, path: '/dashboard/finance/invoices' },
    { name: 'Payment Reports', icon: Award, path: '/dashboard/finance/reports' },
  ],
  Assessor: [
    { name: 'Assessment List', icon: LayoutDashboard, path: '/dashboard/assessor' },
    { name: 'Scheduling', icon: ClipboardCheck, path: '/dashboard/assessor/schedule' },
    { name: 'Scoring', icon: Award, path: '/dashboard/assessor/scoring' },
  ],
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  if (!user) return null;

  const menu = MENU_ITEMS[user.role as keyof typeof MENU_ITEMS] || [];

  return (
    <div className="min-h-screen flex bg-secondary">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}>
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && <span className="text-primary font-heading font-bold text-xl">CertiMarket</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-gray-100 rounded">
            <div className="w-6 h-6 flex items-center justify-center">☰</div>
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {menu.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="flex items-center gap-3 p-3 text-gray-600 hover:bg-primary/10 hover:text-primary rounded-lg transition group"
            >
              <item.icon size={20} className="flex-shrink-0" />
              {isSidebarOpen && <span className="font-medium">{item.name}</span>}
            </a>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={() => { logout(); router.push('/login'); }}
            className="flex items-center gap-3 p-3 w-full text-red-500 hover:bg-red-50 rounded-lg transition"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <h2 className="text-lg font-bold text-gray-800">
            {user.role} Portal
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">{user.name}</span>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
              {user.name.charAt(0)}
            </div>
          </div>
        </header>
        <div className="p-8 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
