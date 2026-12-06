import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CalendarCheck, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, WELLNESS_DISCLAIMER } from '../data/business';
import { ScrollToTopButton, ScrollToTopOnRoute } from '../components/ScrollToTop';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/yoga-programmes', label: 'Yoga Programmes' },
  { to: '/acupressure-therapy', label: 'Acupressure' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

function BrandMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 44 44"
      className="h-10 w-10 shrink-0"
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="12" fill="#234B3A" />
      <circle cx="22" cy="12.5" r="2.5" fill="#C47D60" />
      <path
        d="M22 17.5C17 22.5 15 27.5 15 31C15 34.2 18.1 36.8 22 36.8C25.9 36.8 29 34.2 29 31C29 27.5 27 22.5 22 17.5Z"
        stroke="#F8F5ED"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M22 22.5C19.5 25.5 18.5 28.5 18.5 30.6C18.5 32.6 20 34 22 34C24 34 25.5 32.6 25.5 30.6C25.5 28.5 24.5 25.5 22 22.5Z"
        fill="#A7B99C"
        fillOpacity="0.4"
      />
    </svg>
  );
}

export function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F5ED] text-[#234B3A]">
      <ScrollToTopOnRoute />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#234B3A] focus:px-4 focus:py-2 focus:text-sm focus:text-[#F8F5ED]"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-[#234B3A]/12 bg-[#F8F5ED]/95 backdrop-blur-md shadow-xs'
            : 'border-transparent bg-[#F8F5ED]/90 backdrop-blur-xs'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3 group">
            <BrandMark />
            <div className="leading-tight">
              <span className="block font-serif text-xl font-semibold tracking-tight text-[#234B3A] sm:text-2xl">
                Amrutha Bindu
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#856B52]">
                Yoga &amp; Acupressure · Mysore
              </span>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#C47D60] underline decoration-[#C47D60]/60 underline-offset-8'
                      : 'text-[#234B3A]/85 hover:text-[#C47D60]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 rounded-md bg-[#234B3A] px-5 py-2.5 text-sm font-medium text-[#F8F5ED] transition-colors hover:bg-[#1A382B]"
            >
              <CalendarCheck className="h-4 w-4 text-[#A7B99C]" aria-hidden="true" />
              Book Appointment
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#234B3A]/20 text-[#234B3A] hover:bg-[#E9E0D0]/60 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-menu"
            className="border-t border-[#234B3A]/10 bg-[#F8F5ED] px-4 pb-6 pt-4 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E9E0D0] text-[#234B3A]'
                        : 'text-[#234B3A]/85 hover:bg-[#E9E0D0]/60'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/book-appointment"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-[#234B3A] px-5 py-3.5 text-base font-medium text-[#F8F5ED] hover:bg-[#1A382B]"
              >
                <CalendarCheck className="h-4 w-4 text-[#A7B99C]" aria-hidden="true" />
                Book an Appointment
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[#234B3A]/15 bg-[#234B3A] text-[#F8F5ED]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <BrandMark />
                <div>
                  <p className="font-serif text-xl font-semibold text-[#F8F5ED]">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#A7B99C]">
                    {BUSINESS_INFO.city}, {BUSINESS_INFO.state}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#E9E0D0]/85">
                A serene space in Mysore dedicated to traditional yoga, conscious breathwork,
                meditation, and gentle acupressure wellness.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-lg font-medium text-[#F8F5ED]">Explore</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E9E0D0]/85">
                <li>
                  <Link to="/about" className="hover:text-[#A7B99C]">
                    About Our Centre
                  </Link>
                </li>
                <li>
                  <Link to="/yoga-programmes" className="hover:text-[#A7B99C]">
                    Yoga Programmes
                  </Link>
                </li>
                <li>
                  <Link to="/acupressure-therapy" className="hover:text-[#A7B99C]">
                    Acupressure Therapy
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#A7B99C]">
                    Services Directory
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-lg font-medium text-[#F8F5ED]">Visit &amp; Enquiries</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E9E0D0]/85">
                <li>
                  <Link to="/book-appointment" className="hover:text-[#A7B99C]">
                    Book an Appointment
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-[#A7B99C]">
                    Studio Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#A7B99C]">
                    Contact &amp; Directions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-lg font-medium text-[#F8F5ED]">Contact Details</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#E9E0D0]/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A7B99C]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A7B99C]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phone}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A7B99C]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-[#F8F5ED]/15 pt-6 text-xs leading-relaxed text-[#E9E0D0]/75">
            <p>{WELLNESS_DISCLAIMER}</p>
            <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p>
                &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
              </p>
              <p>Mysore, Karnataka, India</p>
            </div>
          </div>
        </div>
      </footer>

      <ScrollToTopButton />
    </div>
  );
}
