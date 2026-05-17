"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle, ShieldCheck, Search } from 'lucide-react';
import api from '@/services/api';
import { Input } from '@/components/ui/form/Input';
import { Button } from '@/components/ui/form/Button';
import { Card } from '@/components/ui/display/Card';
import { Badge } from '@/components/ui/display/Badge';
import { EmptyState } from '@/components/ui/feedback/EmptyState';
import { Skeleton } from '@/components/ui/feedback/Skeleton';
import { Toast } from '@/components/ui/feedback/Toast';
import { Container } from '@/components/ui/layout/Container';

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
    if (searchQuery.trim()) {
      verify(searchQuery.trim());
    }
  };

  return (
    <main className="min-h-screen bg-surface">
      <Container>
        <div className="flex flex-col items-center py-16 px-4 text-center">

          {/* Header */}
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary text-white mb-6 shadow-lg">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">
            Certificate Verification
          </h1>
          <p className="text-gray-600 text-lg mb-12 max-w-lg">
            Verify the authenticity of certifications issued by the official Certification Marketplace platform.
          </p>

          {/* Search Section */}
          <form onSubmit={handleManualSearch} className="w-full max-w-2xl mb-14">
            <div className="relative flex items-center gap-3">
              <div className="relative flex-1">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                  size={20}
                />
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter Certificate Number (e.g. CERT-XXXX)"
                  className="pl-10 h-12 w-full"
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                disabled={!searchQuery.trim()}
                className="h-12 px-8 text-sm font-semibold whitespace-nowrap"
              >
                Verify Now
              </Button>
            </div>
          </form>

          {/* Result Section */}
          <Card variant="generic" className="w-full max-w-2xl p-0">
            {status === 'valid' && details && (
              <div className="relative p-8 animate-in fade-in zoom-in duration-300">
                {/* Verified Badge */}
                <div className="absolute top-6 right-6">
                  <Badge variant="success">Verified Authentic</Badge>
                </div>

                <div className="flex items-center justify-center mb-8">
                  <div className="p-4 bg-green-100 rounded-full">
                    <CheckCircle size={40} className="text-status-success" />
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                  authentic Certificate
                </h2>
                <p className="text-gray-500 mb-8 text-center">
                  This certificate is valid and officially issued, registered in the platform verification database.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
                  <div className="p-4 bg-surface-subtle rounded-xl border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase font-bold mb-1">
                      Participant
                    </p>
                    <p className="font-medium text-gray-900">
                      {details.user_name || 'Certified User'}
                    </p>
                  </div>

                  <div className="p-4 bg-surface-subtle rounded-xl border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase font-bold mb-1">
                      Program
                    </p>
                    <p className="font-medium text-gray-900">
                      {details.program_name || 'Certification Program'}
                    </p>
                  </div>

                  <div className="p-4 bg-surface-subtle rounded-xl border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase font-bold mb-1">
                      Issue Date
                    </p>
                    <p className="font-medium text-gray-900">
                      {new Date(details.issue_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="p-4 bg-surface-subtle rounded-xl border border-gray-100">
                    <p className="text-xs text-gray-400 uppercase font-bold mb-1">
                      Certificate ID
                    </p>
                    <p className="font-medium text-gray-900">
                      {details.certificate_number}
                    </p>
                  </div>
                </div>

                {details.verification_url && (
                  <div className="mt-6 text-center">
                    <p className="text-xs text-gray-400">
                      Verify online:{' '}
                      <a
                        href={details.verification_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {details.verification_url}
                      </a>
                    </p>
                  </div>
                )}
              </div>
            )}

            {status === 'invalid' && (
              <EmptyState
                icon={<CheckCircle className="w-10 h-10 text-status-error" />}
                title="Certificate Not Found"
                description="We could not find any record matching this certificate number in our registry. Please check the ID and try again."
              />
            )}

            {status === 'loading' && (
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-center gap-3">
                  <Skeleton type="circle" className="w-10 h-10" />
                  <Skeleton type="text" className="w-48 h-6" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} type="text" className="h-24 w-full rounded-xl" />
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      </Container>
    </main>
  );
}
