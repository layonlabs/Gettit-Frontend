import { LayoutDashboard, Settings, Store, Tags } from 'lucide-react';
import { SHOP_PATHS } from '@/constants/paths.constants';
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
  [ShopStatus.APPROVED]: { label: 'Approved', dot: 'bg-success', note: 'See products and prices', title: 'Almost ready for customers' },
  [ShopStatus.REJECTED]: { label: 'Needs a fix', dot: 'bg-destructive', note: 'See what to fix', title: 'Your shop needs a fix' },
};

const SETUP_WAITING = { line: 'border-border', circle: 'border border-input text-muted-foreground' };

export const SETUP_LOOKS: Record<SetupState, { line: string; circle: string }> = {
  [SetupState.DONE]: { line: 'border-success', circle: 'bg-success text-success-foreground' },
  [SetupState.CHECKING]: { line: 'border-scene-accent', circle: 'bg-scene-accent text-scene-ink' },
  [SetupState.NEEDS_FIX]: { line: 'border-destructive', circle: 'bg-destructive text-destructive-foreground' },
  [SetupState.TO_DO]: { line: 'border-scene-accent', circle: 'bg-scene-accent text-scene-ink' },
  [SetupState.AFTER_APPROVAL]: SETUP_WAITING,
  [SetupState.COMING_SOON]: SETUP_WAITING,
};

const ADD_PRICES = { state: SetupState.TO_DO, text: 'Do this now.' };

const PAYMENTS_LATER = { state: SetupState.AFTER_APPROVAL, text: 'PAN and bank account. Opens after approval.' };

export const SHOP_SETUP: { title: string; states: Record<ShopStatus, { state: SetupState; text: string }> }[] = [
  {
    title: 'Shop check',
    states: {
      [ShopStatus.PENDING]: { state: SetupState.CHECKING, text: "We're checking that your shop is real." },
      [ShopStatus.REJECTED]: { state: SetupState.NEEDS_FIX, text: 'Needs a fix.' },
      [ShopStatus.APPROVED]: { state: SetupState.DONE, text: 'Done. Your shop is approved.' },
    },
  },
  {
    title: 'Prices',
    states: {
      [ShopStatus.PENDING]: ADD_PRICES,
      [ShopStatus.REJECTED]: { state: SetupState.TO_DO, text: 'You can add them now too.' },
      [ShopStatus.APPROVED]: ADD_PRICES,
    },
  },
  {
    title: 'Payments',
    states: {
      [ShopStatus.PENDING]: PAYMENTS_LATER,
      [ShopStatus.REJECTED]: PAYMENTS_LATER,
      [ShopStatus.APPROVED]: { state: SetupState.COMING_SOON, text: 'PAN and bank account. Opens soon.' },
    },
  },
];

export const SHOP_LIST_TAB = { label: 'Your shops', icon: Store, href: SHOP_PATHS.shops };

export const ACCOUNT_TABS = [SHOP_LIST_TAB, { label: 'Settings', icon: Settings, href: SHOP_PATHS.settings }];

export const SHOP_TABS = [
  { label: 'Overview', icon: LayoutDashboard, path: '' },
  { label: 'Products', icon: Tags, path: '/products' },
  { label: 'My shop', icon: Store, path: '/details' },
];

export const CHANGE_STEPS = ['You send it', 'We check it', 'It changes'];
