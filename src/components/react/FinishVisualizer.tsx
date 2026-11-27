/**
 * src/components/react/FinishVisualizer.tsx
 *
 * Module 4b island — surface finish & fastener configurator.
 *
 * Zero-dependency React island (lucide-react icons only). Hydrated with
 * `client:visible`. The configurator shows the delivered specification,
 * corrosion behaviour and commercial impact for each finish/part combination
 * so the buyer can pre-qualify a combination before requesting a quote.
 */
import { useState } from 'react';
import { Sparkles, Droplets, Paintbrush, Clock, BadgeDollarSign, Info } from 'lucide-react';

export interface FinishOption {
  id: string;
  label: string;
  ra: string;
  corrosion: string;
  appearance: string;
  costIndex: string;
  leadTime: string;
  note: string;
}

export interface HardwarePart {
  id: string;
  label: string;
  drives: string;
  thread: string;
  grade: string;
  image: string;
  imageAlt: string;
}

interface Props {
  parts: HardwarePart[];
  options: FinishOption[];
  defaultPartId: string;
  footerNote: string;
}

/** Visual swatch per finish id — matches the colour the customer will receive. */
const SWATCH: Record<string, string> = {
  'bead-blast': 'linear-gradient(135deg, #b8bec7 0%, #8d949e 50%, #c3c9d1 100%)',
  'mirror-polish': 'linear-gradient(135deg, #f2f5f8 0%, #a8b2be 45%, #eef2f6 100%)',
  'anodized-black': 'linear-gradient(135deg, #2a2d33 0%, #0d0f12 60%, #34383f 100%)',
  'anodized-gold': 'linear-gradient(135deg, #e8c37a 0%, #b8892f 55%, #f2dca6 100%)',
  'anodized-blue': 'linear-gradient(135deg, #4aa8e0 0%, #1a5f96 60%, #7cc8f2 100%)',
  iridescent:
    'linear-gradient(135deg, #7f5af0 0%, #2cb67d 30%, #f2b705 60%, #e056fd 100%)',
  pvd: 'linear-gradient(135deg, #9fb4c7 0%, #3d5a73 40%, #c2d4e3 70%, #5b7d99 100%)',
};

export default function FinishVisualizer({
  parts,
  options,
  defaultPartId,
  footerNote,
}: Props) {
  const [partId, setPartId] = useState<string>(defaultPartId);
  const [finishId, setFinishId] = useState<string>(options[0]?.id ?? '');

  const part = parts.find((p) => p.id === partId) ?? parts[0];
  const finish = options.find((o) => o.id === finishId) ?? options[0];

  const t = 'var(--theme-text)';
  const p = 'var(--theme-primary)';
  const s = 'var(--theme-surface)';
  const border = 'color-mix(in srgb, var(--theme-primary) 14%, transparent)';
  const muted = 'color-mix(in srgb, var(--theme-text) 68%, transparent)';
  const subtle = 'color-mix(in srgb, var(--theme-text) 50%, transparent)';

  const specs: { icon: typeof Sparkles; label: string; value: string }[] =
    part && finish
      ? [
          { icon: Sparkles, label: 'Surface finish', value: finish.ra },
          { icon: Droplets, label: 'Corrosion behaviour', value: finish.corrosion },
          { icon: Paintbrush, label: 'Appearance', value: finish.appearance },
          { icon: Clock, label: 'Added lead time', value: finish.leadTime },
          { icon: BadgeDollarSign, label: 'Cost index', value: finish.costIndex },
        ]
      : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      {/* ── Selector column ─────────────────────────────────────────── */}
      <div className="lg:col-span-3 space-y-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: p }}>
            1 — Select the part family
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {parts.map((partOption) => {
              const isActive = partOption.id === partId;
              return (
                <button
                  key={partOption.id}
                  type="button"
                  onClick={() => setPartId(partOption.id)}
                  aria-pressed={isActive}
                  className="text-left rounded-xl border overflow-hidden transition-all"
                  style={{
                    background: s,
                    borderColor: isActive ? p : border,
                    boxShadow: isActive
                      ? '0 0 0 2px color-mix(in srgb, var(--theme-primary) 25%, transparent)'
                      : 'none',
                  }}
                >
                  <span
                    className="block aspect-4/3 overflow-hidden"
                    style={{ background: 'color-mix(in srgb, var(--theme-primary) 4%, var(--theme-surface))' }}
                  >
                    <img
                      src={partOption.image}
                      alt={partOption.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </span>
                  <span className="block p-4">
                    <span className="block font-bold text-sm" style={{ color: t }}>
                      {partOption.label}
                    </span>
                    <span className="block mt-1 font-mono text-[11px]" style={{ color: subtle }}>
                      {partOption.thread} · {partOption.grade}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: p }}>
            2 — Select the surface finish
          </p>
          <div className="flex flex-wrap gap-2">
            {options.map((o) => {
              const isActive = o.id === finishId;
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setFinishId(o.id)}
                  aria-pressed={isActive}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg border transition-all"
                  style={{ background: s, borderColor: isActive ? p : border, color: t }}
                >
                  <span
                    className="w-6 h-6 rounded-full border shrink-0"
                    style={{ background: SWATCH[o.id], borderColor: border }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold">{o.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Result panel ────────────────────────────────────────────── */}
      <aside className="lg:col-span-2">
        <div className="rounded-2xl border overflow-hidden" style={{ background: s, borderColor: border }}>
          <div className="h-24" style={{ background: finish ? SWATCH[finish.id] : undefined }} />
          <div className="p-6">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: p }}>
              Delivered specification
            </p>
            <h3 className="mt-2 text-xl font-bold" style={{ color: t }}>
              {part?.label} · {finish?.label}
            </h3>

            <dl className="mt-5 space-y-3">
              {specs.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-3 pb-3 border-b last:border-0"
                    style={{ borderColor: border }}
                  >
                    <dt className="flex items-center gap-2 text-xs" style={{ color: muted }}>
                      <Icon className="w-4 h-4 shrink-0" style={{ color: p }} />
                      {row.label}
                    </dt>
                    <dd className="font-mono text-xs text-right" style={{ color: t }}>
                      {row.value}
                    </dd>
                  </div>
                );
              })}
            </dl>

            {finish && (
              <p className="mt-5 text-xs leading-relaxed flex gap-2" style={{ color: muted }}>
                <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: p }} />
                <span>{finish.note}</span>
              </p>
            )}

            {part && (
              <p className="mt-4 pt-4 border-t text-xs" style={{ borderColor: border, color: subtle }}>
                Drive: <span className="font-mono">{part.drives}</span> · Thread:{' '}
                <span className="font-mono">{part.thread}</span>
              </p>
            )}

            <p className="mt-4 text-[11px] leading-relaxed" style={{ color: subtle }}>
              {footerNote}
            </p>

            <a
              href="/rfq/"
              className="mt-6 inline-flex w-full items-center justify-center px-5 py-3 rounded-lg text-sm font-bold transition-opacity hover:opacity-90"
              style={{ background: p, color: t }}
            >
              Request Quote for This Configuration
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}

