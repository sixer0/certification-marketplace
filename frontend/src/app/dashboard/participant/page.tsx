"use client";

import React, { useState, useEffect } from 'react';
import api from '@/services/api';
import { Award, CheckCircle, Clock, CreditCard, FileText } from 'lucide-react';

export default function ParticipantDashboard() {
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [certificates, setCertificates] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // In real app, these would be the authenticated user's specific requests
        const regRes = await api.get('/registrations/my');
        const certRes = await api.get('/certificates/my');
        setRegistrations(regRes.data);
        setCertificates(certRes.data);
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const getStatusBadge = (status: string) => {
    const styles: any = {
      'approved': 'bg-green-100 text-green-700',
      'payment_pending': 'bg-amber-100 text-amber-700',
      'verified': 'bg-blue-100 text-blue-700',
      'draft': 'bg-gray-100 text-gray-700',
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-bold ${styles[status] || 'bg-gray-100 text-gray-700'}`}>{status}</span>;
  };

  if (isLoading) return <div className="text-center py-12">Loading your progress...</div>;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><BookOpen size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Active Programs</p>
            <p className="text-2xl font-bold">{registrations.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-xl"><Award size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Certificates Earned</p>
            <p className="text-2xl font-bold">{certificates.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-100 text-amber-600 rounded-xl"><Clock size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Pending Action</p>
            <p className="text-2xl font-bold">{registrations.filter(r => r.status === 'payment_pending').length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Registration Tracking */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <FileText size={20} /> My Registrations
            </h3>
          </div>
          <div className="divide-y divide-gray-100">
            {registrations.length > 0 ? registrations.map((reg) => (
              <div key={reg.id} className="p-4 flex justify-between items-center hover:bg-gray-50 transition">
                <div>
                  <p className="font-medium text-gray-900">{reg.program_title}</p>
                  <p className="text-xs text-gray-500">Reg ID: #{reg.id}</p>
                </div>
                <div className="flex items-center gap-3">
                  {getStatusBadge(reg.status)}
                  {reg.status === 'payment_pending' && (
                    <button className="text-xs bg-primary text-white px-3 py-1 rounded-lg font-bold hover:bg-primary-dark transition">
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-gray-500">No registrations found.</div>
            )}
          </div>
        </div>

        {/* Certificates */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Award size={20} /> My Certificates
            </h3>
          </div>
          <div className="divide-y divide-gray-100">
            {certificates.length > 0 ? certificates.map((cert) => (
              <div key={cert.id} className="p-4 flex justify-between items-center hover:bg-gray-50 transition">
                <div>
                  <p className="font-medium text-gray-900">{cert.program_name}</p>
                  <p className="text-xs text-gray-500">Issued: {new Date(cert.issue_date).toLocaleDateString()}</p>
                </div>
                <button className="text-xs border border-primary text-primary px-3 py-1 rounded-lg font-bold hover:bg-primary/10 transition">
                  Download PDF
                </button>
              </div>
            )) : (
              <div className="p-8 text-center text-gray-500">No certificates earned yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Mock components since Lucide might not be available in all contexts during write
function BookOpen({ size }: { size: number }) { return <div style={{width: size, height: size, background: 'currentColor'}} />; }
