import { ShopStatus } from '@/constants/shop.constants';
export const REGISTER_STEP_TITLES = [
  { title: 'Tell us about your shop', text: 'Takes about 3 minutes. Each step is saved, so you can stop and finish later.' },
  { title: 'Where is your shop?', text: "Find it on the map, and we'll fill in the address." },
  { title: 'When are you open?', text: 'Customers can order only during these hours. You can change them anytime.' },
  { title: 'Is everything right?', text: "You can't change these while we check your shop." },
];

export const UNFINISHED_STEPS = {
  shop: { text: 'Your shop name and phone', action: 'Add your shop' },
  location: { text: 'Where customers will find you', action: 'Add your location' },
  hours: { text: 'When customers can order', action: 'Add opening hours' },
  confirm: { text: 'See your details and agree to the terms', action: 'Confirm and register' },
};

export const ADDRESS_TITLE = { title: "What's your shop's address?", text: 'Add your shop number, and check that the rest is right.' };

export const SHOP_NEXT_STEPS = [
  { title: 'Registered', text: 'Your details are with us.' },
  { title: 'We check your shop', text: 'We call you and confirm the details.' },
  { title: 'Set up payments', text: 'Keep your PAN and bank details ready.' },
  { title: 'Start getting orders', text: 'Customers near you can find your shop.' },
];

export const SHOP_STATUS_TEXT: Record<ShopStatus, string> = {
  [ShopStatus.PENDING]: "We're checking this shop",
  [ShopStatus.APPROVED]: 'Approved',
  [ShopStatus.REJECTED]: 'Not approved',
};
