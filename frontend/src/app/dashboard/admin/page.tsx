"use client";

import React, { useState, useEffect } from 'react';
import api from '@/services/api';
import { LayoutDashboard, Plus, CheckCircle, XCircle, UserPlus, Search } from 'lucide-react';

export default function AdminDashboard() {
  const [programs, setPrograms] = useState<any[]>([]);
  const [pendingRegistrations, setPendingRegistrations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const progRes = await api.get('/programs');
        const regRes = await api.get('/registrations/pending');
        setPrograms(progRes.data);
        setPendingRegistrations(regRes.data);
      } catch (err) {
        console.error('Admin fetch error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleVerify = async (regId: number, status: 'verified' | 'rejected') => {
    try {
      await api.patch(`/registration/verify/${regId}`, { status });
      setPendingRegistrations(prev => prev.filter(r => r.id !== regId));
      alert(`Registration ${status} successfully`);
    } catch (err: any) {
      alert('Error updating status');
    }
  };

  if (isLoading) return <div className="text-center py-12">Loading admin portal...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-heading font-bold text-gray-800">Operational Overview</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 font-bold hover:bg-primary-dark transition">
          <Plus size={20} /> Create Program
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Program Management */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <BookOpen size={20} /> Active Programs
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase font-bold">
                <tr>
                  <th className="px-6 py-3">Program Title</th>
                  <th className="px-6 py-3">Quota</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {programs.map(prog => (
                  <tr key={prog.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium">{prog.title}</td>
                    <td className="px-6 py-4">{prog.quota}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${prog.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                        {prog.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-primary text-sm font-bold hover:underline">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pending Verifications */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <UserPlus size={20} /> Verification Queue
            </h3>
          </div>
          <div className="divide-y divide-gray-100">
            {pendingRegistrations.length > 0 ? pendingRegistrations.map(reg => (
              <div key={reg.id} className="p-4 hover:bg-gray-50 transition">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-medium text-gray-900">{reg.participant_name}</p>
                    <p className="text-xs text-gray-500">{reg.program_title}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleVerify(reg.id, 'verified')}
                    className="flex-1 bg-green-500 text-white py-1.5 rounded-lg text-xs font-bold hover:bg-green-600 transition flex items-center justify-center gap-1"
                  >
                    <CheckCircle size={14} /> Verify
                  </button>
                  <button 
                    onClick={() => handleVerify(reg.id, 'rejected')}
                    className="flex-1 bg-red-500 text-white py-1.5 rounded-lg text-xs font-bold hover:bg-red-600 transition flex items-center justify-center gap-1"
                  >
                    <XCircle size={14} /> Reject
                  </button>
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-gray-500">No pending verifications.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function BookOpen({ size }: { size: number }) { return <div style={{width: size, height: size, background: 'currentColor'}} />; }
