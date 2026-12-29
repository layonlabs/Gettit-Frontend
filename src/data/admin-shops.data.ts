import { CreditCard, TriangleAlert } from 'lucide-react';
import { ShopStatus } from '@/constants/shop.constants';

export const ADMIN_STATUS_TEXT: Record<ShopStatus, { label: string; dot: string; timeLabel: string; empty: string }> = {
  [ShopStatus.PENDING]: { label: 'Waiting', dot: 'bg-scene-accent', timeLabel: 'Waiting for', empty: 'New shops will show up here as soon as they register.' },
  [ShopStatus.APPROVED]: { label: 'Approved', dot: 'bg-success', timeLabel: 'Approved on', empty: 'Shops you approve will be listed here.' },
  [ShopStatus.REJECTED]: { label: 'Rejected', dot: 'bg-destructive', timeLabel: 'Rejected on', empty: 'Shops you reject will be listed here until the owner fixes them.' },
};

export const ADMIN_SHOP_TABS = [ShopStatus.PENDING, ShopStatus.APPROVED, ShopStatus.REJECTED];

export const APPROVAL_NOTES = [
  { icon: CreditCard, text: 'The shop owner can set up payments next.' },
  { icon: TriangleAlert, text: "You can't undo this yet." },
];

export const QUICK_REASONS = [
  { label: 'Wrong place on the map', reason: "The map shows the wrong place. Please open the map and move the pin to your shop's door." },
  { label: "Shop name doesn't match", reason: "The shop name doesn't match your name board. Please correct it." },
  { label: 'Address not complete', reason: "The address isn't complete. Please add your shop number or building." },
  { label: 'Phone not answered', reason: "We called your shop's number, but nobody answered. Please check the number." },
];
