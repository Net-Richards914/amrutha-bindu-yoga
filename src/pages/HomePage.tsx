import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Compass,
  Hand,
  HeartHandshake,
  Leaf,
  MapPin,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { YOGA_PROGRAMMES } from '../data/programmes';
import { ACUPRESSURE_CATEGORIES } from '../data/acupressure';
import { FAQS } from '../data/faqs';
import { FAQAccordion } from '../components/FAQAccordion';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { PageMeta } from '../components/PageMeta';

const YOGA_BENEFITS = [
  {
    icon: Leaf,
    title: 'Everyday Stress Relief',
    text: 'Unwind mental tension through steady nasal breathing, unhurried movement, and guided relaxation.',
  },
  {
    icon: Sun,
    title: 'Posture & Joint Comfort',
    text: 'Encourage natural spinal alignment, shoulder ease, and comfortable mobility for desk and daily routines.',
  },
  {
    icon: Compass,
    title: 'Breath & Body Awareness',
    text: 'Cultivate a calmer nervous system rhythm and greater attentiveness to how you move and rest.',
  },
  {
    icon: Users,
    title: 'Supportive for Every Age',
    text: 'Adaptable practices welcoming beginners, working professionals, and senior citizens alike.',
  },
];

const WHY_CHOOSE_US = [
  {
    title: 'Rooted in Mysore Tradition',
    text: 'Practice in a calm, unhurried environment inspired by Mysore’s enduring heritage of mindful yoga.',
  },
  {
    title: 'Two Complementary Modalities',
    text: 'Combine classical yoga and breathwork with traditional, non-invasive acupressure wellness sessions.',
  },
  {
    title: 'Attentive Small-Group Pacing',
    text: 'Thoughtful guidance with modifications and props so beginners and seniors feel genuinely supported.',
  },
  {
    title: 'Honest, Transparent Care',
    text: 'Clear communication, realistic expectations, and respectful attention to your personal comfort.',
  },
];

