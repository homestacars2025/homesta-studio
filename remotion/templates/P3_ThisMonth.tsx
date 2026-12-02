/**
 * P3 · This Month in İstanbul  (Instagram carousel, 4:5 1080×1350, monthly)
 * Rebuilt 1:1 from Design's approved "December in İstanbul" (Rajab, 1 Dec 2026) — only the content changes.
 *  slide 1        cover: "<Month> in / İstanbul" + "Your month, sorted" + month calendar with event dots + 4 pinned photos
 *  slides 2..N+1  one category each: photo card, red label, title, dated rows (date · name · place), optional note, 3D icon
 *  slide N+2      "Which one are you going to?" + A–E option cards
 * Every slide: logo top centre, page number top right, footer (phone + Download the app + store badges), arrow pill.
 * Content (events, dates, photos) comes from params, written and checked by Content each month.
 * Photos: venue / city / atmosphere only — never artists' faces or club logos.
 */
import React from 'react';
import { AbsoluteFill, Img } from 'remotion';
import type { StudioProps } from '../shared/types';
import { Arch, theme } from '../shared/brand';
import { asset } from '../shared/assets';
import { libIcon } from '../shared/libraryIcons';
import { APPLE } from '../shared/storeBadges';

export type P3Row = { date: string; name: string; sub?: string };
export type P3Category = {
  letter: string;          // A, B, C…
  label: string;           // LIVE MUSIC
  short: string;           // Live music (end slide)
  title: string;           // Concert nights
  photo: string;
  icon?: string;           // 3D library icon name (headphones, gift-box, notebook-pen, party-popper…)
  rows: P3Row[];
  note?: string;
  days?: number[];         // calendar dots
  dot?: 'red' | 'green';
};
export type P3Params = {
  month: string; year: number; month_index: number; // month_index 0–11
  city?: string; subtitle?: string;
  categories: P3Category[];
  icon_base?: string;
};

const W = 1080;
const RED = '#E52851';
const MONTHS3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* ── shared chrome ── */
const PageNo: React.FC<{ i: number; n: number }> = ({ i, n }) => (
  <div style={{ position: 'absolute', top: 70, right: 66, fontSize: 25, color: '#fff', letterSpacing: 1, textShadow: '0 1px 8px rgba(0,0,0,0.2)' }}>
    <span style={{ fontWeight: 700 }}>{String(i).padStart(2, '0')}</span>
    <span style={{ fontWeight: 400, opacity: 0.75 }}> / {String(n).padStart(2, '0')}</span>
  </div>
);

