import { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageMeta } from '../components/PageMeta';
import { GALLERY_ITEMS, type GalleryItem } from '../data/gallery';

type GalleryCategory = 'all' | GalleryItem['category'];

const GALLERY_FILTERS: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'yoga', label: 'Yoga Sessions' },
  { id: 'meditation', label: 'Meditation' },
  { id: 'acupressure', label: 'Acupressure' },
  { id: 'interiors', label: 'Centres & Interiors' },
  { id: 'surroundings', label: 'Surroundings' },
];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <>
      <PageMeta
        title="Gallery"
        description="Illustrative gallery of yoga spaces, meditation corners, acupressure preparation, and serene Mysore surroundings."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs items={[{ label: 'Gallery' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47D60]">
            Visual Sanctuary
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#234B3A] sm:text-5xl">
            Spaces of Quiet Practice
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#234B3A]/85">
            Explore illustrative photographs reflecting the calm atmosphere of yoga, meditation,
            acupressure, and natural surroundings. Replace these files in{' '}
            <code className="rounded bg-[#E9E0D0] px-1.5 py-0.5 text-xs">public/images/</code>{' '}
            with your studio’s own photographs whenever ready.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {GALLERY_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#234B3A] text-[#F8F5ED]'
                    : 'border border-[#234B3A]/20 bg-[#F8F5ED] text-[#234B3A] hover:bg-[#E9E0D0]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-xl border border-[#234B3A]/12 bg-[#F8F5ED]"
            >
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="relative block w-full overflow-hidden text-left focus:outline-none"
                aria-label={`Preview ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#234B3A]/85 px-3 py-1 text-xs font-medium text-[#F8F5ED] opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview
                </span>
              </button>
              <figcaption className="p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[#C47D60]">
                  {item.categoryLabel}
                </p>
                <h2 className="mt-1 font-serif text-xl font-semibold text-[#234B3A]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#856B52]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A382B]/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-xl bg-[#F8F5ED] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#234B3A] text-[#F8F5ED] hover:bg-[#1A382B]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.src}
              alt={selected.alt}
              className="max-h-[70vh] w-full object-cover"
            />
            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C47D60]">
                {selected.categoryLabel}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#234B3A]">
                {selected.title}
              </h2>
              <p className="mt-1 text-sm text-[#856B52]">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
