import { Store, Tags } from 'lucide-react';
import { ADMIN_PATHS } from '@/constants/paths.constants';

export const ADMIN_PAGES = [
  { label: 'Shops', icon: Store, href: ADMIN_PATHS.shops },
  { label: 'Products', icon: Tags, href: ADMIN_PATHS.products },
];
