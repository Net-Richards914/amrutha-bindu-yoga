import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page Not Found" description="The requested page could not be found." />
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">404</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-[#234B3A] sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[#234B3A]/80">
          The page you are looking for may have moved or does not exist. Let us guide you back to
          the main sanctuary.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-6 py-3 text-sm font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Home
        </Link>
      </div>
    </>
  );
}
