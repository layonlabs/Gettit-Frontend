import { Clock, Mail, MapPin } from 'lucide-react';
import { ShopStatus } from '@/constants/shop.constants';
import type { ShopLocation } from '@/types/shop.types';

export const KEEP_READY = [
  { icon: MapPin, text: 'Shop address' },
  { icon: Clock, text: 'Opening hours' },
  { icon: Mail, text: 'Your email' },
];

export const REGISTER_STEP_TITLES = [
  { title: 'Tell us about your shop', text: 'This is what customers will see.' },
  { title: 'Where is your shop?', text: 'We use this to show you to people nearby.' },
  { title: 'When are you open?', text: 'Customers can order only during these hours. You can change them anytime.' },
  { title: 'Last step, about you', text: "Customers don't see your email or phone number." },
];

export const LOCATION_SOURCE_TEXT: Record<ShopLocation['source'], string> = {
  map: 'The spot you chose on the map',
  device: 'From your current location',
  link: 'From your Google Maps link',
  saved: 'The spot you saved',
};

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
