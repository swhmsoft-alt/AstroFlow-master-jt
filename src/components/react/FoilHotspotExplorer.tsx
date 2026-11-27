/**
 * src/components/react/FoilHotspotExplorer.tsx
 *
 * Module 2 island — interactive engineering hotspot explorer.
 *
 * Zero-dependency React island (lucide-react icons only, already in the
 * project). Hydrated with `client:visible` so it costs nothing on first paint.
 *
 * The hotspot positions are expressed in percent so the annotations stay
 * aligned with the base image when the layout reflows.
 */
import { useState } from 'react';
import { Crosshair, Wrench, AlertTriangle, ChevronRight } from 'lucide-react';

export interface FoilHotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  pain: string;
  solution: string;
  spec: string;
}

interface Props {
  hotspots: FoilHotspot[];
  baseImage: string;
  baseImageAlt: string;
}

export default function FoilHotspotExplorer({ hotspots, baseImage, baseImageAlt }: Props) {
  const [activeId, setActiveId] = useState<string>(hotspots[0]?.id ?? '');
  const active = hotspots.find((h) => h.id === activeId) ?? hotspots[0];

  const t = 'var(--theme-text)';
  const p = 'var(--theme-primary)';
  const s = 'var(--theme-surface)';
  const border = 'color-mix(in srgb, var(--theme-primary) 14%, transparent)';
  const muted = 'color-mix(in srgb, var(--theme-text) 68%, transparent)';
  const subtle = 'color-mix(in srgb, var(--theme-text) 50%, transparent)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      {/* ── Base image with markers ─────────────────────────────────── */}
      <figure className="lg:col-span-3 relative m-0">
        <div
          className="relative rounded-2xl overflow-hidden border"
          style={{ background: s, borderColor: border }}
        >
          <img
            src={baseImage}
            alt={baseImageAlt}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block"
          />
          {hotspots.map((h, i) => {
            const isActive = h.id === activeId;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => setActiveId(h.id)}
                aria-label={`Show engineering note: ${h.title}`}
                aria-pressed={isActive}
                className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
              >
                <span
                  className="flex items-center justify-center rounded-full font-mono text-xs font-bold transition-all"
                  style={{
                    width: isActive ? 34 : 26,
                    height: isActive ? 34 : 26,
                    background: isActive ? p : 'color-mix(in srgb, var(--theme-primary) 22%, transparent)',
                    color: t,
                    border: `2px solid ${isActive ? p : 'color-mix(in srgb, var(--theme-primary) 55%, transparent)'}`,
                    boxShadow: isActive
                      ? '0 0 0 6px color-mix(in srgb, var(--theme-primary) 18%, transparent)'
                      : 'none',
                  }}
                >
                  {i + 1}
                </span>
              </button>
            );
          })}
        </div>
        <figcaption className="mt-3 text-xs" style={{ color: subtle }}>
          Interactive annotation — select a numbered marker to read the corresponding engineering control.
        </figcaption>
      </figure>
      {/* ── Detail panel ────────────────────────────────────────────── */}
      <div className="lg:col-span-2">
        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Hotspot selector">
          {hotspots.map((h, i) => (
            <button
              key={h.id}
              type="button"
              role="tab"
              aria-selected={h.id === activeId}
              onClick={() => setActiveId(h.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors"
              style={{ background: h.id === activeId ? p : s, color: t, borderColor: border }}
            >
              {String(i + 1).padStart(2, '0')}
            </button>
          ))}
        </div>

        {active && (
          <article className="rounded-2xl border p-6" style={{ background: s, borderColor: border }}>
            <div className="flex items-center gap-2 mb-3">
              <Crosshair className="w-4 h-4" style={{ color: p }} />
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: p }}>
                Engineering control
              </span>
            </div>
            <h3 className="text-xl font-bold leading-snug" style={{ color: t }}>
              {active.title}
            </h3>

            <div className="mt-5 space-y-4">
              <div
                className="p-4 rounded-lg"
                style={{ background: 'color-mix(in srgb, #dc2626 6%, transparent)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4" style={{ color: '#dc2626' }} />
                  <span className="text-xs font-bold uppercase tracking-wide" style={{ color: '#dc2626' }}>
                    Industry pain point
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: muted }}>
                  {active.pain}
                </p>
              </div>

              <div
                className="p-4 rounded-lg"
                style={{ background: 'color-mix(in srgb, var(--theme-primary) 6%, transparent)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Wrench className="w-4 h-4" style={{ color: p }} />
                  <span className="text-xs font-bold uppercase tracking-wide" style={{ color: p }}>
                    BOZE solution
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: muted }}>
                  {active.solution}
                </p>
              </div>

              <div className="pt-3 border-t flex items-center gap-2" style={{ borderColor: border }}>
                <span
                  className="font-mono text-xs px-2 py-1 rounded"
                  style={{
                    background: 'color-mix(in srgb, var(--theme-primary) 10%, transparent)',
                    color: p,
                  }}
                >
                  {active.spec}
                </span>
                <ChevronRight className="w-4 h-4" style={{ color: subtle }} />
                <span className="text-xs" style={{ color: subtle }}>
                  Verified at DFM against your drawing
                </span>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}

