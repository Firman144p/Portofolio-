import React from 'react';
import { ProjectItem } from '../data/portfolioData';

export function TechGlyph({ name }: { name: string }) {
  switch (name) {
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path fill="#E34F26" d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" />
          <path
            fill="#FFFFFF"
            d="M12 6.5H7.8l.3 3.2H12v2.4H8.4l.2 2.4L12 15.5v2.5l-5.2-1.5-.7-8.2H12V6.5zm0 0v2.2h4l.2-2.2H12zm0 5.6v2.4h2.5l-.3 2.7-2.2.6v2.5l4.2-1.2.6-7H12z"
            opacity="0.94"
          />
        </svg>
      );
    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path fill="#1572B6" d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" />
          <path
            fill="#FFFFFF"
            d="M7.5 7h9l-.3 2.5H10l.2 2h5.7l-.5 5.2-3.4 1-3.4-1-.2-2h2.2l.1 1 1.3.4 1.3-.4.2-2.1H7.9L7.5 7z"
            opacity="0.94"
          />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <path
            fill="#111114"
            d="M10.8 16.6c0 1.3-.8 2-2 2-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.5.6.8.6.4 0 .6-.2.6-.7v-4.5h1.4v4.4zm4.9 2c-1.4 0-2.3-.7-2.7-1.6l1.2-.7c.3.5.7.9 1.5.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.7c-.3-.4-.6-.6-1-.6-.4 0-.7.3-.7.6 0 .4.3.6 1 .9l.4.2c1.3.6 2 1.1 2 2.4 0 1.4-1.1 2.1-2.6 2.1z"
          />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" fill="none" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.5"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.5"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'Figma':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6z" />
          <path fill="#FF7262" d="M12 3h3.5a3 3 0 1 1 0 6H12V3z" />
          <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6z" />
          <path fill="#1ABCFE" d="M15.5 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
          <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 11.1L12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2-.1V9.3a1.5 1.5 0 0 1-.8-2L8.4 5.2 2.6 11a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.7z"
          />
        </svg>
      );
    case 'Netlify':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path fill="#00C7B7" d="M12 2.5L2.5 12 12 21.5 21.5 12 12 2.5zm0 4.2l5.3 5.3-5.3 5.3-5.3-5.3L12 6.7z" />
        </svg>
      );
  }
}

