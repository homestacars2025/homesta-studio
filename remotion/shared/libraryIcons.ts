/**
 * Official Homesta 3D icon library (Supabase bucket brand-assets/icons, 1024px transparent PNGs).
 * Use these in every template instead of line icons.
 */
export const ICON_BASE = 'https://djtpksherrayzxmunvkv.supabase.co/storage/v1/object/public/brand-assets/icons';

export const libIcon = (name: string, base?: string) => `${(base || ICON_BASE).replace(/\/$/, '')}/${name}.png`;

/** amenity key → library icon + short label, in the order we prefer to show them */
export const AMENITY_ICONS: [string, string, string][] = [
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

export const pickLibraryAmenities = (keys: string[] = [], max = 6) =>
  AMENITY_ICONS.filter(([k]) => keys.includes(k)).slice(0, max).map(([key, icon, label]) => ({ key, icon, label }));
