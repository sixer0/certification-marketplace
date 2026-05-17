"use client";

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/display/Card';
import { Avatar } from '@/components/ui/display/Avatar';
import { Badge } from '@/components/ui/display/Badge';
import { Input } from '@/components/ui/form/Input';
import { Label } from '@/components/ui/form/Label';
import { Select } from '@/components/ui/form/Select';
import { Button } from '@/components/ui/form/Button';
import { Toast } from '@/components/ui/feedback/Toast';
import { Modal } from '@/components/ui/feedback/Modal';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  // Form state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [role] = useState(user?.role || 'user');
  const [preferences, setPreferences] = useState('email');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-subtle">
        <p className="text-gray-600">Please login to view your profile.</p>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleSaveChanges = () => {
    // Simulate save action
    Toast.success('Profile Updated Successfully', 'Your profile information has been saved.');
  };

  const handleCancel = () => {
    // Reset form to original values
    setName(user.name);
    setEmail(user.email);
    setPreferences('email');
  };

  const handleChangePassword = async () => {
    const confirmed = await Modal.confirm({
      title: 'Change Password',
      text: 'Are you sure you want to change your password? You will be redirected to the password reset page.',
      confirmText: 'Continue',
      cancelText: 'Cancel',
    });

    if (confirmed) {
      // In a real app, this would redirect to password reset flow
      Toast.info('Password Change', 'Password reset functionality coming soon.');
    }
  };

  return (
    <div className="min-h-screen bg-surface-subtle flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-2xl">
        <Card variant="generic" className="bg-white rounded-2xl shadow-sm border border-surface-subtle overflow-hidden p-0">
          {/* Header with Avatar and Verification Badge */}
          <div className="bg-primary h-32 relative">
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
              <div className="relative">
                <Avatar
                  fallback={user.name}
                  size="xl"
                  className="border-4 border-white shadow-md"
                />
                <Badge variant="success" className="absolute -bottom-1 -right-1">
                  Verified Member
                </Badge>
              </div>
            </div>
          </div>

          <div className="px-8 pb-8 pt-16">
            {/* User Name and Email */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-500 mt-1">{user.email}</p>
            </div>

            {/* Profile Form */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select
                    id="role"
                    value={role}
                    disabled
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    <option value="instructor">Instructor</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferences">Preferences</Label>
                  <Select
                    id="preferences"
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                  >
                    <option value="email">Email Notifications</option>
                    <option value="sms">SMS Notifications</option>
                    <option value="none">No Notifications</option>
                  </Select>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-surface-subtle">
              <Button variant="primary" onClick={handleSaveChanges} className="flex-1 sm:flex-none">
                Save Changes
              </Button>
              <Button variant="ghost" onClick={handleCancel} className="flex-1 sm:flex-none">
                Cancel
              </Button>
              <Button variant="ghost" onClick={handleChangePassword} className="flex-1 sm:flex-none">
                Change Password
              </Button>
              <Button variant="ghost" onClick={handleLogout} className="flex-1 sm:flex-none text-status-error hover:text-status-error">
                Logout
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}