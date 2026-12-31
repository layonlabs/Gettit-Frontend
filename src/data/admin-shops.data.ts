import { Check, Clock, CreditCard, Send, Store, TriangleAlert, X, type LucideIcon } from 'lucide-react';
import { CHANGES_TAB, ShopEventKind, ShopStatus } from '@/constants/shop.constants';
import type { AdminShopTab, QuickReason } from '@/types/admin-shop.types';

export const ADMIN_STATUS_TEXT: Record<ShopStatus, { label: string; dot: string; timeLabel: string; empty: string }> = {
  [ShopStatus.PENDING]: { label: 'Waiting', dot: 'bg-scene-accent', timeLabel: 'Waiting for', empty: 'New shops will show up here as soon as they register.' },
  [ShopStatus.APPROVED]: { label: 'Approved', dot: 'bg-success', timeLabel: 'Approved on', empty: 'Shops you approve will be listed here.' },
  [ShopStatus.REJECTED]: { label: 'Rejected', dot: 'bg-destructive', timeLabel: 'Rejected on', empty: 'Shops you reject will be listed here until the owner fixes them.' },
};

const PAST_MARK = 'bg-secondary text-secondary-foreground';

export const SHOP_EVENTS: Record<ShopEventKind, { title: string; text?: string; icon: LucideIcon; mark: string }> = {
  [ShopEventKind.STARTED]: { title: 'Registration started', icon: Store, mark: PAST_MARK },
  [ShopEventKind.SENT]: { title: 'Submitted for approval', icon: Send, mark: PAST_MARK },
  [ShopEventKind.SENT_AGAIN]: { title: 'Submitted again after the rejection', icon: Send, mark: PAST_MARK },
  [ShopEventKind.REJECTED]: { title: 'Rejected', icon: X, mark: 'bg-destructive text-destructive-foreground' },
  [ShopEventKind.APPROVED]: { title: 'Approved', icon: Check, mark: 'bg-success text-success-foreground' },
  [ShopEventKind.WAITING]: { title: 'Waiting for approval', text: 'Check the details, then approve or reject this shop.', icon: Clock, mark: 'bg-scene-accent text-scene-ink' },
};

export const ADMIN_SHOP_TABS: { key: AdminShopTab; label: string; empty: string }[] = [
  { key: ShopStatus.PENDING, label: 'New shops', empty: ADMIN_STATUS_TEXT[ShopStatus.PENDING].empty },
  { key: CHANGES_TAB, label: 'Changes', empty: 'When a shop asks for a new name or address, it will show up here.' },
  { key: ShopStatus.APPROVED, label: 'Approved', empty: ADMIN_STATUS_TEXT[ShopStatus.APPROVED].empty },
  { key: ShopStatus.REJECTED, label: 'Rejected', empty: ADMIN_STATUS_TEXT[ShopStatus.REJECTED].empty },
];

export const APPROVAL_NOTES = [
  { icon: CreditCard, text: 'The shop owner can set up payments next.' },
  { icon: TriangleAlert, text: "You can't undo this yet." },
];

export const QUICK_REASONS: QuickReason[] = [
  { label: 'Wrong place on the map', reason: "The map shows the wrong place. Please open the map and move the pin to your shop's door." },
  { label: "Shop name doesn't match", reason: "The shop name doesn't match your name board. Please correct it." },
  { label: 'Address not complete', reason: "The address isn't complete. Please add your shop number or building." },
  { label: 'Phone not answered', reason: "We called your shop's number, but nobody answered. Please check the number." },
];

export const NAME_REASONS: QuickReason[] = [
  { label: "Doesn't match the board", reason: "The new name doesn't match your shop board. Please check it." },
  { label: 'No photo of the board', reason: 'Please add a photo of your shop board with the new name, then send it again.' },
  { label: 'Same name nearby', reason: 'Another shop near you already uses this name. Please send a different one.' },
];

export const ADDRESS_REASONS: QuickReason[] = [
  { label: 'Pin is in the wrong place', reason: "The pin is not at this address. Please move it to your shop's door." },
  { label: 'Address not complete', reason: "The address isn't complete. Please add your shop number or building." },
  { label: 'Phone not answered', reason: "We called your shop's number, but nobody answered. Please check the number." },
];
