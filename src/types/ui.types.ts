import type { LucideIcon } from 'lucide-react';

export type ButtonVariant = 'primary' | 'outline' | 'danger' | 'link';

export interface MenuAction {
  label: string;
  icon: LucideIcon;
  isDanger?: boolean;
  confirm?: { question: string; yes: string; no: string };
  onSelect: () => void;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface FieldState {
  id: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

export interface Breadcrumb {
  label: string;
  href: string;
  icon?: LucideIcon;
}

export interface PageSeo {
  title: string;
  description: string;
  path: string;
}
