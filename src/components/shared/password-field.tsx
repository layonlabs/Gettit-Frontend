'use client';

import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useState } from 'react';
import { TextField } from './text-field';

type PasswordFieldProps = Omit<React.ComponentProps<typeof TextField>, 'type' | 'icon' | 'action'>;

export function PasswordField(props: PasswordFieldProps) {
  const [isShown, setIsShown] = useState(false);
  const Icon = isShown ? EyeOff : Eye;

  return (
    <TextField
      type={isShown ? 'text' : 'password'}
      icon={LockKeyhole}
      autoCapitalize="none"
      spellCheck={false}
      action={
        <button
          type="button"
          aria-label={isShown ? 'Hide password' : 'Show password'}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setIsShown(!isShown)}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring"
        >
          <Icon aria-hidden="true" className="size-5" />
        </button>
      }
      {...props}
    />
  );
}
