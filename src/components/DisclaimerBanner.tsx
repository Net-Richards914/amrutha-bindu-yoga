import { ShieldCheck } from 'lucide-react';
import { WELLNESS_DISCLAIMER } from '../data/business';

export function DisclaimerBanner({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="Wellness practice disclaimer"
      className={`rounded-lg border border-[#856B52]/25 bg-[#E9E0D0]/60 ${
        compact ? 'px-4 py-3 text-xs' : 'px-5 py-4 text-sm'
      } text-[#234B3A]/85`}
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#856B52]" aria-hidden="true" />
        <p className="leading-relaxed">{WELLNESS_DISCLAIMER}</p>
      </div>
    </aside>
  );
}
