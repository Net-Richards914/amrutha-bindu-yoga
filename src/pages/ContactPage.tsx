import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageMeta } from '../components/PageMeta';
import { useToast } from '../components/Toast';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl, isWhatsAppConfigured } from '../utils/whatsapp';

export function ContactPage() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentDemo, setSentDemo] = useState(false);

  const whatsappUrl = buildWhatsAppUrl();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_INFO.mapsQuery
  )}`;

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please fill in your name, email, and message.', 'info');
      return;
    }
    setSentDemo(true);
    showToast('Demonstration contact message prepared locally.', 'success');
  };

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact Amrutha Bindu Yoga Centre in Mysore, Karnataka for yoga programmes and acupressure session enquiries."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
            Get in Touch
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#234B3A] sm:text-5xl">
            Contact {BUSINESS_INFO.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#234B3A]/85">
            We welcome questions about beginner yoga batches, gentle senior sessions, and
            acupressure wellness appointments in Mysore.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#234B3A]/12 bg-[#E9E0D0]/55 p-6 sm:p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#234B3A]">
                Centre Information
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C47D60]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#856B52]">
                      Address
                    </dt>
                    <dd className="mt-0.5 text-[#234B3A]">{BUSINESS_INFO.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C47D60]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#856B52]">
                      Phone
                    </dt>
                    <dd className="mt-0.5 text-[#234B3A]">{BUSINESS_INFO.phone}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C47D60]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#856B52]">
                      WhatsApp
                    </dt>
                    <dd className="mt-0.5 text-[#234B3A]">
                      {isWhatsAppConfigured() && whatsappUrl ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium underline decoration-[#C47D60] underline-offset-4 hover:text-[#C47D60]"
                        >
                          Chat on WhatsApp ({BUSINESS_INFO.whatsappDisplay})
                        </a>
                      ) : (
                        BUSINESS_INFO.whatsappDisplay
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C47D60]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#856B52]">
                      Email
                    </dt>
                    <dd className="mt-0.5 text-[#234B3A]">{BUSINESS_INFO.email}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C47D60]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#856B52]">
                      Business Hours
                    </dt>
                    <dd className="mt-0.5 text-[#234B3A]">{BUSINESS_INFO.hours}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-[#234B3A]/12 pt-5">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#234B3A]/25 bg-[#F8F5ED] px-4 py-2.5 text-sm font-medium text-[#234B3A] hover:bg-[#E9E0D0]"
                >
                  <MapPin className="h-4 w-4 text-[#C47D60]" aria-hidden="true" />
                  Open Mysore on Google Maps
                </a>
                <p className="mt-2 text-xs text-[#856B52]">
                  Update <code>mapsQuery</code> in <code>src/data/business.ts</code> once your
                  exact street address is added.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#234B3A]/15 bg-[#F8F5ED] p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#234B3A]">
                Send a General Enquiry
              </h2>
              <p className="mt-2 text-xs text-[#856B52]">
                Frontend demonstration form — messages are not transmitted to a backend server.
              </p>

              {sentDemo ? (
                <div className="mt-6 rounded-lg border border-[#234B3A]/20 bg-[#E9E0D0]/60 p-5 text-sm text-[#234B3A]">
                  <p className="font-medium">
                    Thank you, {name}. Your demonstration message has been prepared locally.
                  </p>
                  <p className="mt-2 text-xs text-[#856B52]">
                    To contact the centre directly, please use the configured phone, email, or
                    WhatsApp details alongside.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSentDemo(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="mt-4 rounded-md border border-[#234B3A]/25 bg-[#F8F5ED] px-4 py-2 text-xs font-medium text-[#234B3A] hover:bg-[#E9E0D0]"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium">
                        Your Name <span className="text-[#C47D60]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm focus:border-[#234B3A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium">
                        Email Address <span className="text-[#C47D60]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm focus:border-[#234B3A] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Morning batch timings"
                      className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm focus:border-[#234B3A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium">
                      Message <span className="text-[#C47D60]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm focus:border-[#234B3A] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-6 py-3 text-sm font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
                  >
                    <Send className="h-4 w-4 text-[#A7B99C]" aria-hidden="true" />
                    Submit Demonstration Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
