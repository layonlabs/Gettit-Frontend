export enum ShopStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const REGISTER_STEPS = [
  { key: 'shop', label: 'Shop' },
  { key: 'location', label: 'Location' },
  { key: 'hours', label: 'Hours' },
  { key: 'you', label: 'You' },
] as const;

export const LOST_DRAFT_CODES = ['DRAFT_EXISTS', 'NOT_DRAFT', 'SHOP_NOT_FOUND'];

export const EMAIL_TAKEN_CODE = 'EMAIL_TAKEN';

export const SHOP_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const REGISTER_ERRORS = {
  shopName: "Please enter your shop's name.",
  location: "Please add your shop's location.",
  addressLine1: 'Please enter your shop number or building.',
  area: 'Please enter the area.',
  pincode: 'Enter a 6‑digit PIN code.',
  city: 'Please enter the city.',
  state: 'Please choose the state.',
  closesAt: "Opening and closing times can't be the same.",
  closedDays: 'Please keep at least one day open.',
  ownerName: 'Please enter your name.',
  email: 'Please enter a valid email address.',
  hasAgreed: 'Please tick this box to register.',
} as const;

export const LOCATION_ERRORS = {
  mapsLink: 'Please paste a Google Maps link.',
  blocked: 'Location is turned off for this site. Allow it in your browser, or paste a Google Maps link.',
  notFound: "We couldn't find your exact spot. Try again, or paste a Google Maps link.",
} as const;

export const PHOTO_ERRORS = {
  type: 'Please choose a JPG, PNG or WebP picture.',
  unreadable: "We couldn't open that picture. Please try another one.",
} as const;

export const USUAL_OPEN_HOURS = { min: 2, max: 15 };
