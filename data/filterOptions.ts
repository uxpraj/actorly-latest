// ─── Shared filter/option taxonomies ─────────────────────────────────────────
// Used by actor home (casting filters) and filmmaker search (actor filters)
// so both screens stay consistent.

export const ROLE_TYPE_OPTIONS = [
  'Lead', 'Villain', 'Police Officer', 'Lawyer', 'Doctor',
  'Teacher', 'Comedian', 'Parent', 'Soldier', 'Businessman',
].map((l) => ({ label: l, value: l }));

export const LANGUAGE_OPTIONS = [
  'Hindi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Marathi',
].map((l) => ({ label: l, value: l }));

export const PRODUCTION_TYPE_OPTIONS = [
  'Films', 'Web Series', 'OTT', 'Ad Films',
].map((l) => ({ label: l, value: l }));

export const GENDER_OPTIONS = [
  'Male', 'Female', 'Other',
].map((l) => ({ label: l, value: l }));

export const CITY_OPTIONS = [
  { label: 'All Cities', value: '' },
  ...['Mumbai', 'Chennai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Kolkata', 'Pune'].map((l) => ({ label: l, value: l })),
];

export const CITY_MULTI_OPTIONS = CITY_OPTIONS.filter((o) => o.value !== '');

export const EXPERIENCE_OPTIONS = [
  'Fresher', 'Some Experience', 'Experienced',
].map((l) => ({ label: l, value: l }));

// Screen-age brackets for chip-based filtering
export const SCREEN_AGE_OPTIONS = [
  { label: '10-20', value: '10-20', min: 10,  max: 20 },
  { label: '20-30', value: '20-30', min: 20,  max: 30 },
  { label: '30-50', value: '30-50', min: 30,  max: 50 },
  { label: '50+',   value: '50+',   min: 50,  max: 200 },
];
