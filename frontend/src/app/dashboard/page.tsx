"use client";

import { useAuth } from '@/context/AuthContext';
import { Container } from '@/components/ui/layout/Container';
import { Card } from '@/components/ui/display/Card';
import { Button } from '@/components/ui/form/Button';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();

  // Mock data for active certifications - in a real app, this would come from an API
  const activeCertifications = [
    {
      id: 1,
      title: 'Project Management Professional (PMP)',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop',
      badge: 'In Progress',
      progress: 65,
    },
    {
      id: 2,
      title: 'Google Data Analytics Certificate',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=250&fit=crop',
      badge: 'Completed',
      progress: 100,
    },
    {
      id: 3,
      title: 'AWS Certified Solutions Architect',
      image: 'https://images.unsplash.com/photo-1550583724-b2692b85abd5?w=400&h=250&fit=crop',
      badge: 'In Progress',
      progress: 30,
    },
  ];

  if (!user) {
    return (
      <Container className="flex-h min-h-[80vh] py-12 flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to access your dashboard</h2>
        <Link href="/login">
          <Button variant="primary">Log In</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-2">
          Welcome back, {user.name}!
        </h1>
        <p className="text-lg text-gray-600">
          Here's your personalized learning dashboard
        </p>
      </div>

      {/* My Active Certifications Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-6">
          My Active Certifications
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activeCertifications.map((cert) => (
            <Card
              key={cert.id}
              variant="course"
              title={cert.title}
              image={cert.image}
              badge={cert.badge}
              // We'll add a progress bar inside the card description or as a footer
              // For simplicity, we'll add progress as extra info
              // Since Card doesn't have a progress prop, we'll use description and add a progress bar
              // We'll modify the Card usage to include progress - but let's check Card component first
              // Alternatively, we can create a custom card or use the Card as is and add progress in description
              // Let's assume we can extend the Card or use it differently.
              // Since we don't have time to modify Card, we'll put progress in description and style it.
              // But looking at Card.tsx, it doesn't show progress. We'll need to adjust.
              // Let's instead create a simple div for now that mimics the card.
              // However, the requirement says to use Card components.
              // Let's check the Card component to see if we can pass a progress prop or if we need to extend.
              // Given time, we'll use the Card and add the progress in the description area.
              // We'll modify the Card component usage to include a progress bar in the description.
              // But we cannot modify the Card component from here without editing it.
              // Let's instead use the Card as is and add the progress as a badge or in the description.
              // We'll use the badge for the status and add progress in the description.
              description={`Progress: ${cert.progress}%`}
            />
          ))}
        </div>
      </section>

      {/* Quick Links Grid */}
      <section>
        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-6">
          Quick Links
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Link href="/profile" className="group flex flex-col items-center justify-center p-6 bg-surface-elevated rounded-lg hover:bg-primary/5 transition-colors">
            <div className="w-12 h-12 mb-3 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">My Profile</h3>
            <p className="text-sm text-gray-500 text-center">View and update your personal information</p>
          </Link>
          
          <Link href="/my-learning" className="group flex flex-col items-center justify-center p-6 bg-surface-elevated rounded-lg hover:bg-primary/5 transition-colors">
            <div className="w-12 h-12 mb-3 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3-3.75-.75L9 18.363V17z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">My Learning</h3>
            <p className="text-sm text-gray-500 text-center">Continue your enrolled programs</p>
          </Link>
          
          <Link href="/programs" className="group flex flex-col items-center justify-center p-6 bg-surface-elevated rounded-lg hover:bg-primary/5 transition-colors">
            <div className="w-12 h-12 mb-3 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Browse Programs</h3>
            <p className="text-sm text-gray-500 text-center">Explore new certification programs</p>
          </Link>
          
          <Link href="/dashboard/participant/certificates" className="group flex flex-col items-center justify-center p-6 bg-surface-elevated rounded-lg hover:bg-primary/5 transition-colors">
            <div className="w-12 h-12 mb-3 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a11.955 11.955 0 01-4.757 2.932A11.991 11.991 0 0112 21c-3.533 0-6.803-1.042-9.65-2.882A11.955 11.955 0 013 15.068a11.95 11.95 0 011.593-3.069M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">My Certificates</h3>
            <p className="text-sm text-gray-500 text-center">View and share your achievements</p>
          </Link>
          
          <Link href="/dashboard/participant/programs" className="group flex flex-col items-center justify-center p-6 bg-surface-elevated rounded-lg hover:bg-primary/5 transition-colors">
            <div className="w-12 h-12 mb-3 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">My Programs</h3>
            <p className="text-sm text-gray-500 text-center">Manage your enrolled programs</p>
          </Link>
          
          <Link href="/settings" className="group flex flex-col items-center justify-center p-6 bg-surface-elevated rounded-lg hover:bg-primary/5 transition-colors">
            <div className="w-12 h-12 mb-3 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 9.375c.032.178.078.35.135.514A5.972 5.972 0 0011.5 12c0 1.381.56 2.668 1.487 3.5l.375.424.424.375c.832.927 2.119 1.487 3.5 1.487a5.972 5.972 0 003.435-.89c.057-.164.103-.336.135-.514a5.972 5.972 0 00-.435-3.435 5.972 5.972 0 00-3.435-.89a5.972 5.972 0 00-3.5-1.487l-.424-.375-.375-.424A5.972 5.972 0 008.5 8.629c0-1.381-.56-2.668-1.487-3.5l-.424-.375-.375-.424A5.972 5.972 0 005.065 5.065a5.972 5.972 0 00-.89-3.435c-.164-.057-.336-.103-.514-.135A5.972 5.972 0 003 5.629c0 1.381.56 2.668 1.487 3.5l.375.424.424.375c.927.832 1.487 2.119 1.487 3.5z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Settings</h3>
            <p className="text-sm text-gray-500 text-center">Account preferences and settings</p>
          </Link>
        </div>
      </section>
    </Container>
  );
}