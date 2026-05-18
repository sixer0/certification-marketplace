import { Container } from '@/components/ui/layout/Container';

export default function HelpPage() {
  return (
    <Container className="py-12">
      <div className="text-center">
        <h1 className="text-4xl font-heading font-bold text-gray-900 mb-6">
          Help & Support
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          We're here to help you succeed. Please visit our support center or 
          contact us directly for assistance.
        </p>
        <p className="text-gray-500">
          This page is under construction. Please check back soon.
        </p>
      </div>
    </Container>
  );
}