"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';

export default function ProgramDetailPage() {
  const { id } = useParams();
  const { user, login } = useAuth();
  const [program, setProgram] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProgram = async () => {
      try {
        const response = await api.get(`/programs/${id}`);
        setProgram(response.data);
      } catch (err: any) {
        setError('Program not found');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProgram();
  }, [id]);

  const handleEnroll = async () => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    try {
      const response = await api.post('/register', {
        user_id: user.id,
        program_id: id
      });
      alert('Successfully registered for the program!');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Registration failed');
    }
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  if (!program) return null;

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header Image/Cover */}
      <div className="h-64 bg-gray-300 w-full relative">
        <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-24 relative z-10 pb-20">
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="flex-1">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase mb-4 inline-block">
                Certification Program
              </span>
              <h1 className="text-4xl font-heading font-bold text-gray-900 mb-4">{program.title}</h1>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {program.description || 'No description available for this program.'}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-1">Duration</p>
                  <p className="font-medium">{program.duration_days} Days</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-1">Quota</p>
                  <p className="font-medium">{program.quota} Seats</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-1">Status</p>
                  <p className="font-medium capitalize">{program.status}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-1">Scheme</p>
                  <p className="font-medium">Professional</p>
                </div>
              </div>
            </div>

            <div className="w-full md:w-80 bg-gray-50 p-6 rounded-2xl border border-gray-200 h-fit sticky top-8">
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 mb-1">Program Fee</p>
                <p className="text-3xl font-bold text-gray-900">Rp 2.500.000</p>
              </div>
              <button
                onClick={handleEnroll}
                className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition shadow-md"
              >
                Enroll Now
              </button>
              <p className="text-center text-xs text-gray-400 mt-4">
                Secure payment via Midtrans / Xendit
              </p>
            </div>
          </div>

          <div className="mt-12 border-t pt-12">
            <h2 className="text-2xl font-heading font-bold mb-6">Program Syllabus</h2>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex items-start gap-4 p-4 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {item}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Module {item}: Core Concepts and Implementation</h4>
                    <p className="text-sm text-gray-500">Detailed explanation of the foundational principles and practical applications of this module.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
