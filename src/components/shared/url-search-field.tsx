'use client';

import { Search, X } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { Spinner } from '@/components/ui/spinner';

const WAIT_MS = 300;
const PARAM = 'search';

interface UrlSearchFieldProps {
  label: string;
  placeholder: string;
  maxLength: number;
}

export function UrlSearchField({ label, placeholder, maxLength }: UrlSearchFieldProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [text, setText] = useState(params.get(PARAM) ?? '');
  const [isSearching, startSearch] = useTransition();
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function search(value: string) {
    clearTimeout(timer.current);
    const next = new URLSearchParams(window.location.search);
    if (value.trim()) next.set(PARAM, value.trim());
    else next.delete(PARAM);
    startSearch(() => router.replace(`${pathname}?${next}`, { scroll: false }));
  }

  function change(value: string) {
    setText(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => search(value), WAIT_MS);
  }

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        search(text);
      }}
      className="flex h-11 items-center rounded-md border border-input bg-card text-card-foreground focus-within:border-ring focus-within:ring-2 focus-within:ring-ring"
    >
      {isSearching ? <Spinner className="ml-3.5 size-4.5 shrink-0" /> : <Search aria-hidden="true" className="ml-3.5 size-4.5 shrink-0 text-muted-foreground" />}
      <input
        ref={input}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        aria-label={label}
        placeholder={placeholder}
        maxLength={maxLength}
        value={text}
        onChange={(event) => change(event.target.value)}
        className="h-full min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-muted-foreground"
      />
      {text && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setText('');
            search('');
            input.current?.focus();
          }}
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring"
        >
          <X aria-hidden="true" className="size-4.5" />
        </button>
      )}
    </form>
  );
}
