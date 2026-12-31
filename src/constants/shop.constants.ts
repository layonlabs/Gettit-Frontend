export enum ShopStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum ShopEventKind {
  STARTED = 'started',
  SENT = 'sent',
  SENT_AGAIN = 'sent-again',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  WAITING = 'waiting',
}

export enum SetupState {
  DONE = 'done',
  CHECKING = 'checking',
  NEEDS_FIX = 'needs-fix',
  TO_DO = 'to-do',
  AFTER_APPROVAL = 'after-approval',
  COMING_SOON = 'coming-soon',
}

export enum ShopMemberRole {
  OWNER = 'owner',
  STAFF = 'staff',
}

export enum RegisterStep {
  SHOP = 'shop',
  LOCATION = 'location',
  HOURS = 'hours',
  CONFIRM = 'confirm',
}

export enum ShopDraftStep {
  DETAILS = 'details',
  LOCATION = 'location',
  HOURS = 'hours',
}

export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const MONDAY_FIRST = [1, 2, 3, 4, 5, 6, 0];

export const REGISTER_STEPS = [
  { key: RegisterStep.SHOP, label: 'Shop' },
  { key: RegisterStep.LOCATION, label: 'Location' },
  { key: RegisterStep.HOURS, label: 'Hours' },
  { key: RegisterStep.CONFIRM, label: 'Confirm' },
];

const findStep = (step: RegisterStep) => REGISTER_STEPS.findIndex(({ key }) => key === step);

export const SHOP_STEP = findStep(RegisterStep.SHOP);

export const LOCATION_STEP = findStep(RegisterStep.LOCATION);

export const HOURS_STEP = findStep(RegisterStep.HOURS);

export const LEAVE_FORM_CODES = ['DRAFT_EXISTS', 'NOT_EDITABLE', 'SHOP_NOT_FOUND', 'OWNER_DETAILS_NEEDED'];

export const CHANGES_TAB = 'changes';

export const SHOP_CHANGED_CODE = 'SHOP_CHANGED';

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
  hasAgreed: 'Please tick this box to continue.',
} as const;

export const SAME_NAME_ERROR = "That's already your shop's name.";

export const LOCATION_ERRORS = {
  mapsLink: 'Please paste a Google Maps link.',
  blocked: 'Location is turned off for this site. Allow it in your browser, or paste a Google Maps link.',
  notFound: "We couldn't find your exact spot. Try again, or paste a Google Maps link.",
} as const;

export const REASON_MAX_LENGTH = 300;

export const SHOP_SEARCH_MAX_LENGTH = 80;

export const REASON_ERROR = 'Please write what the shop owner needs to fix.';

export const USUAL_OPEN_HOURS = { min: 2, max: 15 };

export const LATE_HOURS = 24;

export const SPECIAL_DAYS_AHEAD = 30;