export function HomePage() {
  const featuredProgrammes = YOGA_PROGRAMMES.slice(0, 4);
  const featuredAcupressure = ACUPRESSURE_CATEGORIES.slice(0, 3);

  return (
    <>
      <PageMeta
        title="Home"
        description="Amrutha Bindu Yoga Centre in Mysore, Karnataka offers traditional yoga programmes, pranayama, meditation, and holistic acupressure therapy."
      />

      <section className="relative overflow-hidden bg-[#234B3A] text-[#F8F5ED]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-studio.jpg"
            alt="Sunlit Amrutha Bindu Yoga Centre studio in Mysore with teak wood floor and cotton mats"
            className="h-full w-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#234B3A] via-[#234B3A]/85 to-[#234B3A]/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#A7B99C]/35 bg-[#234B3A]/70 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#A7B99C]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Mysore, Karnataka
            </p>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#F8F5ED] sm:text-5xl lg:text-6xl">
              Stillness in Breath, Balance in Body.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#E9E0D0] sm:text-lg">
              Welcome to <strong>{BUSINESS_INFO.name}</strong> — a tranquil Mysore sanctuary
              uniting traditional Hatha yoga, pranayama, meditation, and gentle acupressure therapy
              to support your everyday well-being.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 rounded-md bg-[#C47D60] px-6 py-3.5 text-sm font-medium text-[#F8F5ED] transition-colors hover:bg-[#A96449]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Book an Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-md border border-[#F8F5ED]/40 bg-[#F8F5ED]/5 px-6 py-3.5 text-sm font-medium text-[#F8F5ED] transition-colors hover:bg-[#F8F5ED]/15"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
              Our Sanctuary
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#234B3A] sm:text-4xl">
              A Calm Space for Mindful Movement and Traditional Touch
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#234B3A]/85">
              At Amrutha Bindu Yoga Centre, wellness is approached without haste. Whether you are
              stepping onto a yoga mat for the first time, seeking calm after a demanding workweek,
              or exploring traditional acupressure for gentle relaxation, our sessions are paced
              around your comfort.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#234B3A]/85">
              Rooted in Mysore’s quiet rhythm, we bring together classical yoga, conscious
              breathing, and non-invasive pressure-point care in an atmosphere of warmth and trust.
            </p>
            <div className="mt-7 flex flex-wrap gap-6 border-t border-[#234B3A]/12 pt-6">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#234B3A]">Yoga &amp; Breath</p>
                <p className="mt-1 text-sm text-[#856B52]">Hatha, Gentle Yoga &amp; Pranayama</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#234B3A]">Acupressure</p>
                <p className="mt-1 text-sm text-[#856B52]">Hands, Feet &amp; Relaxation Sessions</p>
              </div>
            </div>
            <div className="mt-7">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#C47D60] hover:text-[#234B3A]"
              >
                Read our story and philosophy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#234B3A]/10 bg-[#E9E0D0]">
              <img
                src="/images/yoga-practice.jpg"
                alt="Open-air Mysore yoga pavilion surrounded by lush sage-green foliage"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#234B3A]/10 bg-[#E9E0D0]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
                Yoga Programmes
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#234B3A] sm:text-4xl">
                Guided Practices for Every Stage
              </h2>
            </div>
            <Link
              to="/yoga-programmes"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#234B3A] hover:text-[#C47D60]"
            >
              View all 7 programmes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProgrammes.map((prog) => (
              <article
                key={prog.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#234B3A]/12 bg-[#F8F5ED]"
              >
                <img
                  src={prog.image}
                  alt={prog.imageAlt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#856B52]">
                    {prog.format}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#234B3A]">
                    {prog.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#234B3A]/80">
                    {prog.description}
                  </p>
                  <Link
                    to={`/yoga-programmes#${prog.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#C47D60] hover:text-[#234B3A]"
                  >
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#234B3A]/10 bg-[#E9E0D0]">
              <img
                src="/images/acupressure-therapy.jpg"
                alt="Traditional wooden acupressure tools, smooth basalt stones, and organic linen towels"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
              Acupressure Therapy
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#234B3A] sm:text-4xl">
              Traditional Pressure-Point Care for Deep Relaxation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#234B3A]/85">
              Drawing on time-honoured wellness traditions, our non-invasive acupressure sessions
              apply gentle, mindful pressure to specific points on the hands, feet, and upper body
              to help ease everyday tension and encourage calm.
            </p>

            <div className="mt-8 space-y-4">
              {featuredAcupressure.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-lg border border-[#234B3A]/12 bg-[#E9E0D0]/45 p-5"
                >
                  <div className="flex items-start gap-3">
                    <Hand className="mt-1 h-5 w-5 shrink-0 text-[#C47D60]" aria-hidden="true" />
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#234B3A]">
                        {cat.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#234B3A]/80">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/acupressure-therapy"
                className="inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-5 py-3 text-sm font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
              >
                Explore Acupressure Therapy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/book-appointment?service=Acupressure%20Therapy%20Sessions"
                className="inline-flex items-center gap-2 rounded-md border border-[#234B3A]/25 px-5 py-3 text-sm font-medium text-[#234B3A] hover:bg-[#E9E0D0]"
              >
                Enquire About a Session
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#234B3A] py-16 text-[#F8F5ED] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A7B99C]">
              Benefits &amp; Holistic Approach
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F8F5ED] sm:text-4xl">
              Supporting Everyday Well-Being Through Steady Practice
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {YOGA_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-[#F8F5ED]/15 bg-[#1A382B]/70 p-6"
                >
                  <Icon className="h-6 w-6 text-[#C47D60]" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#F8F5ED]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#E9E0D0]/85">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
              Why Choose Our Centre
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#234B3A] sm:text-4xl">
              Grounded Guidance You Can Trust
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-[#234B3A]/12 bg-[#E9E0D0]/45 p-5"
                >
                  <Sparkles className="h-5 w-5 text-[#C47D60]" aria-hidden="true" />
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#234B3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#234B3A]/80">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-lg border border-[#234B3A]/15 bg-[#E9E0D0]/70 p-7">
              <div>
                <div className="flex items-center gap-3">
                  <HeartHandshake className="h-6 w-6 text-[#234B3A]" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#856B52]">
                    Practitioner Guidance
                  </p>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#234B3A]">
                  Personalised Attention Without Rush
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#234B3A]/85">
                  Every visitor begins with an unhurried conversation about their comfort, daily
                  routine, and goals. Sessions are guided attentively by our centre’s practitioner
                  team.
                </p>
                <p className="mt-3 rounded-md border border-[#856B52]/25 bg-[#F8F5ED] px-4 py-3 text-xs text-[#856B52]">
                  [Editable Placeholder: Insert lead practitioner name, verified training
                  background, and areas of focus here.]
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#234B3A] hover:text-[#C47D60]"
                >
                  Meet our centre &amp; approach
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {BUSINESS_INFO.testimonials.length > 0 && (
        <section className="border-t border-[#234B3A]/10 bg-[#E9E0D0]/45 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-semibold text-[#234B3A]">
              Words From Our Community
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {BUSINESS_INFO.testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-lg border border-[#234B3A]/12 bg-[#F8F5ED] p-6"
                >
                  <p className="text-sm leading-relaxed text-[#234B3A]/90">“{t.quote}”</p>
                  <footer className="mt-4 text-xs font-medium text-[#856B52]">
                    — {t.author} ({t.context})
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-[#234B3A]/10 bg-[#E9E0D0]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
              Common Questions
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#234B3A] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-10">
            <FAQAccordion items={FAQS} />
          </div>
          <div className="mt-10">
            <DisclaimerBanner compact />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-8 rounded-xl border border-[#234B3A]/15 bg-[#E9E0D0]/70 p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
              Visit Us in Mysore
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#234B3A]">
              Begin Your Practice at Amrutha Bindu Yoga Centre
            </h2>
            <p className="mt-3 text-base text-[#234B3A]/85">
              Address: {BUSINESS_INFO.address}
            </p>
            <p className="mt-1 text-sm text-[#856B52]">
              Phone: {BUSINESS_INFO.phone} · Email: {BUSINESS_INFO.email}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-6 py-3.5 text-sm font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
            >
              Book an Appointment
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#234B3A]/25 bg-[#F8F5ED] px-6 py-3.5 text-sm font-medium text-[#234B3A] hover:bg-[#E9E0D0]"
            >
              Contact &amp; Map
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
