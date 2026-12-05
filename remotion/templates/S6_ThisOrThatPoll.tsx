/**
 * S6 · This or That — poll story  (still image, 1080×1920)
 * Target: district or city. Two stays of TWO DIFFERENT TYPES side by side, equally lit:
 *   left = params.pair[0] (default apartment), right = params.pair[1] (default hotel).
 *   Pairs we use: apartment vs hotel · cabin vs villa · resort vs villa.
 * Hotel / resort / aparthotel cards show the PROPERTY name (the hotel) above the room name.
 * A clean empty band is kept for the Instagram POLL sticker (added by hand when posting):
 *   POLL_Y…POLL_Y+POLL_H, centred, nothing drawn there.
 * White canvas (Rajab, 2 Dec 2026). Type (icon + name) sits under each card.
 */
import React from 'react';
import { AbsoluteFill, Img } from 'remotion';
import type { StudioProps, UnitProps } from '../shared/types';
import { Arch, theme } from '../shared/brand';
import { libIcon } from '../shared/libraryIcons';
import { AppleMark, PlayMark } from '../shared/storeBadges';

const APP_ICON = 'https://djtpksherrayzxmunvkv.supabase.co/storage/v1/object/public/logos/stay_appicon_coral_on_white.png';

/* ── poll sticker slot ──
 * Measured on Instagram (Dec 2026, Rajab's screenshot): the poll sticker with two stacked options
 * is 662×330 on a 1188-wide phone story → ≈ 600×300 on our 1080×1920 canvas.
 * We keep 680 × 340 free (a little margin to move or enlarge it). */
export const POLL_Y = 1236;
export const POLL_H = 340;
const POLL_W = 680;

const CARD_W = 470;
const GAP = 34;
const CARD_X = [(1080 - CARD_W * 2 - GAP) / 2, (1080 - CARD_W * 2 - GAP) / 2 + CARD_W + GAP];
const CARD_Y = 440;
const PHOTO_H = 470;

const archPath = (cx: number, top: number, half: number, bottom: number) =>
  `M ${cx - half} ${bottom} V ${top + half} A ${half} ${half} 0 0 1 ${cx + half} ${top + half} V ${bottom}`;

const HOTEL_LIKE = ['hotel', 'resort', 'aparthotel'];
const TYPE_LABEL: Record<string, string> = {
  apartment: 'Apartment', hotel: 'Hotel', resort: 'Resort', aparthotel: 'Aparthotel',
  villa: 'Villa', cabin: 'Cabin', bungalow: 'Bungalow', cottage: 'Cottage',
};

const TYPE_ICON: Record<string, string> = {
  // apartment = the unit itself (room cutaway), not the building
  apartment: 'studio-room', hotel: 'hotel-building', resort: 'palm-sun-lounger', aparthotel: 'apartment-hotel',
  villa: 'white-villa', cabin: 'a-frame-cabin', bungalow: 'cottage', cottage: 'cottage',
};

const tidy = (s: string, max = 30) => {
  let t = (s ?? '').replace(/\s+[-–|]\s*[0-9]+[-\s]?[A-Z]{1,3}\s*$/u, '').trim();
  if (t === t.toUpperCase()) t = t.toLowerCase().replace(/\b\p{L}/gu, (c) => c.toUpperCase());
  if (t.length <= max) return t;
  const w = t.split(/\s+/); let r = '';
  for (const x of w) { if ((r + ' ' + x).trim().length > max) break; r = (r + ' ' + x).trim(); }
  return r.replace(/\s+(in|with|and|of|the|a|for|&)$/i, '');
};

const Card: React.FC<{ u: UnitProps; letter: 'A' | 'B'; x: number; t: ReturnType<typeof theme>; kind: string; iconBase?: string; labelOverride?: string; iconOverride?: string; place?: string; hidePrice?: boolean }> = ({ u, letter, x, t, kind, iconBase, labelOverride, iconOverride, place, hidePrice }) => {
  const any = u as any;
  const ptype = (any.property_type as string | undefined) ?? kind;
  const hotelLike = HOTEL_LIKE.includes(ptype);
  const title = hotelLike && any.property_name ? tidy(any.property_name, 26) : tidy(u.name ?? u.title, 26);
  const sub = hotelLike ? tidy(u.name ?? u.title, 32) : null;
  const facts = [
    u.specs?.bedrooms ? `${u.specs.bedrooms} bedroom${Number(u.specs.bedrooms) > 1 ? 's' : ''}` : null,
    u.specs?.guests ? `${u.specs.guests} guests` : null,
  ].filter(Boolean).join(' · ');
  const label = labelOverride ?? TYPE_LABEL[kind] ?? (kind ? kind[0].toUpperCase() + kind.slice(1) : '');
  const R = CARD_W / 2;

  return (
    <div style={{ position: 'absolute', left: x, top: CARD_Y, width: CARD_W }}>
      {/* photo in the Homesta arch */}
      <div style={{
        position: 'relative', width: CARD_W, height: PHOTO_H, overflow: 'hidden',
        borderTopLeftRadius: R, borderTopRightRadius: R, borderBottomLeftRadius: 0, borderBottomRightRadius: 0,
        
      }}>
        <Img src={u.photos[0]?.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* white panel */}
      <div style={{ background: '#fff', borderBottomLeftRadius: 34, borderBottomRightRadius: 34, padding: '24px 28px 26px', height: 200, boxSizing: 'border-box', border: '2px solid #EFEAE6', borderTop: 'none' }}>
        <div style={{ fontSize: title.length > 20 ? 27 : 30, fontWeight: 600, color: t.ink, lineHeight: 1.12, letterSpacing: -0.4 }}>{title}</div>
        {sub ? <div style={{ fontSize: 20, fontWeight: 400, color: t.mute, marginTop: 6, lineHeight: 1.2 }}>{sub}</div> : null}
        <div style={{ fontSize: 20, color: t.mute, marginTop: 10 }}>{facts}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 14 }}>
          {place ? <span style={{ fontFamily: t.display, fontStyle: 'italic', fontWeight: 700, fontSize: 30, color: t.primary }}>{place}</span> : null}
          {!hidePrice && u.price_from_usd ? (
            <>
              <span style={{ fontSize: 20, color: t.mute }}>from</span>
              <span style={{ fontSize: 36, fontWeight: 700, color: t.primary, letterSpacing: -0.5 }}>${Math.round(u.price_from_usd)}</span>
              <span style={{ fontSize: 20, fontWeight: 300, color: t.mute }}>/ night</span>
            </>
          ) : null}
        </div>
      </div>

      {/* type, under the card: library icon + name */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 22 }}>
        <Img src={libIcon(iconOverride ?? TYPE_ICON[kind] ?? 'studio-room', iconBase)} style={{ width: 76, height: 76, objectFit: 'contain' }} />
        <span style={{ fontSize: 38, fontWeight: 700, color: t.ink, letterSpacing: -0.5 }}>{label}</span>
      </div>

      {/* A / B badge on the arch */}
      <div style={{
        position: 'absolute', top: -34, left: CARD_W / 2 - 34, width: 68, height: 68, borderRadius: 999, background: t.primary,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 700, color: '#fff',
        border: '5px solid #fff', boxShadow: '0 8px 20px rgba(14,14,16,0.18)',
      }}>{letter}</div>
    </div>
  );
};

