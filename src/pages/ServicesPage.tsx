import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, Tag } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { PageMeta } from '../components/PageMeta';
import { SERVICES, type ServiceItem } from '../data/services';

type CategoryFilter = 'all' | ServiceItem['category'];

const FILTER_TABS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All Services' },
  { id: 'yoga', label: 'Yoga Guidance' },
  { id: 'breath-mind', label: 'Pranayama & Meditation' },
  { id: 'acupressure', label: 'Acupressure' },
  { id: 'consultation', label: 'Consultations' },
];

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  const filtered =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <>
      <PageMeta
        title="Our Services"
        description="Directory of yoga sessions, individual guidance, pranayama, meditation, acupressure sessions, and wellness consultations at Amrutha Bindu Yoga Centre."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs items={[{ label: 'Our Services' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
            Service Directory
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#234B3A] sm:text-5xl">
            Holistic Wellness Services in Mysore
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#234B3A]/85">
            Explore our core yoga, breathwork, meditation, and acupressure offerings. Filter by
            category below and send an appointment enquiry for any session.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {FILTER_TABS.map((tab) => {
            const selected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(tab.id)}
                className={`rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                  selected
                    ? 'bg-[#234B3A] text-[#F8F5ED]'
                    : 'border border-[#234B3A]/20 bg-[#F8F5ED] text-[#234B3A] hover:bg-[#E9E0D0]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-[#234B3A]/12 bg-[#F8F5ED] p-6"
            >
              <div>
                <span className="inline-block rounded-full bg-[#E9E0D0] px-3 py-1 text-xs font-medium text-[#856B52]">
                  {service.categoryLabel}
                </span>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-[#234B3A]">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-[#C47D60]">{service.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#234B3A]/85">{service.details}</p>

                <dl className="mt-5 space-y-2 border-t border-[#234B3A]/10 pt-4 text-xs text-[#856B52]">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="font-medium">Format</dt>
                    <dd className="text-[#234B3A]">{service.format}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="inline-flex items-center gap-1 font-medium">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Duration
                    </dt>
                    <dd>{service.duration}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="inline-flex items-center gap-1 font-medium">
                      <Tag className="h-3.5 w-3.5" aria-hidden="true" /> Fee
                    </dt>
                    <dd>{service.pricing}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6">
                <Link
                  to={`/book-appointment?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#234B3A] px-4 py-3 text-sm font-medium text-[#F8F5ED] transition-colors hover:bg-[#1A382B]"
                >
                  <CalendarCheck className="h-4 w-4 text-[#A7B99C]" aria-hidden="true" />
                  {service.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <DisclaimerBanner />
        </div>
      </div>
    </>
  );
}
