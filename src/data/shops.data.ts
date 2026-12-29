import { Banknote, ClipboardList, IdCard, LayoutDashboard, Tags } from 'lucide-react';
import { RegisterStep, ShopStatus } from '@/constants/shop.constants';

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

export const SHOP_NEXT_STEPS = [
  { title: 'Registered', text: 'Your details are with us.' },
  { title: 'We check your shop', text: 'We call you to confirm the details.' },
  { title: 'Set up payments', text: 'Keep your PAN and bank details ready.' },
  { title: 'Start getting orders', text: 'Customers near you can find your shop.' },
];

export const SHOP_STATUS_TEXT: Record<ShopStatus, { label: string; dot: string; note: string; title: string }> = {
  [ShopStatus.PENDING]: { label: 'Checking', dot: 'bg-scene-accent', note: "We'll call you soon", title: "We're checking your shop" },
  [ShopStatus.APPROVED]: { label: 'Approved', dot: 'bg-success', note: 'Next: set up payments', title: 'Your shop is approved' },
  [ShopStatus.REJECTED]: { label: 'Needs a fix', dot: 'bg-destructive', note: 'See what to fix', title: 'Your shop needs a fix' },
};

export const SHOP_GET_READY = [
  { title: 'PAN card', icon: IdCard },
  { title: 'Bank account details', icon: Banknote },
  { title: 'Your printing prices', icon: Tags },
];

export const SHOP_TABS = [
  { label: 'Overview', icon: LayoutDashboard, path: '' },
  { label: 'Details', icon: ClipboardList, path: '/details' },
];