const MiniPhone: React.FC = () => (
  <div style={{ position: 'absolute', left: 58, top: 1190, width: 62, height: 122, transform: 'rotate(-6deg)', borderRadius: 14, background: 'linear-gradient(135deg,#E9EAEC,#A9ACB1)', padding: 3, boxShadow: '0 8px 18px rgba(0,0,0,0.35)' }}>
    <div style={{ width: '100%', height: '100%', borderRadius: 11, background: '#fff', overflow: 'hidden', position: 'relative' }}>
      {/* real app home screen (Rajab's screenshot, 2 Dec 2026) */}
      <Img src={asset('app/screen-home.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
    </div>
  </div>
);

const WhiteBadge: React.FC<{ kind: 'apple' | 'google'; w: number }> = ({ kind, w }) => (
  <div style={{ width: w, height: 36, borderRadius: 8, background: '#fff', display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
    {kind === 'apple' ? (
      <div style={{ width: 22, height: 22, borderRadius: 6, background: 'linear-gradient(180deg,#1BC1FA,#1A74E8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width={13} height={13} viewBox="0 0 24 24"><path d={APPLE} fill="#fff" /></svg>
      </div>
    ) : (
      <svg width={20} height={22} viewBox="0 0 24 26">
        <path d="M1.5 1 L12.3 13 L1.5 25 Z" fill="#00C3FF" /><path d="M1.5 1 L16.6 9.6 L12.3 13 Z" fill="#00E08A" />
        <path d="M16.6 9.6 L22.5 13 L16.6 16.4 L12.3 13 Z" fill="#FFC800" /><path d="M1.5 25 L12.3 13 L16.6 16.4 Z" fill="#F0384A" />
      </svg>
    )}
    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, color: '#111', whiteSpace: 'nowrap' }}>
      <span style={{ fontSize: 7.5, color: '#555', letterSpacing: 0.2 }}>{kind === 'apple' ? 'Download on the' : 'GET IT ON'}</span>
      <span style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>{kind === 'apple' ? 'App Store' : 'Google Play'}</span>
    </div>
  </div>
);

const Footer: React.FC<{ last?: boolean; endLabel?: string }> = ({ last, endLabel }) => (
  <>
    <MiniPhone />
    <div style={{ position: 'absolute', left: 134, top: 1214, fontSize: 21, fontWeight: 600, color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,0.25)' }}>Download the app</div>
    <div style={{ position: 'absolute', left: 134, top: 1248, display: 'flex', gap: 10 }}>
      <WhiteBadge kind="apple" w={106} />
      <WhiteBadge kind="google" w={116} />
    </div>
    {last ? (
      <div style={{ position: 'absolute', right: 66, top: 1236, fontSize: 21, fontWeight: 600, letterSpacing: 5, color: '#fff', textTransform: 'uppercase', textShadow: '0 1px 8px rgba(0,0,0,0.3)' }}>{endLabel}</div>
    ) : (
      <div style={{ position: 'absolute', left: 898, top: 1222, width: 118, height: 54, borderRadius: 999, border: '2.5px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width={44} height={20} viewBox="0 0 44 20" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M2 10h38M31 2l9 8-9 8" /></svg>
      </div>
    )}
  </>
);

/** Design's lock-up: a tall red arch + white "homesta" */
const Logo: React.FC<{ p: StudioProps }> = ({ p }) => (
  <div style={{ position: 'absolute', top: 52, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 14 }}>
    <Arch b={p.brand} size={60} />
    <span style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 500, fontSize: 38, color: '#fff', lineHeight: 1, marginBottom: 6, letterSpacing: -0.3 }}>homesta</span>
  </div>
);

const Bg: React.FC<{ src: string }> = ({ src }) => <Img src={src} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />;

/* ── 1 · cover ── */
const Polaroid: React.FC<{ src: string; x: number; y: number; w: number; h: number; rot: number; pin?: boolean }> = ({ src, x, y, w, h, rot, pin }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)` }}>
    <div style={{ width: '100%', height: '100%', background: '#fff', padding: 7, borderRadius: 8, boxShadow: '0 14px 30px rgba(0,0,0,0.3)' }}>
      <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 4, display: 'block' }} />
    </div>
    {pin ? <div style={{ position: 'absolute', top: -12, left: w / 2 - 12, width: 24, height: 24, borderRadius: 99, background: 'radial-gradient(circle at 35% 35%, #FF7A93, #E52851 60%, #B5163A)', boxShadow: '0 3px 6px rgba(0,0,0,0.3)' }} /> : null}
  </div>
);

const Cover: React.FC<{ p: StudioProps; P: P3Params; n: number; t: ReturnType<typeof theme> }> = ({ p, P, n, t }) => {
  const first = (new Date(Date.UTC(P.year, P.month_index, 1)).getUTCDay() + 6) % 7; // Monday = 0
  const days = new Date(Date.UTC(P.year, P.month_index + 1, 0)).getUTCDate();
  const dots = new Map<number, string>();
  P.categories.forEach((c) => (c.days ?? []).forEach((d) => { if (!dots.has(d)) dots.set(d, c.dot === 'green' ? '#1E9E5A' : RED); }));
  const CX = 162, CY = 462, CW = 756, CH = 610, PAD = 27;
  const colW = (CW - PAD * 2) / 7, rowY0 = 125, rowH = 94;
  const cells: React.ReactNode[] = [];
  for (let d = 1; d <= days; d++) {
    const k = first + d - 1, col = k % 7, row = Math.floor(k / 7);
    cells.push(
      <div key={d} style={{ position: 'absolute', left: PAD + col * colW, top: rowY0 + row * rowH + 18, fontSize: 25, fontWeight: 500, color: col >= 5 ? '#9A9AA0' : t.ink }}>
        {d}
        {dots.has(d) ? <div style={{ width: 8, height: 8, borderRadius: 9, background: dots.get(d), marginTop: 14, marginLeft: 2 }} /> : null}
      </div>,
    );
  }
  const rows = Math.ceil((first + days) / 7);
  const ph = P.categories.map((c) => c.photo);
  return (
    <AbsoluteFill style={{ fontFamily: t.sans, color: '#fff' }}>
      <Bg src={asset('p3/bg-cover.jpg')} />
      <Logo p={p} />
      <PageNo i={1} n={n} />
      <div style={{ position: 'absolute', top: 152, left: 0, right: 0, textAlign: 'center', textShadow: '0 2px 18px rgba(0,30,70,0.25)' }}>
        <div style={{ fontSize: 98, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{P.month} in</div>
        <div style={{ fontFamily: t.display, fontStyle: 'italic', fontWeight: 700, fontSize: 132, letterSpacing: -2, lineHeight: 1.06, marginTop: 4 }}>{P.city ?? 'İstanbul'}</div>
        <div style={{ fontSize: 28, fontWeight: 400, marginTop: 4 }}>{P.subtitle ?? 'Your month, sorted'}</div>
      </div>
      {/* calendar */}
      <div style={{ position: 'absolute', left: CX, top: CY, width: CW, height: CH, borderRadius: 30, background: '#fff', boxShadow: '0 30px 70px rgba(0,0,0,0.25)', overflow: 'hidden', color: t.ink }}>
        <div style={{ position: 'absolute', left: PAD, top: 26, fontSize: 36, letterSpacing: -0.8 }}>
          <span style={{ fontWeight: 700 }}>{P.month}</span> <span style={{ fontWeight: 300, color: '#8A8A90' }}>{P.year}</span>
        </div>
        {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d, i) => (
          <div key={d} style={{ position: 'absolute', left: PAD + i * colW, top: 88, fontSize: 16, fontWeight: 500, letterSpacing: 1.5, color: '#8A8A90' }}>{d}</div>
        ))}
        {Array.from({ length: rows }, (_, r) => (
          <div key={r} style={{ position: 'absolute', left: PAD, right: PAD, top: rowY0 + r * rowH, height: 1.5, background: '#ECECEE' }} />
        ))}
        {cells}
      </div>
      {/* pinned photos */}
      {ph[0] ? <Polaroid src={ph[0]} x={195} y={670} w={207} h={165} rot={-5} pin /> : null}
      {ph[2] ? <Polaroid src={ph[2]} x={670} y={710} w={197} h={160} rot={3} pin /> : null}
      {ph[1] ? <Polaroid src={ph[1]} x={648} y={843} w={195} h={152} rot={3} /> : null}
      {ph[4] ?? ph[3] ? <Polaroid src={(ph[4] ?? ph[3])!} x={345} y={885} w={213} h={165} rot={-2} pin /> : null}
      <Img src={libIcon('party-popper', P.icon_base)} style={{ position: 'absolute', left: 820, top: 960, width: 120, height: 120, objectFit: 'contain', transform: 'rotate(-10deg)' }} />
      <Footer />
    </AbsoluteFill>
  );
};

/* ── 2..N+1 · category ── */
const Category: React.FC<{ p: StudioProps; P: P3Params; c: P3Category; i: number; n: number; t: ReturnType<typeof theme> }> = ({ p, P, c, i, n, t }) => {
  const photoH = c.rows.length >= 4 ? 394 : c.rows.length === 1 && !c.note ? 504 : 470;
  const textH = 30 + 18 + 12 + 64 + 18 + c.rows.length * 90 + (c.note ? 66 : 0) + 30;
  const cardH = 21 + photoH + textH;
  const top = Math.round(685 - cardH / 2);
  return (
    <AbsoluteFill style={{ fontFamily: t.sans }}>
      <Bg src={asset('p3/bg-blur.jpg')} />
      <Logo p={p} />
      <PageNo i={i} n={n} />
      <div style={{ position: 'absolute', left: 146, top, width: 788, height: cardH, borderRadius: 34, background: '#fff', boxShadow: '0 30px 70px rgba(0,0,0,0.22)', padding: 21, boxSizing: 'border-box' }}>
        <div style={{ width: '100%', height: photoH, borderRadius: 22, overflow: 'hidden' }}>
          <Img src={c.photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ padding: '30px 20px 0' }}>
          <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: 3.5, color: RED, textTransform: 'uppercase' }}>{c.label}</div>
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: -1.8, color: t.ink, lineHeight: 1.1, marginTop: 10 }}>{c.title}</div>
          <div style={{ marginTop: 18 }}>
            {c.rows.map((r, k) => (
              <div key={k} style={{ display: 'flex', borderTop: '1.5px solid #EDEDEF', padding: '18px 0 14px', minHeight: 90, boxSizing: 'border-box' }}>
                <div style={{ width: 146, fontSize: 21, fontWeight: 700, color: RED, flexShrink: 0 }}>{r.date}</div>
                <div>
                  <div style={{ fontSize: 24, fontWeight: 600, color: t.ink }}>{r.name}</div>
                  {r.sub ? <div style={{ fontSize: 19.5, color: '#8A8A90', marginTop: 5 }}>{r.sub}</div> : null}
                </div>
              </div>
            ))}
          </div>
          {c.note ? <div style={{ fontSize: 21, color: '#5C5C62', marginTop: 14 }}>{c.note}</div> : null}
        </div>
      </div>
      {c.icon ? <Img src={libIcon(c.icon, P.icon_base)} style={{ position: 'absolute', left: 836, top: top + 21 + photoH - 84, width: 112, height: 112, objectFit: 'contain', filter: 'drop-shadow(0 12px 14px rgba(0,0,0,0.25))' }} /> : null}
      <Footer />
    </AbsoluteFill>
  );
};

/* ── last · which one ── */
const End: React.FC<{ p: StudioProps; P: P3Params; n: number; t: ReturnType<typeof theme> }> = ({ p, P, n, t }) => {
  const cs = P.categories.slice(0, 5);
  const pos: [number, number][] = [[146, 490], [414, 490], [683, 490], [281, 768], [551, 768]];
  const letters = cs.map((c) => c.letter);
  const ask = letters.length > 1 ? `${letters.slice(0, -1).join(', ')} or ${letters[letters.length - 1]}` : letters[0];
  return (
    <AbsoluteFill style={{ fontFamily: t.sans, color: '#fff' }}>
      <Bg src={asset('p3/bg-end.jpg')} />
      <Logo p={p} />
      <PageNo i={n} n={n} />
      <div style={{ position: 'absolute', top: 166, left: 0, right: 0, textAlign: 'center', textShadow: '0 2px 18px rgba(0,30,70,0.25)' }}>
        <div style={{ fontSize: 86, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1 }}>Which one are</div>
        <div style={{ fontFamily: t.display, fontStyle: 'italic', fontWeight: 700, fontSize: 104, letterSpacing: -1.5, lineHeight: 1.08 }}>you going to?</div>
        <div style={{ fontSize: 27, marginTop: 6 }}>Tell us {ask} in the comments</div>
      </div>
      {cs.map((c, k) => (
        <div key={c.letter} style={{ position: 'absolute', left: pos[k][0], top: pos[k][1], width: 252, height: 252, borderRadius: 20, background: '#fff', padding: 10, boxSizing: 'border-box', boxShadow: '0 16px 36px rgba(0,0,0,0.25)' }}>
          <div style={{ width: '100%', height: 178, borderRadius: 13, overflow: 'hidden' }}>
            <Img src={c.photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ marginTop: 14, marginLeft: 8, fontSize: 21, fontWeight: 600, color: t.ink }}>
            <span style={{ color: RED, fontWeight: 700, marginRight: 8 }}>{c.letter}</span>{c.short}
          </div>
        </div>
      ))}
      <Footer last endLabel={`${P.month} · ${P.city ?? 'İstanbul'}`} />
    </AbsoluteFill>
  );
};

export const P3_SLIDES_DEFAULT = 7;

export const P3_ThisMonth: React.FC<StudioProps & { slide?: number }> = ({ slide = 1, ...p }) => {
  const t = theme(p.brand);
  const P = p.params as unknown as P3Params;
  const cats = (P?.categories ?? []).slice(0, 5);
  const n = cats.length + 2;
  if (slide <= 1) return <Cover p={p} P={{ ...P, categories: cats }} n={n} t={t} />;
  if (slide >= n) return <End p={p} P={{ ...P, categories: cats }} n={n} t={t} />;
  return <Category p={p} P={P} c={cats[slide - 2]} i={slide} n={n} t={t} />;
};

void MONTHS3;
