"use client";

import React, { useState, useEffect } from 'react';
import api from '@/services/api';
import { ClipboardCheck, Award, Calendar, User } from 'lucide-react';

export default function AssessorDashboard() {
  const [assessments, setAssessments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/assessments/my');
        setAssessments(res.data);
      } catch (err) {
        console.error('Assessor fetch error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDecision = async (assessmentId: number, decision: 'competent' | 'not_yet_competent') => {
    try {
      await api.post('/assess/decision', {
        assessment_id: assessmentId,
        final_decision: decision,
        reviewer_id: 1 // Mock assessor id
      });
      setAssessments(prev => prev.map(a => a.id === assessmentId ? { ...a, status: 'completed' } : a));
      alert(`Decision ${decision} recorded.`);
    } catch (err: any) {
      alert('Error submitting decision');
    }
  };

  if (isLoading) return <div className="text-center py-12">Loading assessment queue...</div>;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Calendar size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Upcoming Assessments</p>
            <p className="text-2xl font-bold">{assessments.filter(a => a.status === 'scheduled').length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-xl"><Award size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Certificates Issued</p>
            <p className="text-2xl font-bold">{assessments.filter(a => a.status === 'completed').length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <ClipboardCheck size={20} /> Assessment Queue
          </h3>
        </div>
        <div className="divide-y divide-gray-100">
          {assessments.length > 0 ? assessments.map(assess => (
            <div key={assess.id} className="p-4 hover:bg-gray-50 transition flex justify-between items-center">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium text-gray-900">{assess.participant_name}</p>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600 uppercase">
                    {assess.program_title}
                  </span>
                </div>
                <p className="text-xs text-gray-500">Scheduled: {assess.scheduled_date}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleDecision(assess.id, 'competent')}
                  className="bg-green-500 text-white px-3 py-1 rounded-lg text-xs font-bold hover:bg-green-600 transition"
                >
                  Competent
                </button>
                <button 
                  onClick={() => handleDecision(assess.id, 'not_yet_competent')}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg text-xs font-bold hover:bg-red-600 transition"
                >
                  NYC
                </button>
              </div>
            </div>
          )) : (
            <div className="p-8 text-center text-gray-500">No assessments in queue.</div>
          )}
        </div>
      </div>
    </div>
  );
}
