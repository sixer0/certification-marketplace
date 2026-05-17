"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import api from '@/services/api';
import { CheckCircle, XCircle, Search, ShieldCheck } from 'lucide-react';

export default function VerifyCertificatePage() {
  const { certNumber } = useParams();
  const [status, setStatus] = useState<'loading' | 'valid' | 'invalid'>('loading');
  const [details, setDetails] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const verify = async (number: string) => {
    setStatus('loading');
    try {
      const response = await api.get(`/certificates/verify/${number}`);
      setDetails(response.data);
      setStatus('valid');
    } catch (err) {
      setDetails(null);
      setStatus('invalid');
    }
  };

  useEffect(() => {
    if (certNumber) {
      verify(certNumber as string);
    }
  }, [certNumber]);

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery) {
      verify(searchQuery);
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full text-center">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-primary text-white rounded-full shadow-lg">
            <ShieldCheck size={48} />
          </div>
        </div>
        
        <h1 className="text-4xl font-heading font-bold text-gray-900 mb-4">Certificate Verification</h1>
        <p className="text-gray-600 mb-12">Verify the authenticity of certifications issued by the Certification Marketplace Platform.</p>

        {/* Search Bar */}
        <form onSubmit={handleManualSearch} className="flex gap-2 mb-12 max-w-md mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter Certificate Number (e.g. CERT-XXXX)"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary outline-none transition"
            />
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-dark transition">
            Verify
          </button>
        </form>

        {/* Result Section */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 transition-all duration-500">
          {status === 'loading' && (
            <div className="flex flex-col items-center py-12">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-500 font-medium">Checking registry...</p>
            </div>
          )}

          {status === 'valid' && details && (
            <div className="text-center animate-in fade-in zoom-in duration-300">
              <div className="flex justify-center mb-6">
                <div className="p-3 bg-green-100 text-green-600 rounded-full">
                  <CheckCircle size={48} />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Authentic Certificate</h2>
              <p className="text-gray-500 mb-8">This certificate is valid and officially issued.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-md mx-auto">
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">Participant</p>
                  <p className="font-medium text-gray-900">{details.user_name || 'Certified User'}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">Program</p>
                  <p className="font-medium text-gray-900">{details.program_name || 'Certification Program'}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">Issue Date</p>
                  <p className="font-medium text-gray-900">{new Date(details.issue_date).toLocaleDateString()}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">Certificate ID</p>
                  <p className="font-medium text-gray-900">{details.certificate_number}</p>
                </div>
              </div>
            </div>
          )}

          {status === 'invalid' && (
            <div className="text-center py-12 animate-in fade-in zoom-in duration-300">
              <div className="flex justify-center mb-6">
                <div className="p-3 bg-red-100 text-red-600 rounded-full">
                  <XCircle size={48} />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Invalid Certificate</h2>
              <p className="text-gray-500">We could not find any record matching this certificate number in our registry.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
