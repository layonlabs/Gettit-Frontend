import { UserRole } from '@/constants/auth.constants';

export const LOGIN_TITLES = {
  [UserRole.CUSTOMER]: 'Get it printed nearby',
  [UserRole.SHOP]: 'Get print orders nearby',
};

export const LOGIN_SCENE_TEXT = {
  [UserRole.CUSTOMER]: 'Upload a PDF. Collect it printed and bound.',
  [UserRole.SHOP]: 'New orders from people near your shop.',
};
