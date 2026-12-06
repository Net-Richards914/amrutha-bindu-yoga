import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { PageMeta } from '../components/PageMeta';
import { BUSINESS_INFO } from '../data/business';

const FIRST_VISIT_STEPS = [
  'Arrive 10 minutes early to settle into the quiet studio atmosphere.',
  'Share a brief introductory note about your comfort, schedule, and goals.',
  'Wear comfortable, breathable clothing suited for gentle stretching.',
  'Move at your own pace — props and modifications are always encouraged.',
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn the story, philosophy, and holistic approach to yoga and acupressure at Amrutha Bindu Yoga Centre in Mysore, Karnataka."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs items={[{ label: 'About Us' }]} />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
              About {BUSINESS_INFO.name}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-[#234B3A] sm:text-5xl">
              A Quiet Refuge for Mindful Movement &amp; Traditional Care
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#234B3A]/85">
              Situated in Mysore, Karnataka, Amrutha Bindu Yoga Centre was envisioned as an
              approachable, unhurried space where traditional yoga and time-honoured acupressure
              support everyday physical and mental well-being.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#234B3A]/85">
              We welcome complete beginners, working professionals, and senior citizens seeking
              gentle, appropriately supervised movement, conscious breathwork, and restorative calm.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#234B3A]/10">
              <img
                src="/images/courtyard-sanctuary.jpg"
                alt="Tranquil courtyard sanctuary with terracotta planters and greenery"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <section className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-[#234B3A]/12 bg-[#E9E0D0]/50 p-6">
            <Leaf className="h-6 w-6 text-[#C47D60]" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#234B3A]">
              Our Philosophy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#234B3A]/85">
              Yoga is not a performance of flexibility — it is a steady relationship with breath,
              posture, and inner stillness that meets you exactly where you are.
            </p>
          </div>
          <div className="rounded-lg border border-[#234B3A]/12 bg-[#E9E0D0]/50 p-6">
            <Sparkles className="h-6 w-6 text-[#C47D60]" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#234B3A]">Our Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#234B3A]/85">
              To offer safe, attentive yoga, pranayama, meditation, and acupressure sessions that
              cultivate calm, mobility, and sustainable self-care habits.
            </p>
          </div>
          <div className="rounded-lg border border-[#234B3A]/12 bg-[#E9E0D0]/50 p-6">
            <HeartHandshake className="h-6 w-6 text-[#C47D60]" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#234B3A]">Our Vision</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#234B3A]/85">
              A grounded community wellness centre in Mysore where traditional holistic practices
              remain accessible, respectful, and responsibly shared.
            </p>
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-[#234B3A]/12 bg-[#F8F5ED] p-7">
            <h2 className="font-serif text-2xl font-semibold text-[#234B3A]">
              Our Approach to Yoga &amp; Wellness
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#234B3A]/85">
              We focus on classical Hatha postures, breath-led transitions, and restorative
              relaxation. Classes avoid rushed choreography, favouring clear verbal cues, supportive
              props, and mindful pacing suited to each participant’s comfort.
            </p>
          </div>
          <div className="rounded-lg border border-[#234B3A]/12 bg-[#F8F5ED] p-7">
            <h2 className="font-serif text-2xl font-semibold text-[#234B3A]">
              Our Approach to Acupressure
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#234B3A]/85">
              Acupressure at our centre is offered as a gentle, non-invasive traditional wellness
              practice. Using mindful finger, thumb, or wooden-tool pressure on traditional points,
              sessions encourage relaxation and everyday bodily ease alongside professional medical
              care when needed.
            </p>
          </div>
        </section>

        <section className="mt-16 grid items-center gap-10 rounded-xl border border-[#234B3A]/15 bg-[#E9E0D0]/60 p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src="/images/wellness-consultation.jpg"
              alt="Calm holistic wellness consultation table with herbal tea and journal"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C47D60]">
              Practitioner Introduction
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#234B3A]">
              Attentive, Respectful Guidance
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#234B3A]/85">
              Sessions are led with a focus on attentive listening, clear instruction, and
              individualised modifications so every visitor feels at ease.
            </p>
            <div className="mt-4 rounded-md border border-[#856B52]/30 bg-[#F8F5ED] p-4 text-xs leading-relaxed text-[#856B52]">
              <strong className="text-[#234B3A]">Editable Practitioner Details:</strong> Add the
              lead practitioner’s name, verified yoga/acupressure certifications, and teaching
              lineage in <code className="text-[#234B3A]">src/pages/AboutPage.tsx</code> or a
              dedicated data file once confirmed.
            </div>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-3xl font-semibold text-[#234B3A]">
            What to Expect on Your First Visit
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {FIRST_VISIT_STEPS.map((step) => (
              <div
                key={step}
                className="flex items-start gap-3 rounded-lg border border-[#234B3A]/12 bg-[#F8F5ED] p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#234B3A]" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#234B3A]/85">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <DisclaimerBanner />
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-6 py-3 text-sm font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/yoga-programmes"
              className="inline-flex items-center gap-2 rounded-md border border-[#234B3A]/25 px-6 py-3 text-sm font-medium text-[#234B3A] hover:bg-[#E9E0D0]"
            >
              Explore Yoga Programmes
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
