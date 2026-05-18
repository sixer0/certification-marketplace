import { Container } from '@/components/ui/layout/Container';
import { Button } from '@/components/ui/form/Button';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <Container className="py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-heading font-bold text-gray-900 mb-4">
          About Certification Marketplace
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We are dedicated to providing industry-recognized certification programs 
          that help professionals validate their skills and advance their careers.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
          Our Mission
        </h2>
        <p className="text-lg text-gray-600 mb-6 max-w-xl">
          Our mission is to empower individuals with the knowledge and credentials 
          needed to succeed in today's competitive job market. We partner with 
          industry leaders to create certification programs that are both rigorous 
          and relevant.
        </p>
        <p className="text-gray-600 max-w-xl">
          Every certification we offer is designed with real-world applicability 
          in mind, ensuring that what you learn can be immediately applied to 
          your professional practice.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
          Why Choose Us
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-surface-elevated p-6 rounded-lg text-center">
            <div className="w-12 h-12 mb-4 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a11.955 11.955 0 01-4.757 2.932A11.991 11.991 0 0112 21c-3.533 0-6.803-1.042-9.65-2.882A11.955 11.955 0 013 15.068a11.95 11.95 0 011.593-3.069M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">Industry-Recognized</h3>
            <p className="text-gray-600">Our certifications are recognized by top employers worldwide.</p>
          </div>
          <div className="bg-surface-elevated p-6 rounded-lg text-center">
            <div className="w-12 h-12 mb-4 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">Expert Instructors</h3>
            <p className="text-gray-600">Learn from industry professionals with years of experience.</p>
          </div>
          <div className="bg-surface-elevated p-6 rounded-lg text-center">
            <div className="w-12 h-12 mb-4 flex items-center justify-center bg-primary/10 text-primary rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">Flexible Learning</h3>
            <p className="text-gray-600">Study at your own pace with our online platform.</p>
          </div>
        </div>
      </section>

      <div className="text-center mt-8">
        <Link href="/programs">
          <Button variant="primary">Explore Our Programs</Button>
        </Link>
      </div>
    </Container>
  );
}