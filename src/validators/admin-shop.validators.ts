import { REASON_ERROR } from '@/constants/shop.constants';
import { cleanText } from './shared.validators';

export const reasonSchema = cleanText(REASON_ERROR);
