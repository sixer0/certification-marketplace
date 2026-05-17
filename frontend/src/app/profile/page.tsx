"use client";

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please login to view your profile.</p>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-primary h-32"></div>
        <div className="px-8 pb-8">
          <div className="relative -mt-12 mb-6">
            <div className="w-24 h-24 bg-white rounded-full border-4 border-white shadow-md flex items-center justify-center text-3xl font-bold text-primary uppercase">
              {user.name.charAt(0)}
            </div>
          </div>

          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-heading font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-500">{user.email}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase">
                {user.role}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
            >
              Logout
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Account Details</h3>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">Full Name</span>
                <span className="font-medium">{user.name}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">Email Address</span>
                <span className="font-medium">{user.email}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">System Role</span>
                <span className="font-medium">{user.role}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Activity</h3>
              <p className="text-sm text-gray-500 italic">Your certification progress and activity will appear here.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
