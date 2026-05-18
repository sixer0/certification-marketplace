import { Container } from '@/components/ui/layout/Container';
import { EmptyState } from '@/components/ui/feedback/EmptyState';
import { Button } from '@/components/ui/form/Button';
import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <>
      <Container className="min-h-[80vh] py-12">
        <EmptyState
          title="Page Not Found"
          description="Sorry, the page you're looking for doesn't exist or has been moved."
          actionLabel="Go Home"
          onAction={() => {
            window.location.href = '/';
          }}
        >
          {/* Custom icon for 404 */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-12 h-12 text-primary"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 9c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </EmptyState>
        <div className="mt-6 text-center">
          <Link href="/" className="text-primary hover:underline">
            Return to homepage
          </Link>
        </div>
      </Container>
    </>
  );
}