/**
 * S1 · New Listing  (still image · story 1080×1920 and post 1080×1350)
 * Target: unit (the newest published stay with good photos). Weekly.
 * Pure white canvas · app-style search pill "Just added + New stay on Homesta" · one big listing card
 * (real cover photo, place chip, name, specs, NEW tag) · domain at the bottom.
 * No price on purpose (prices change after posting).
 */
import React from 'react';
import { AbsoluteFill, Img, useVideoConfig } from 'remotion';
import type { StudioProps } from '../shared/types';
import { Arch, theme } from '../shared/brand';

/** "Forest World Sapanca - 1-B" → "Forest World Sapanca" (drops internal unit codes) */
const cleanName = (s: string) => {
  let t = (s ?? '').replace(/\s+[-–|]\s*[0-9]+[-\s]?[A-Z]{1,3}\s*$/u, '').trim();
  if (t === t.toUpperCase()) t = t.toLowerCase().replace(/\b\p{L}/gu, (c) => c.toUpperCase());
  return t;
};

/** official 3D icon library (bucket brand-assets/icons) */
const ICON_BASE = 'https://djtpksherrayzxmunvkv.supabase.co/storage/v1/object/public/brand-assets/icons';

/** amenity key → library icon + short label, in the order we prefer to show them */
const AMENITY_ICONS: [string, string, string][] = [
  ['pool', 'swimming-pool', 'Pool'],
  ['sea_view', 'sea-view-window', 'Sea view'],
  ['wifi', 'wifi-router', 'Wi-Fi'],
  ['kitchen', 'cooking-pot', 'Kitchen'],
  ['air_conditioning', 'air-conditioner', 'A/C'],
  ['parking', 'parking-sign', 'Parking'],
  ['bbq', 'barbecue-grill', 'BBQ'],
  ['washing_machine', 'washing-machine', 'Washer'],
  ['heating', 'radiator', 'Heating'],
  ['balcony', 'balcony', 'Balcony'],
  ['gym', 'dumbbell', 'Gym'],
  ['tv', 'television', 'TV'],
  ['elevator', 'elevator', 'Elevator'],
  ['dishwasher', 'dishwasher', 'Dishwasher'],
  ['self_check_in', 'keypad-door-lock', 'Self check-in'],
  ['hot_water', 'water-heater', 'Hot water'],
  ['hair_dryer', 'hair-dryer', 'Hair dryer'],
  ['iron', 'steam-iron', 'Iron'],
];

/** the Homesta arch as an SVG path: legs down to `bottom`, round top at `top` */
const archPath = (cx: number, top: number, half: number, bottom: number) =>
  `M ${cx - half} ${bottom} V ${top + half} A ${half} ${half} 0 0 1 ${cx + half} ${top + half} V ${bottom}`;

/** big background arches in tones of the brand red (thin outlines on top, a wide darker band at the bottom) */
const ArchBackdrop: React.FC<{ h: number; story: boolean }> = ({ h, story }) => {
  const cx = 540;
  return (
    <svg width={1080} height={h} viewBox={`0 0 1080 ${h}`} style={{ position: 'absolute', inset: 0 }}>
      <path d={archPath(cx, story ? 70 : 20, story ? 690 : 640, h + 40)} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={3} />
      <path d={archPath(cx, story ? 190 : 120, story ? 570 : 520, h + 40)} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth={3} />
      <path d={archPath(cx, story ? 1240 : 860, story ? 620 : 560, h + 400)} fill="none" stroke="rgba(120,8,36,0.30)" strokeWidth={story ? 230 : 190} />
    </svg>
  );
};

