import { CHOICE_NAME_ERROR } from '@/constants/product.constants';
import { cleanText } from './shared.validators';

export const choiceNameSchema = cleanText(CHOICE_NAME_ERROR);
