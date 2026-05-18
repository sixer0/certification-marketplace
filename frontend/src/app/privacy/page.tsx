import { Container } from '@/components/ui/layout/Container';

export default function PrivacyPage() {
  return (
    <Container className="py-12">
      <div className="text-center">
        <h1 className="text-4xl font-heading font-bold text-gray-900 mb-6">
          Privacy Policy
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Our privacy policy outlines how we collect, use, and protect your personal information.
        </p>
        <p className="text-gray-500">
          This page is under construction. Please check back soon for the full policy.
        </p>
      </div>
    </Container>
  );
}