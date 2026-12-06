import { Link } from 'react-router-dom';
import { CalendarCheck, Hand, Info } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { FAQAccordion } from '../components/FAQAccordion';
import { PageMeta } from '../components/PageMeta';
import { ACUPRESSURE_CATEGORIES, ACUPRESSURE_PROCESS } from '../data/acupressure';
import { FAQS } from '../data/faqs';

export function AcupressurePage() {
  const acupressureFaqs = FAQS.filter(
    (f) => f.category === 'acupressure' || f.category === 'general'
  );

  return (
    <>
      <PageMeta
        title="Acupressure Therapy"
        description="Traditional acupressure wellness sessions in Mysore — relaxation-focused, foot, hand, and pressure-point techniques supporting everyday calm."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs items={[{ label: 'Acupressure Therapy' }]} />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
              Traditional Wellness Care
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-[#234B3A] sm:text-5xl">
              Acupressure Therapy for Calm &amp; Restorative Balance
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#234B3A]/85">
              Acupressure is a gentle, non-invasive traditional practice in which steady finger,
              thumb, or smooth wooden-tool pressure is applied to specific points on the body. Used
              across Asian wellness traditions for centuries, it is valued for encouraging deep
              relaxation and easing everyday physical tension.
            </p>
            <div className="mt-6 rounded-lg border border-[#856B52]/30 bg-[#E9E0D0]/65 p-4 text-sm text-[#234B3A]/90">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#856B52]" aria-hidden="true" />
                <p>
                  <strong>Traditional Wellness vs. Medical Treatment:</strong> Acupressure at
                  Amrutha Bindu Yoga Centre is offered strictly as a complementary wellness practice
                  to support relaxation and general well-being. It does not diagnose, treat, or
                  cure medical conditions.
                </p>
              </div>
            </div>
            <div className="mt-7">
              <Link
                to="/book-appointment?service=Acupressure%20Therapy%20Sessions"
                className="inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-6 py-3.5 text-sm font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
              >
                <CalendarCheck className="h-4 w-4 text-[#A7B99C]" aria-hidden="true" />
                Book an Acupressure Enquiry
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#234B3A]/10">
              <img
                src="/images/acupressure-therapy.jpg"
                alt="Traditional wooden acupressure tools, basalt stones, and warm linen"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <section className="mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
              Session Flow
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#234B3A]">
              How an Acupressure Session Works
            </h2>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACUPRESSURE_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[#234B3A]/12 bg-[#E9E0D0]/45 p-6"
              >
                <span className="font-serif text-3xl font-semibold text-[#C47D60]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#234B3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#234B3A]/85">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
              Wellness Applications
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#234B3A]">
              Acupressure Session Categories
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {ACUPRESSURE_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="flex flex-col justify-between rounded-xl border border-[#234B3A]/12 bg-[#F8F5ED] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <Hand className="h-5 w-5 text-[#C47D60]" aria-hidden="true" />
                    <h3 className="font-serif text-2xl font-semibold text-[#234B3A]">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#234B3A]/85">
                    {cat.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-[#234B3A]/85">
                    {cat.focusAreas.map((area) => (
                      <li key={area} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#A7B99C]" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-5 border-t border-[#234B3A]/10 pt-4 text-xs text-[#856B52]">
                  {cat.sessionNotes}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-4xl">
          <h2 className="font-serif text-3xl font-semibold text-[#234B3A]">
            Acupressure Questions &amp; Answers
          </h2>
          <div className="mt-6">
            <FAQAccordion items={acupressureFaqs} />
          </div>
          <div className="mt-8">
            <DisclaimerBanner />
          </div>
        </section>
      </div>
    </>
  );
}
