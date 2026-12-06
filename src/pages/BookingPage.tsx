import { useMemo, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  Info,
  MessageCircle,
  Trash2,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { PageMeta } from '../components/PageMeta';
import { useToast } from '../components/Toast';
import { BUSINESS_INFO } from '../data/business';
import { SERVICES } from '../data/services';
import { YOGA_PROGRAMMES } from '../data/programmes';
import {
  clearStoredEnquiries,
  getStoredEnquiries,
  saveDemoEnquiry,
  type StoredEnquiry,
} from '../utils/storage';
import { buildWhatsAppUrl, isWhatsAppConfigured } from '../utils/whatsapp';

interface FormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
}

const TIME_SLOTS = [
  'Morning (6:30 AM – 8:30 AM)',
  'Mid-Morning (9:00 AM – 11:30 AM)',
  'Afternoon (3:30 PM – 5:00 PM)',
  'Evening (5:30 PM – 7:30 PM)',
];

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const { showToast } = useToast();

  const serviceOptions = useMemo(() => {
    const names = new Set<string>();
    SERVICES.forEach((s) => names.add(s.title));
    YOGA_PROGRAMMES.forEach((p) => names.add(p.title));
    return Array.from(names);
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialService);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [sessionType, setSessionType] = useState<'Individual' | 'Group'>('Individual');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<StoredEnquiry | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<StoredEnquiry[]>(() =>
    getStoredEnquiries()
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.mobile = 'Please enter a valid 10 to 15 digit mobile number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!service) {
      next.service = 'Please select an interested service or programme.';
    }
    if (!preferredDate) {
      next.preferredDate = 'Please select a preferred date.';
    } else if (preferredDate < todayStr) {
      next.preferredDate = 'Preferred date cannot be in the past.';
    }
    if (!preferredTime) {
      next.preferredTime = 'Please select a preferred time window.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast('Please review the highlighted fields before continuing.', 'info');
      return;
    }

    const saved = saveDemoEnquiry({
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      service,
      preferredDate,
      preferredTime,
      sessionType,
      message: message.trim(),
    });

    setSubmittedEnquiry(saved);
    setRecentEnquiries(getStoredEnquiries());
    showToast('Demonstration enquiry saved locally in your browser.', 'success');
  };

  const handleResetForm = () => {
    setSubmittedEnquiry(null);
    setFullName('');
    setMobile('');
    setEmail('');
    setPreferredDate('');
    setPreferredTime('');
    setMessage('');
    setErrors({});
  };

  const handleClearHistory = () => {
    clearStoredEnquiries();
    setRecentEnquiries([]);
    showToast('Local demonstration enquiry history cleared.', 'info');
  };

  const whatsappConfigured = isWhatsAppConfigured();
  const whatsappUrl = buildWhatsAppUrl(
    submittedEnquiry
      ? {
          name: submittedEnquiry.fullName,
          service: submittedEnquiry.service,
          preferredDate: submittedEnquiry.preferredDate,
          preferredTime: submittedEnquiry.preferredTime,
          sessionType: submittedEnquiry.sessionType,
          message: submittedEnquiry.message,
        }
      : {
          name: fullName || undefined,
          service: service || undefined,
        }
  );

  return (
    <>
      <PageMeta
        title="Book an Appointment"
        description="Submit a yoga or acupressure appointment enquiry for Amrutha Bindu Yoga Centre in Mysore, Karnataka."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs items={[{ label: 'Book an Appointment' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
            Appointment Enquiry
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#234B3A] sm:text-5xl">
            Request a Yoga or Acupressure Session
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#234B3A]/85">
            Complete the enquiry form below to prepare your preferred session details.
          </p>
        </div>

        <div
          role="note"
          className="mt-6 rounded-lg border border-[#C47D60]/40 bg-[#C47D60]/10 p-4 text-sm text-[#234B3A]"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C47D60]" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Frontend Demonstration Mode:</strong> This website is a static frontend
              application. Submitting this form saves your enquiry in your browser’s local storage
              for review and does <strong>not</strong> automatically confirm a booking or transmit
              data to a server. To reach {BUSINESS_INFO.name}, please send your enquiry via a
              configured contact channel (such as WhatsApp, phone, or email).
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {submittedEnquiry ? (
              <section
                aria-live="polite"
                className="rounded-xl border border-[#234B3A]/20 bg-[#F8F5ED] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3 text-[#234B3A]">
                  <CheckCircle2 className="h-7 w-7 text-[#234B3A]" aria-hidden="true" />
                  <h2 className="font-serif text-3xl font-semibold">
                    Enquiry Summary Saved Locally
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#234B3A]/85">
                  Reference <strong>{submittedEnquiry.id}</strong> has been stored in your browser
                  for demonstration purposes. Please note that your appointment is{' '}
                  <strong>not yet confirmed</strong> until sent through a configured business
                  channel.
                </p>

                <dl className="mt-6 grid gap-3 rounded-lg bg-[#E9E0D0]/60 p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#856B52]">Full Name</dt>
                    <dd className="mt-0.5 font-medium">{submittedEnquiry.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#856B52]">Mobile</dt>
                    <dd className="mt-0.5 font-medium">{submittedEnquiry.mobile}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#856B52]">Email</dt>
                    <dd className="mt-0.5 font-medium">{submittedEnquiry.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#856B52]">Service</dt>
                    <dd className="mt-0.5 font-medium">{submittedEnquiry.service}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#856B52]">
                      Preferred Date &amp; Time
                    </dt>
                    <dd className="mt-0.5 font-medium">
                      {submittedEnquiry.preferredDate} · {submittedEnquiry.preferredTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#856B52]">Format</dt>
                    <dd className="mt-0.5 font-medium">{submittedEnquiry.sessionType} Session</dd>
                  </div>
                  {submittedEnquiry.message && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs uppercase tracking-wider text-[#856B52]">Message</dt>
                      <dd className="mt-0.5">{submittedEnquiry.message}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  {whatsappConfigured && whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-5 py-3 text-sm font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#A7B99C]" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-md border border-[#856B52]/30 bg-[#E9E0D0]/60 px-4 py-2.5 text-xs text-[#856B52]">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp action activates once {BUSINESS_INFO.whatsappDisplay} is configured
                      in <code className="text-[#234B3A]">src/data/business.ts</code>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="rounded-md border border-[#234B3A]/25 px-5 py-3 text-sm font-medium text-[#234B3A] hover:bg-[#E9E0D0]"
                  >
                    Prepare Another Enquiry
                  </button>
                </div>
              </section>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-xl border border-[#234B3A]/15 bg-[#F8F5ED] p-6 sm:p-8"
              >
                <p className="text-xs text-[#856B52]">
                  Fields marked with <span className="text-[#C47D60]">*</span> are required.
                </p>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-[#234B3A]">
                      Full Name <span className="text-[#C47D60]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm text-[#234B3A] focus:border-[#234B3A] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="mt-1.5 flex items-center gap-1 text-xs text-[#A96449]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="mobile" className="block text-sm font-medium text-[#234B3A]">
                      Mobile Number <span className="text-[#C47D60]">*</span>
                    </label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="e.g. +91 98XXXXXXXX"
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={errors.mobile ? 'mobile-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm text-[#234B3A] focus:border-[#234B3A] focus:outline-none"
                    />
                    {errors.mobile && (
                      <p id="mobile-error" className="mt-1.5 flex items-center gap-1 text-xs text-[#A96449]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#234B3A]">
                      Email Address <span className="text-[#C47D60]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm text-[#234B3A] focus:border-[#234B3A] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 flex items-center gap-1 text-xs text-[#A96449]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-[#234B3A]">
                      Interested Service <span className="text-[#C47D60]">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm text-[#234B3A] focus:border-[#234B3A] focus:outline-none"
                    >
                      <option value="">Select a service or programme</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="service-error" className="mt-1.5 flex items-center gap-1 text-xs text-[#A96449]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="preferredDate" className="block text-sm font-medium text-[#234B3A]">
                      Preferred Date <span className="text-[#C47D60]">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={todayStr}
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? 'date-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm text-[#234B3A] focus:border-[#234B3A] focus:outline-none"
                    />
                    {errors.preferredDate && (
                      <p id="date-error" className="mt-1.5 flex items-center gap-1 text-xs text-[#A96449]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="preferredTime" className="block text-sm font-medium text-[#234B3A]">
                      Preferred Time <span className="text-[#C47D60]">*</span>
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      required
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      aria-invalid={Boolean(errors.preferredTime)}
                      aria-describedby={errors.preferredTime ? 'time-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm text-[#234B3A] focus:border-[#234B3A] focus:outline-none"
                    >
                      <option value="">Select a time window</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.preferredTime && (
                      <p id="time-error" className="mt-1.5 flex items-center gap-1 text-xs text-[#A96449]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.preferredTime}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset>
                  <legend className="text-sm font-medium text-[#234B3A]">
                    Session Format <span className="text-[#C47D60]">*</span>
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-4">
                    {(['Individual', 'Group'] as const).map((fmt) => (
                      <label
                        key={fmt}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2.5 text-sm transition-colors ${
                          sessionType === fmt
                            ? 'border-[#234B3A] bg-[#E9E0D0] font-medium text-[#234B3A]'
                            : 'border-[#234B3A]/20 bg-white/60 text-[#234B3A]/85'
                        }`}
                      >
                        <input
                          type="radio"
                          name="sessionType"
                          value={fmt}
                          checked={sessionType === fmt}
                          onChange={() => setSessionType(fmt)}
                          className="accent-[#234B3A]"
                        />
                        {fmt} Session
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#234B3A]">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your comfort preferences or questions (please do not share sensitive medical records)."
                    className="mt-1.5 w-full rounded-md border border-[#234B3A]/25 bg-white/80 px-3.5 py-2.5 text-sm text-[#234B3A] focus:border-[#234B3A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#234B3A] px-6 py-3.5 text-sm font-medium text-[#F8F5ED] transition-colors hover:bg-[#1A382B] sm:w-auto"
                >
                  <CalendarCheck className="h-4 w-4 text-[#A7B99C]" aria-hidden="true" />
                  Save Demonstration Enquiry
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#234B3A]/12 bg-[#E9E0D0]/55 p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#234B3A]">
                Direct Contact Channels
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#234B3A]/85">
                Once your business phone, email, and WhatsApp number are configured, visitors can
                reach the centre directly here.
              </p>
              <dl className="mt-4 space-y-2 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#856B52]">Phone</dt>
                  <dd className="font-medium">{BUSINESS_INFO.phone}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#856B52]">WhatsApp</dt>
                  <dd className="font-medium">{BUSINESS_INFO.whatsappDisplay}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#856B52]">Email</dt>
                  <dd className="font-medium">{BUSINESS_INFO.email}</dd>
                </div>
              </dl>

              {whatsappConfigured && whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-4 py-2.5 text-sm font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#A7B99C]" aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
              ) : (
                <p className="mt-4 text-xs text-[#856B52]">
                  WhatsApp quick-enquiry link will appear automatically when{' '}
                  <code>whatsappNumber</code> is set in <code>src/data/business.ts</code>.
                </p>
              )}
            </div>

            <div className="rounded-xl border border-[#234B3A]/12 bg-[#F8F5ED] p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-semibold text-[#234B3A]">
                  Saved Browser Enquiries (Demo)
                </h2>
                {recentEnquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className="inline-flex items-center gap-1 text-xs text-[#856B52] hover:text-[#A96449]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Clear
                  </button>
                )}
              </div>
              {recentEnquiries.length === 0 ? (
                <p className="mt-3 text-sm text-[#856B52]">
                  No enquiries saved in this browser yet.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {recentEnquiries.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-lg border border-[#234B3A]/10 bg-[#E9E0D0]/40 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between font-medium text-[#234B3A]">
                        <span>{item.service}</span>
                        <span className="text-[#856B52]">{item.id}</span>
                      </div>
                      <p className="mt-1 text-[#234B3A]/80">
                        {item.fullName} · {item.preferredDate} ({item.sessionType})
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <DisclaimerBanner compact />
          </aside>
        </div>
      </div>
    </>
  );
}