export const S6_ThisOrThatPoll: React.FC<StudioProps> = (p) => {
  const t = theme(p.brand);
  const pair = ((p.params as any)?.pair as string[] | undefined) ?? ['apartment', 'hotel'];
  const units = (p.units ?? []).slice(0, 2);
  const place = p.district?.name ?? p.city?.name ?? units[0]?.district ?? units[0]?.city ?? '';
  const showGuide = !!(p.params as any)?.show_poll_guide; // preview only
  const pa = (p.params ?? {}) as any;
  const headline = pa.headline as string | undefined;          // e.g. "Lake cabin or cave house?"
  const labels = (pa.labels as string[] | undefined) ?? [];      // e.g. ["Lake cabin", "Cave house"]
  const icons = (pa.icons as string[] | undefined) ?? [];
  const places = (pa.places as string[] | undefined) ?? [];      // one place per card when the two stays are in different cities
  const perPlace = places.length > 0;
  const hidePrice = !!pa.hide_price;

  return (
    <AbsoluteFill style={{ background: '#FFFFFF', fontFamily: t.sans, color: t.ink }}>
      {/* arch, top-left */}
      <div style={{ position: 'absolute', top: 150, left: 80 }}>
        <Arch b={p.brand} size={66} />
      </div>

      {/* header */}
      <div style={{ position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <div style={{ padding: '9px 26px', borderRadius: 999, background: t.primary }}>
          <span style={{ fontSize: 26, fontWeight: 600, color: '#fff', letterSpacing: 2, textTransform: 'uppercase' }}>This or that</span>
        </div>
        {headline ? (
          <div style={{ fontSize: 56, lineHeight: 1, letterSpacing: -1, fontWeight: 700 }}>{headline}</div>
        ) : (
          <div style={{ fontSize: 56, lineHeight: 1, letterSpacing: -1 }}>
            <span style={{ fontWeight: 700 }}>Which one </span><span style={{ fontWeight: 300 }}>would you book?</span>
          </div>
        )}
        {place && !perPlace ? <div style={{ fontFamily: t.display, fontStyle: 'italic', fontWeight: 700, fontSize: 46, lineHeight: 1, color: t.primary }}>{place}</div> : null}
      </div>

      {units[0] ? <Card u={units[0]} letter="A" x={CARD_X[0]} t={t} kind={pair[0]} iconBase={(p.params as any)?.icon_base} labelOverride={labels[0]} iconOverride={icons[0]} place={places[0]} hidePrice={hidePrice} /> : null}
      {units[1] ? <Card u={units[1]} letter="B" x={CARD_X[1]} t={t} kind={pair[1]} iconBase={(p.params as any)?.icon_base} labelOverride={labels[1]} iconOverride={icons[1]} place={places[1]} hidePrice={hidePrice} /> : null}

      {/* poll sticker slot: intentionally empty */}
      {showGuide ? (
        <div style={{ position: 'absolute', top: POLL_Y, left: (1080 - POLL_W) / 2, width: POLL_W, height: POLL_H, border: '3px dashed rgba(14,14,16,0.25)', borderRadius: 28 }} />
      ) : null}

      {/* footer, centred: "Download the" small + "Homesta app" · below: app icon next to the store marks (no domain) */}
      <div style={{ position: 'absolute', top: POLL_Y + POLL_H + 36, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, color: t.ink, lineHeight: 1 }}>
          <span style={{ fontSize: 22, fontWeight: 400, color: t.mute }}>Download the</span>
          <span style={{ fontSize: 32, fontWeight: 600 }}>Homesta app</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <Img src={((p.params as any)?.app_icon as string) || APP_ICON} style={{ width: 76, height: 76, borderRadius: 18, boxShadow: '0 6px 18px rgba(14,14,16,0.12)' }} />
          <AppleMark size={34} />
          <PlayMark size={32} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
