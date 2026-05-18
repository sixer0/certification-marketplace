"use client";
import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/layout/Container';
import { Navbar } from '@/components/ui/layout/Navbar';
import { Footer } from '@/components/ui/layout/Footer';
import { Button } from '@/components/ui/form/Button';
import { Card } from '@/components/ui/display/Card';
import { Badge } from '@/components/ui/display/Badge';
import { Toast } from '@/components/ui/feedback/Toast';

// Featured programs data - subset of programs from programs/page.tsx
const FEATURED_PROGRAMS = [
  {
    id: 1,
    title: 'Professional Project Management',
    description: 'Master the art of project management with industry-leading methodologies and best practices. Learn to lead teams and deliver successful outcomes.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    badge: 'Business',
    rating: 4.8,
    reviews: 245,
    price: '$299',
    duration: '8 weeks',
  },
  {
    id: 2,
    title: 'Full Stack Web Development',
    description: 'Complete guide to building modern web applications. From frontend React to backend Node.js, databases, and deployment.',
    image: 'https://images.unsplash.com/photo-1461749280545-f640d753cae6?w=600&h=400&fit=crop',
    badge: 'Development',
    rating: 4.9,
    reviews: 512,
    price: '$499',
    duration: '12 weeks',
  },
  {
    id: 3,
    title: 'Data Science & Machine Learning',
    description: 'Unlock insights from data using Python, TensorFlow, and advanced statistical methods. Perfect for aspiring data scientists.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    badge: 'Data Science',
    rating: 4.7,
    reviews: 389,
    price: '$399',
    duration: '10 weeks',
  },
];

/**
 * Landing page for Certification Marketplace.
 * Features a professional hero section and featured program catalog.
 */
export default function HomePage() {
  const handleEnroll = (programTitle: string) => {
    Toast.success('Enrollment Started', `You've enrolled in "${programTitle}". Check your email for next steps.`);
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary-hover text-white">
        <Container className="py-24 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 tracking-tight">
              Elevate Your Career with Professional Certifications
            </h1>
            <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-2xl mx-auto">
              Industry-recognized certifications designed to prove your competency and advance your career.
              Learn from experts and earn credentials that matter.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/programs">
                <Button variant="primary" className="px-8 py-3 text-base font-semibold shadow-lg hover:shadow-xl transition-shadow">
                  Explore Programs
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="ghost" className="px-8 py-3 text-base font-semibold border-2 border-white text-white hover:bg-white hover:text-primary transition-colors">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Programs Section */}
      <section className="bg-surface-subtle py-16 md:py-24">
        <Container>
          <div className="text-center mb-12">
            <Badge variant="info" className="mb-4">
              Featured Programs
            </Badge>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Professional Certification Programs
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Choose from our most popular certifications, trusted by professionals worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_PROGRAMS.map((program) => (
              <Card
                key={program.id}
                variant="course"
                title={program.title}
                description={program.description}
                image={program.image}
                badge={program.badge}
                rating={program.rating}
                reviews={program.reviews}
                price={program.price}
                duration={program.duration}
                onEnroll={() => handleEnroll(program.title)}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/programs">
              <Button variant="secondary" className="px-8 py-3">
                View All Programs
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Trust & Credibility Section */}
      <section className="bg-surface-elevated py-16">
        <Container>
          <div className="text-center">
            <h2 className="text-2xl font-heading font-bold text-slate-900 mb-8">
              Trusted by Leading Organizations
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
              <div className="text-slate-400 font-bold text-xl">Microsoft</div>
              <div className="text-slate-400 font-bold text-xl">Google</div>
              <div className="text-slate-400 font-bold text-xl">Amazon</div>
              <div className="text-slate-400 font-bold text-xl">IBM</div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </>
  );
}