export const S1_NewListing: React.FC<StudioProps> = (p) => {
  const { height } = useVideoConfig();
  const story = height > 1500;
  const t = theme(p.brand);
  const u = p.unit!;
  const name = cleanName((p.params as any)?.title ?? u.name ?? u.title);
  const place = u.district ? `${u.district}, ` : '';
  const city = u.city ?? '';
  const photo = u.photos[0]?.url;
  const amen = AMENITY_ICONS.filter(([k]) => (u.amenities ?? []).includes(k));
  const chipText = ((p.params as any)?.chip as string) || 'Just joined';
  const iconBase = ((p.params as any)?.icon_base as string) || ICON_BASE;
  const icon = (n: string) => `${iconBase}/${n}.png`;

  // geometry (narrow portrait card, white panel overlaps the photo with one big rounded corner)
  const CARD_W = story ? 620 : 520;
  const PHOTO_H = story ? 740 : 500;
  const OVERLAP = story ? 84 : 72;
  const PANEL_R = story ? 84 : 72;
  // header metrics → the card sits a fixed gap under the headline
  const HEAD_TOP = story ? 140 : 90;
  const ICON = story ? 120 : 84;
  const HEAD_FS = story ? 54 : 40;
  const CHIP_H = story ? 48 : 40;
  const headBottom = HEAD_TOP + ICON + (story ? 26 : 16) * 2 + CHIP_H + HEAD_FS;
  const cardTop = headBottom + (story ? 76 : 44);

  // 6 cells: 3 specs + the best 3 amenities (fills with more amenities if a spec is missing)
  type Cell = { icon: string; big?: string | number; label: string };
  const specCells: Cell[] = [
    u.specs.bedrooms ? { icon: 'double-bed', big: u.specs.bedrooms, label: Number(u.specs.bedrooms) === 1 ? 'bedroom' : 'bedrooms' } : null,
    u.specs.guests ? { icon: 'two-people', big: u.specs.guests, label: Number(u.specs.guests) === 1 ? 'guest' : 'guests' } : null,
    u.specs.baths ? { icon: 'bathtub', big: u.specs.baths, label: Number(u.specs.baths) === 1 ? 'bath' : 'baths' } : null,
  ].filter(Boolean) as Cell[];
  const cells: Cell[] = [...specCells, ...amen.map(([, ic, label]) => ({ icon: ic, label }))].slice(0, 6);

  const cell = (c: Cell, i: number) => (
    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
      <Img src={icon(c.icon)} style={{ width: 56, height: 56, objectFit: 'contain', flexShrink: 0 }} />
      {c.big != null ? (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{ fontSize: 28, fontWeight: 600, color: t.ink }}>{c.big}</span>
          <span style={{ fontSize: 18, fontWeight: 400, color: t.mute, marginTop: 5 }}>{c.label}</span>
        </div>
      ) : (
        <span style={{ fontSize: 21, fontWeight: 500, color: t.ink, lineHeight: 1.1 }}>{c.label}</span>
      )}
    </div>
  );

  return (
    <AbsoluteFill style={{ background: t.primary, fontFamily: t.sans, color: t.ink }}>
      <ArchBackdrop h={height} story={story} />
      {/* the arch alone, top-left (vertically centred on the celebration icon) */}
      <div style={{ position: 'absolute', top: story ? 164 : 106, left: story ? 80 : 56 }}>
        <Arch b={p.brand} size={story ? 74 : 58} color="#FFFFFF" />
      </div>

      {/* header: icon → chip → line, one even rhythm */}
      <div style={{ position: 'absolute', top: HEAD_TOP, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: story ? 26 : 16 }}>
        <Img src={icon('party-popper')} style={{ width: ICON, height: ICON, objectFit: 'contain' }} />
        <div style={{ padding: story ? '9px 26px' : '7px 22px', borderRadius: 999, background: '#fff', boxShadow: '0 8px 24px rgba(90,6,28,0.25)' }}>
          <span style={{ fontSize: story ? 26 : 22, fontWeight: 600, color: t.primary, letterSpacing: 2, textTransform: 'uppercase' }}>{chipText}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: story ? 14 : 10, color: '#fff', lineHeight: 1 }}>
          <span style={{ fontSize: HEAD_FS, letterSpacing: -1 }}>
            <span style={{ fontWeight: 700 }}>New stay </span><span style={{ fontWeight: 300 }}>on</span>
          </span>
          <span style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 500, fontSize: HEAD_FS + 2, letterSpacing: -0.5 }}>homesta</span>
        </div>
      </div>

      {/* listing card */}
      <div style={{
        position: 'absolute', top: cardTop, left: (1080 - CARD_W) / 2, width: CARD_W, borderRadius: 34, overflow: 'hidden',
        background: '#fff', boxShadow: '0 40px 90px rgba(90,6,28,0.35), 0 10px 30px rgba(90,6,28,0.18)',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: PHOTO_H }}>
          <Img src={photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{
          position: 'absolute', top: 30, left: 30, padding: '8px 18px', borderRadius: 999, background: '#D9F7E4',
          color: '#13804A', fontSize: 22, fontWeight: 700, letterSpacing: 3, boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
        }}>NEW</div>
        {/* place chip, tucked in the top-right corner of the photo */}
        <div style={{
          position: 'absolute', top: 34, right: 0, padding: '14px 34px 14px 30px', background: '#fff',
          borderTopLeftRadius: 999, borderBottomLeftRadius: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0,
          display: 'flex', alignItems: 'baseline', gap: 4,
        }}>
          {place ? <span style={{ fontSize: 28, fontWeight: 300, color: t.primary }}>{place}</span> : null}
          <span style={{ fontFamily: t.display, fontStyle: 'italic', fontWeight: 700, fontSize: 32, color: t.primary }}>{city}</span>
        </div>

        <div style={{
          position: 'relative', marginTop: PHOTO_H - OVERLAP, background: '#fff', borderTopLeftRadius: PANEL_R,
          padding: story ? '50px 46px 46px 50px' : '40px 38px 36px 42px',
        }}>
          <div style={{ fontSize: name.length > 22 ? 40 : 46, fontWeight: 300, color: t.primary, letterSpacing: -0.8, lineHeight: 1.08 }}>{name}</div>
          <div style={{ fontSize: 22, fontWeight: 400, color: t.mute, marginTop: 10 }}>{u.type}</div>

          <div style={{ height: 2, background: '#F1ECEE', margin: story ? '28px 0 28px' : '20px 0 20px' }} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', rowGap: story ? 26 : 18, columnGap: 8 }}>
            {cells.map(cell)}
          </div>
        </div>
      </div>

      {/* domain */}
      <div style={{ position: 'absolute', top: story ? 1600 : 1190, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ padding: '14px 44px', borderRadius: 999, border: '2px solid rgba(255,255,255,0.9)', fontSize: 30, color: '#fff' }}>
          <span style={{ fontWeight: 600 }}>{t.site.replace(/\.com$/, '')}</span>
          <span style={{ fontWeight: 300 }}>.com</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
