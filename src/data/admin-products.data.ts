import { EyeOff, RotateCcw, Save } from 'lucide-react';

export const OPTION_TEXT: Record<string, { add: string; example: string; hint?: string } | undefined> = {
  'Paper size': { add: 'Add paper size', example: 'e.g. Legal' },
  Colour: { add: 'Add colour', example: 'e.g. Light colour' },
  Sides: { add: 'Add sides', example: 'e.g. Booklet' },
  Type: { add: 'Add binding type', example: 'e.g. Wiro', hint: 'How the pages are held together' },
  Size: { add: 'Add size', example: 'e.g. A5' },
  Finish: { add: 'Add finish', example: 'e.g. Satin' },
};

export const OTHER_CHOICE_EXAMPLE = 'e.g. Large';

export const TURN_OFF_NOTES = [
  { icon: EyeOff, text: 'Every shop stops offering it right away.' },
  { icon: Save, text: 'The prices shops typed stay saved.' },
  { icon: RotateCcw, text: 'You can turn it on again at any time.' },
];