export function ProjectArtwork({
  project,
  size = 'md',
  fullHeight = false,
}: {
  project: ProjectItem;
  size?: 'sm' | 'md' | 'lg';
  fullHeight?: boolean;
}) {
  const heightClass = fullHeight
    ? 'h-64 sm:h-80 lg:h-full lg:min-h-[22rem]'
    : size === 'sm'
      ? 'h-56 sm:h-60'
      : size === 'lg'
        ? 'h-64 sm:h-76'
        : 'h-60 sm:h-68';

  const palettes: Record<
    number,
    { canvas: string; frame: string; accent: string; soft: string; mobileBg: string }
  > = {
    1: {
      canvas: 'linear-gradient(145deg, #0b192e 0%, #07111f 100%)',
      frame: '#10243f',
      accent: '#38bdf8',
      soft: 'rgba(56, 189, 248, 0.14)',
      mobileBg: '#0c1c32',
    },
    2: {
      canvas: 'linear-gradient(145deg, #0b241c 0%, #071612 100%)',
      frame: '#113428',
      accent: '#34d399',
      soft: 'rgba(52, 211, 153, 0.14)',
      mobileBg: '#0d281f',
    },
    3: {
      canvas: 'linear-gradient(145deg, #161430 0%, #0b0a1a 100%)',
      frame: '#1f1c44',
      accent: '#818cf8',
      soft: 'rgba(129, 140, 248, 0.16)',
      mobileBg: '#171535',
    },
    4: {
      canvas: 'linear-gradient(145deg, #211811 0%, #120d09 100%)',
      frame: '#2d2117',
      accent: '#fbbf24',
      soft: 'rgba(251, 191, 36, 0.14)',
      mobileBg: '#241a12',
    },
    5: {
      canvas: 'linear-gradient(145deg, #0e2128 0%, #081317 100%)',
      frame: '#15303a',
      accent: '#2dd4bf',
      soft: 'rgba(45, 212, 191, 0.14)',
      mobileBg: '#10262e',
    },
  };

  const p = palettes[project.id] || palettes[1];

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden select-none border-b border-[var(--border-hairline)] ${fullHeight ? 'lg:border-b-0' : ''}`}
      style={{ background: p.canvas }}
    >
      {/* Studio radial spotlight behind devices */}
      <div
        className="absolute -top-12 right-8 w-56 h-56 rounded-full blur-3xl opacity-35 pointer-events-none"
        style={{ backgroundColor: p.accent }}
      />

      {/* Precision blueprint grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Desktop Browser Mockup */}
      <div
        className="absolute left-4 sm:left-6 right-12 sm:right-20 top-5 bottom-0 rounded-t-xl border border-white/15 overflow-hidden shadow-2xl transition-transform duration-300 group-hover:-translate-y-1"
        style={{ backgroundColor: p.frame }}
      >
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-black/30">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
          </div>
          <span className="font-mono-tabular text-[10px] text-white/65 truncate max-w-[170px]">
            {project.domainHost}
          </span>
          <span className="w-4" />
        </div>

        <div className="p-4 space-y-3">
          {project.id === 1 && (
            <>
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-mono-tabular text-[9px] uppercase tracking-wider" style={{ color: p.accent }}>
                    Klinik Gigi · dr. Made Senawa
                  </div>
                  <div className="text-sm font-semibold text-white">Senyum Sehat &amp; Estetik</div>
                </div>
                <span
                  className="px-2.5 py-1 rounded-md text-[10px] font-semibold shrink-0"
                  style={{ backgroundColor: p.accent, color: '#07111f' }}
                >
                  Buat Janji
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['Profil Dokter', 'Perawatan Gigi', 'Galeri Klinik'].map((label) => (
                  <div key={label} className="rounded-lg bg-white/5 border border-white/10 p-2.5">
                    <div className="w-4 h-1 rounded mb-1.5" style={{ backgroundColor: p.accent }} />
                    <div className="text-[10px] font-medium text-white/90 leading-tight">{label}</div>
                    <div className="w-4/5 h-1 rounded bg-white/15 mt-1.5" />
                  </div>
                ))}
              </div>
            </>
          )}

          {project.id === 2 && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono-tabular text-[9px]" style={{ color: p.accent }}>
                    KATALOG PRODUK
                  </div>
                  <div className="text-sm font-semibold text-white">Toko Online Berkah</div>
                </div>
                <div className="px-2 py-1 rounded bg-white/10 font-mono-tabular text-[10px] text-white/85">
                  Keranjang (3)
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['Produk A', 'Produk B', 'Produk C'].map((prod, i) => (
                  <div key={prod} className="rounded-lg bg-white/5 border border-white/10 p-2 space-y-1.5">
                    <div className="h-10 rounded bg-white/10 flex items-center justify-center">
                      <span className="font-mono-tabular text-[9px] text-white/45">0{i + 1}</span>
                    </div>
                    <div className="text-[10px] font-medium text-white/85">{prod}</div>
                    <div className="h-1.5 w-2/3 rounded" style={{ backgroundColor: p.accent }} />
                  </div>
                ))}
              </div>
            </>
          )}

          {project.id === 3 && (
            <>
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-white">Vertexa Platform</div>
                <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-white/10 text-white/80">
                  Mulai Sekarang
                </span>
              </div>
              <div className="rounded-lg bg-white/5 border border-white/10 p-3 grid grid-cols-5 gap-3 items-center">
                <div className="col-span-3 space-y-1.5">
                  <div className="h-2.5 w-4/5 rounded bg-white/85" />
                  <div className="h-1.5 w-full rounded bg-white/25" />
                  <div className="h-1.5 w-3/4 rounded bg-white/20" />
                  <div className="pt-1 flex gap-1.5">
                    <span className="h-4 w-14 rounded" style={{ backgroundColor: p.accent }} />
                    <span className="h-4 w-12 rounded bg-white/10" />
                  </div>
                </div>
                <div className="col-span-2 h-16 rounded-md border border-white/10 bg-black/25 p-2 flex items-end gap-1">
                  {[35, 60, 48, 82, 95].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t"
                      style={{ height: `${h}%`, backgroundColor: i === 4 ? p.accent : 'rgba(255,255,255,0.22)' }}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {project.id === 4 && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono-tabular text-[9px]" style={{ color: p.accent }}>
                    COMPANY PROFILE
                  </div>
                  <div className="text-sm font-semibold text-white">Konstruksi &amp; Kontraktor</div>
                </div>
                <span className="font-mono-tabular text-[10px] text-white/60">Tim · Proyek</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-lg bg-white/5 border border-white/10 p-2.5 space-y-1.5">
                  <div className="text-[10px] font-semibold text-white/90">Portofolio Proyek</div>
                  <div className="h-1.5 w-full rounded bg-white/20" />
                  <div className="h-1.5 w-3/4 rounded bg-white/15" />
                  <div className="h-1 w-1/2 rounded" style={{ backgroundColor: p.accent }} />
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 p-2.5 space-y-1.5">
                  <div className="text-[10px] font-semibold text-white/90">Profil Tim Ahli</div>
                  <div className="h-1.5 w-full rounded bg-white/20" />
                  <div className="h-1.5 w-2/3 rounded bg-white/15" />
                  <div className="h-1 w-1/2 rounded" style={{ backgroundColor: p.accent }} />
                </div>
              </div>
            </>
          )}

          {project.id === 5 && (
            <>
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-white">Aurum Launch</div>
                <span className="font-mono-tabular text-[10px]" style={{ color: p.accent }}>
                  Waitlist Open
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  ['04', 'Hari'],
                  ['18', 'Jam'],
                  ['42', 'Menit'],
                  ['09', 'Detik'],
                ].map(([val, unit]) => (
                  <div key={unit} className="rounded-md bg-white/5 border border-white/10 py-1.5 text-center">
                    <div className="font-mono-tabular text-xs font-semibold text-white">{val}</div>
                    <div className="text-[8px] text-white/50">{unit}</div>
                  </div>
                ))}
              </div>
              <div className="h-7 rounded-md bg-white/5 border border-white/15 px-2.5 flex items-center justify-between">
                <span className="text-[10px] text-white/45">Daftar akses awal...</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-semibold text-[#081317]" style={{ backgroundColor: p.accent }}>
                  Join
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Overlapping Mobile Responsive Frame (Signals UI/UX craft immediately) */}
      <div
        className="hidden sm:flex flex-col absolute right-4 top-10 bottom-0 w-28 rounded-t-2xl border border-white/20 overflow-hidden shadow-2xl transition-transform duration-300 group-hover:-translate-y-2"
        style={{ backgroundColor: p.mobileBg }}
      >
        <div className="h-3.5 flex items-center justify-center border-b border-white/10 bg-black/35">
          <span className="w-7 h-1 rounded-full bg-white/25" />
        </div>
        <div className="p-2.5 space-y-2 flex-1">
          <div className="w-10 h-1.5 rounded" style={{ backgroundColor: p.accent }} />
          <div className="w-full h-2 rounded bg-white/80" />
          <div className="w-4/5 h-1.5 rounded bg-white/25" />
          <div className="mt-2 rounded-md p-1.5 border border-white/10" style={{ backgroundColor: p.soft }}>
            <div className="w-full h-7 rounded bg-white/10 mb-1.5" />
            <div className="w-3/4 h-1 rounded bg-white/35" />
          </div>
          <div className="w-full h-5 rounded" style={{ backgroundColor: p.accent }} />
        </div>
      </div>
    </div>
  );
}

export function ServiceBlueprintVisual({ index }: { index: string }) {
  switch (index) {
    case '01':
      return (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[var(--text-muted)]">
            <span>Architecture · Clean Code</span>
            <span className="text-[var(--accent-primary)]">99 Lighthouse</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Semantic HTML', 'Modern CSS', 'Modular JS'].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-2.5 text-xs font-medium text-[var(--text-primary)]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      );
    case '02':
      return (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[var(--text-muted)]">
            <span>Design System · Tokens</span>
            <span className="text-[var(--accent-primary)]">Figma Grid</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <div className="col-span-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-2.5 space-y-1.5">
              <div className="h-2 w-2/3 rounded bg-[var(--accent-primary)]" />
              <div className="h-1.5 w-full rounded bg-[var(--surface-subtle)]" />
              <div className="h-1.5 w-4/5 rounded bg-[var(--surface-subtle)]" />
            </div>
            <div className="col-span-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-2.5 flex items-center justify-around">
              <span className="w-5 h-5 rounded-full bg-[var(--accent-primary)]" />
              <span className="w-5 h-5 rounded-md bg-[var(--text-primary)]" />
              <span className="w-5 h-5 rounded-md border border-[var(--border-hairline)]" />
            </div>
          </div>
        </div>
      );
    case '03':
      return (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[var(--text-muted)]">
            <span>Conversion Funnel Flow</span>
            <span className="text-[var(--accent-primary)]">High CTR</span>
          </div>
          <div className="grid grid-cols-3 gap-2 items-center">
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-2 text-center text-xs text-[var(--text-secondary)]">
              Hero Hook
            </div>
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-2 text-center text-xs text-[var(--text-secondary)]">
              Social Proof
            </div>
            <div className="rounded-lg bg-[var(--accent-primary)] p-2 text-center text-xs font-semibold text-white">
              CTA Convert
            </div>
          </div>
        </div>
      );
    case '04':
      return (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[var(--text-muted)]">
            <span>Company &amp; Storefront</span>
            <span className="text-[var(--accent-primary)]">Ready to Scale</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-2.5 text-xs text-[var(--text-primary)]">
              Profil Perusahaan &amp; Tim
            </div>
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-2.5 text-xs text-[var(--text-primary)]">
              Katalog Produk &amp; Checkout
            </div>
          </div>
        </div>
      );
    case '05':
      return (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[var(--text-muted)]">
            <span>Healthcare Patient Experience</span>
            <span className="text-[var(--accent-primary)]">Booking Ready</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Profil Dokter', 'Jadwal Praktik', 'Booking Pasien'].map((step) => (
              <div
                key={step}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-2 text-center text-xs font-medium text-[var(--text-primary)]"
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      );
    case '06':
    default:
      return (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[var(--text-muted)]">
            <span>Fluid Breakpoints</span>
            <span className="text-[var(--accent-primary)]">Mobile · Tablet · Desktop</span>
          </div>
          <div className="flex items-end gap-2">
            <div className="w-8 h-12 rounded border border-[var(--border-hairline)] bg-[var(--surface-elevated)]" />
            <div className="w-14 h-14 rounded border border-[var(--border-hairline)] bg-[var(--surface-elevated)]" />
            <div className="flex-1 h-16 rounded border border-[var(--accent-primary)] bg-[var(--accent-soft)]" />
          </div>
        </div>
      );
  }
}
