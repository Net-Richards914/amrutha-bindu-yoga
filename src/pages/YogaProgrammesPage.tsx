import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, Users } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { PageMeta } from '../components/PageMeta';
import { YOGA_PROGRAMMES } from '../data/programmes';

export function YogaProgrammesPage() {
  return (
    <>
      <PageMeta
        title="Yoga Programmes"
        description="Explore Beginner Yoga, Traditional Hatha Yoga, Pranayama, Meditation, Flexibility & Mobility, Gentle Yoga, and Guided Relaxation in Mysore."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs items={[{ label: 'Yoga Programmes' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
            Yoga Programmes
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#234B3A] sm:text-5xl">
            Mindful Yoga Practices Rooted in Comfort &amp; Breath
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#234B3A]/85">
            Our yoga programmes are structured for clarity, safety, and steady progression — whether
            you are beginning for the first time, building a consistent breathwork routine, or
            seeking gentle, supervised movement.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {YOGA_PROGRAMMES.map((prog, index) => (
            <article
              key={prog.id}
              id={prog.id}
              className="grid overflow-hidden rounded-xl border border-[#234B3A]/15 bg-[#F8F5ED] lg:grid-cols-12"
            >
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={prog.image}
                  alt={prog.imageAlt}
                  loading="lazy"
                  className="h-64 w-full object-cover lg:h-full"
                />
              </div>

              <div className={`p-6 sm:p-8 lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C47D60]">
                  {prog.subtitle}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#234B3A]">
                  {prog.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#234B3A]/85 sm:text-base">
                  {prog.description}
                </p>

                <div className="mt-5 rounded-lg bg-[#E9E0D0]/55 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#856B52]">
                    Who It Is Suitable For
                  </p>
                  <p className="mt-1 text-sm text-[#234B3A]/90">{prog.suitableFor}</p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#856B52]">
                    What Participants Can Expect
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#234B3A]/85">
                    {prog.whatToExpect.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C47D60]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-[#234B3A]/10 pt-5 text-xs text-[#856B52]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-[#234B3A]" aria-hidden="true" />
                    {prog.format}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#234B3A]" aria-hidden="true" />
                    {prog.duration}
                  </span>
                </div>

                <div className="mt-6">
                  <Link
                    to={`/book-appointment?service=${encodeURIComponent(prog.title)}`}
                    className="inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-5 py-2.5 text-sm font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
                  >
                    <CalendarCheck className="h-4 w-4 text-[#A7B99C]" aria-hidden="true" />
                    Enquire About {prog.title}
                  </Link>
                </div>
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
