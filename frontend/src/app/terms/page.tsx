import { Container } from '@/components/ui/layout/Container';

export default function TermsPage() {
  return (
    <Container className="py-12">
      <div className="text-center">
        <h1 className="text-4xl font-heading font-bold text-gray-900 mb-6">
          Terms of Service
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Our terms of service outline the rules and guidelines for using our platform and services.
        </p>
        <p className="text-gray-500">
          This page is under construction. Please check back soon for the full terms.
        </p>
      </div>
    </Container>
  );
}