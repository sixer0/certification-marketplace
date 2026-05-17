"use client";

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Clock, 
  Award, 
  MoreVertical, 
  Trash2, 
  Edit, 
  Eye, 
  Plus, 
  Search 
} from 'lucide-react';
import { Container } from '@/components/ui/layout/Container';
import { Card } from '@/components/ui/display/Card';
import { Badge } from '@/components/ui/display/Badge';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui/display/Table';
import { Button } from '@/components/ui/form/Button';
import { Toast } from '@/components/ui/feedback/Toast';
import { Modal } from '@/components/ui/feedback/Modal';
import api from '@/services/api';

// Mock Data for Demonstration
const MOCK_USERS = [
  { id: 1, name: 'Alexander Wright', email: 'a.wright@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Sarah Jenkins', email: 's.jenkins@example.com', role: 'Moderator', status: 'Active' },
  { id: 3, name: 'Michael Chen', email: 'm.chen@example.com', role: 'User', status: 'Pending' },
  { id: 4, name: 'Emily Davis', email: 'e.davis@example.com', role: 'User', status: 'Active' },
  { id: 5, name: 'Robert Wilson', email: 'r.wilson@example.com', role: 'User', status: 'Inactive' },
  { id: 6, name: 'Jessica Taylor', email: 'j.taylor@example.com', role: 'Moderator', status: 'Active' },
];

const KPI_DATA = [
  { 
    label: 'Total Users', 
    value: '1,284', 
    trend: { value: '+12.5%', isPositive: true }, 
    icon: <Users className="w-5 h-5 text-primary" /> 
  },
  { 
    label: 'Pending Approvals', 
    value: '42', 
    trend: { value: '-3.2%', isPositive: false }, 
    icon: <Clock className="w-5 h-5 text-amber-500" /> 
  },
  { 
    label: 'Active Certifications', 
    value: '892', 
    trend: { value: '+18.7%', isPositive: true }, 
    icon: <Award className="w-5 h-5 text-emerald-500" /> 
  },
];

export default function AdminDashboard() {
  const [users, setUsers] = useState(MOCK_USERS);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddUser = () => {
    Toast.info('Add User', 'Redirecting to user creation form...');
  };

  const handleEditUser = (userId: number) => {
    Toast.info('Edit User', `Opening editor for user ID: ${userId}`);
  };

  const handleViewDetails = (userId: number) => {
    Toast.info('User Details', `Fetching details for user ID: ${userId}`);
  };

  const handleDeleteUser = async (userId: number, userName: string) => {
    const confirmed = await Modal.confirm({
      title: 'Delete User',
      text: `Are you sure you want to delete ${userName}? This action cannot be undone.`,
      confirmText: 'Delete User',
      cancelText: 'Cancel',
    });

    if (confirmed) {
      try {
        // In a real app: await api.delete(`/users/${userId}`);
        setUsers(prev => prev.filter(u => u.id !== userId));
        Toast.success('User Deleted', `${userName} has been successfully removed from the system.`);
      } catch (err) {
        Toast.error('Error', 'Failed to delete user. Please try again.');
      }
    }
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'Admin': return 'info';
      case 'Moderator': return 'warning';
      default: return 'neutral';
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Pending': return 'warning';
      case 'Inactive': return 'error';
      default: return 'neutral';
    }
  };

  return (
    <Container className="py-8 space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage your users, certifications, and system health.</p>
        </div>
        <Button onClick={handleAddUser} className="shadow-sm">
          <Plus className="w-4 h-4 mr-2" /> Add New User
        </Button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {KPI_DATA.map((kpi, idx) => (
          <Card 
            key={idx} 
            variant="kpi" 
            label={kpi.label} 
            value={kpi.value} 
            trend={kpi.trend}
            className="group"
          >
            {/* Note: The Card component implementation we read doesn't explicitly handle 
                an icon prop in KpiCardProps, but we can wrap it or the component could be 
                updated. Since I can't update Card.tsx without a separate step, I'll stick 
                to the existing API. */}
          </Card>
        ))}
      </div>

      {/* Main Content: User Management */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-900">User Management</h2>
          
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search users..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map(user => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium text-slate-900">
                    {user.name}
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge variant={getRoleBadgeVariant(user.role)}>
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(user.status)}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        onClick={() => handleViewDetails(user.id)}
                        className="p-2 h-9 w-9"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        onClick={() => handleEditUser(user.id)}
                        className="p-2 h-9 w-9"
                        title="Edit User"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        onClick={() => handleDeleteUser(user.id, user.name)}
                        className="p-2 h-9 w-9 text-status-error hover:text-status-error hover:bg-status-error/10"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-12 text-slate-500">
                  No users found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </Container>
  );
}
