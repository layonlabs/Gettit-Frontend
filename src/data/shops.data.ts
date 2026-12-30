import { Banknote, Check, Circle, ClipboardList, Clock, LayoutDashboard, Lock, Store, Tags, TriangleAlert, type LucideIcon } from 'lucide-react';
import { RegisterStep, SetupState, ShopStatus } from '@/constants/shop.constants';

export const REGISTER_STEP_TITLES = [
  { title: 'Tell us about your shop', text: 'Takes about 3 minutes. Each step is saved, so you can stop and finish later.' },
  { title: 'Where is your shop?', text: "Find it on the map, and we'll fill in the address." },
  { title: 'When are you open?', text: 'Customers can order only during these hours. You can change them anytime.' },
  { title: 'Is everything right?', text: "You can't change these while we check your shop." },
];

export const UNFINISHED_STEPS = {
  [RegisterStep.SHOP]: { text: 'Your shop name and phone', action: 'Add your shop' },
  [RegisterStep.LOCATION]: { text: 'Where customers will find you', action: 'Add your location' },
  [RegisterStep.HOURS]: { text: 'When customers can order', action: 'Add opening hours' },
  [RegisterStep.CONFIRM]: { text: 'See your details and agree to the terms', action: 'Confirm and register' },
};

export const ADDRESS_TITLE = { title: "What's your shop's address?", text: 'Add your shop number, and check that the rest is right.' };

export const FIX_TITLE = { title: 'Fix and send again', text: "Change what's wrong, then send it. We'll check your shop again." };

export const SHOP_STATUS_TEXT: Record<ShopStatus, { label: string; dot: string; note: string; title: string }> = {
  [ShopStatus.PENDING]: { label: 'Checking', dot: 'bg-scene-accent', note: "We'll call you soon", title: "We're checking your shop" },
  [ShopStatus.APPROVED]: { label: 'Approved', dot: 'bg-success', note: 'See products and prices', title: 'Your shop is approved' },
  [ShopStatus.REJECTED]: { label: 'Needs a fix', dot: 'bg-destructive', note: 'See what to fix', title: 'Your shop needs a fix' },
};

const SETUP_WAITING = 'bg-secondary text-secondary-foreground';

export const SETUP_STATE_TEXT: Record<SetupState, { label: string; pill: string; icon: LucideIcon }> = {
  [SetupState.DONE]: { label: 'Done', pill: 'bg-success text-success-foreground', icon: Check },
  [SetupState.CHECKING]: { label: 'Checking', pill: 'bg-scene-accent text-scene-ink', icon: Clock },
  [SetupState.NEEDS_FIX]: { label: 'Needs a fix', pill: 'bg-destructive text-destructive-foreground', icon: TriangleAlert },
  [SetupState.TO_DO]: { label: 'To do', pill: SETUP_WAITING, icon: Circle },
  [SetupState.AFTER_APPROVAL]: { label: 'After approval', pill: SETUP_WAITING, icon: Lock },
  [SetupState.COMING_SOON]: { label: 'Coming soon', pill: SETUP_WAITING, icon: Clock },
};

export const SHOP_SETUP = [
  {
    title: 'Shop check',
    text: 'We make sure your shop is real.',
    icon: Store,
    states: { [ShopStatus.PENDING]: SetupState.CHECKING, [ShopStatus.REJECTED]: SetupState.NEEDS_FIX, [ShopStatus.APPROVED]: SetupState.DONE },
  },
  {
    title: 'Products',
    text: 'Choose what you offer and set your prices.',
    icon: Tags,
    states: { [ShopStatus.PENDING]: SetupState.TO_DO, [ShopStatus.REJECTED]: SetupState.TO_DO, [ShopStatus.APPROVED]: SetupState.TO_DO },
    path: '/products',
    action: { add: 'Add your prices', see: 'See your prices' },
  },
  {
    title: 'Payments',
    text: 'Add your PAN card and bank account.',
    icon: Banknote,
    states: { [ShopStatus.PENDING]: SetupState.AFTER_APPROVAL, [ShopStatus.REJECTED]: SetupState.AFTER_APPROVAL, [ShopStatus.APPROVED]: SetupState.COMING_SOON },
  },
];

export const SHOP_TABS = [
  { label: 'Overview', icon: LayoutDashboard, path: '' },
  { label: 'Products', icon: Tags, path: '/products' },
  { label: 'Details', icon: ClipboardList, path: '/details' },
];
