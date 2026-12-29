'use client';

import { CircleCheck, Link2, MapPin, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { FieldError } from '@/components/shared/field-error';
import { MapPicker } from '@/components/address/map-picker';
import { FieldLabel } from '@/components/shared/field-label';
import { Button } from '@/components/ui/button';
import { GOOGLE_MAPS_LINK_PATTERN } from '@/constants/patterns.constants';
import { LOCATION_ERRORS } from '@/constants/shop.constants';
import { shopsApi } from '@/lib/api/shops.api';
import { findMyLocation } from '@/lib/location.utils';
import type { AddressParts } from '@/types/address.types';
import type { Coordinates } from '@/types/shop.types';

function RoundIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-scene-sky">
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}

interface ChoiceProps extends React.ComponentProps<'button'> {
  icon: LucideIcon;
  title: string;
  text: string;
  isSelected: boolean;
  hasError: boolean;
}

function Choice({ icon, title, text, isSelected, hasError, ...props }: ChoiceProps) {
  const border = hasError ? 'border-destructive' : isSelected ? 'border-primary ring-1 ring-primary' : 'border-input';
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      className={`flex cursor-pointer flex-col rounded-md border bg-card p-3.5 text-left outline-offset-2 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default ${border}`}
      {...props}
    >
      <RoundIcon icon={icon} />
      <span className="mt-2.5 font-semibold">{title}</span>
      <span className="text-sm text-muted-foreground">{text}</span>
    </button>
  );
}

interface LocationPickerProps {
  location: Coordinates | null;
  error?: string;
  onChange: (location: Coordinates | null, address?: Partial<AddressParts>) => void;
}

export function LocationPicker({ location, error, onChange }: LocationPickerProps) {
  const [isFinding, setIsFinding] = useState(false);
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  const [isCheckingLink, setIsCheckingLink] = useState(false);
  const [link, setLink] = useState('');
  const [problem, setProblem] = useState('');
  const shownError = problem || error;

  async function useMyLocation() {
    setIsLinkOpen(false);
    setProblem('');
    setIsFinding(true);
    try {
      onChange(await findMyLocation());
    } catch (failure) {
      setProblem((failure as Error).message);
    } finally {
      setIsFinding(false);
    }
  }

  async function addLink() {
    if (isCheckingLink) return;
    const mapsLink = link.trim();
    if (!GOOGLE_MAPS_LINK_PATTERN.test(mapsLink)) return setProblem(LOCATION_ERRORS.mapsLink);
    setProblem('');
    setIsCheckingLink(true);
    try {
      onChange(await shopsApi.findMapsLink(mapsLink));
    } catch (failure) {
      setProblem((failure as Error).message);
    } finally {
      setIsCheckingLink(false);
    }
  }

  if (location) {
    return (
      <div className="flex h-12 items-center gap-2.5 rounded-md bg-muted pr-1.5 pl-3.5">
        <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-success" />
        <p className="flex-1 font-medium">Location added</p>
        <Button variant="link" aria-label="Change location" onClick={() => onChange(null)}>
          Change
        </Button>
      </div>
    );
  }

  const withoutMap = (
    <div>
      <FieldLabel id="location-label" isRequired>
        Shop location
      </FieldLabel>
      <div role="group" aria-labelledby="location-label" className="grid grid-cols-2 gap-2.5">
        <Choice
          id="location"
          icon={MapPin}
          title="I'm at the shop"
          text={isFinding ? 'Finding you…' : 'Use my current location'}
          isSelected={isFinding}
          hasError={!!shownError && !isLinkOpen}
          disabled={isFinding}
          onClick={useMyLocation}
        />
        <Choice
          icon={Link2}
          title="I'm not there now"
          text="Paste a Google Maps link"
          isSelected={isLinkOpen}
          hasError={!!shownError && !isLinkOpen}
          disabled={isFinding}
          onClick={() => {
            setProblem('');
            setIsLinkOpen(true);
          }}
        />
      </div>

      {isLinkOpen && (
        <div
          className={`mt-3 flex h-12 items-center rounded-md border bg-card pr-1.5 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring ${shownError ? 'border-destructive ring-1 ring-destructive' : 'border-input'}`}
        >
          <input
            type="url"
            autoFocus
            aria-label="Google Maps link"
            aria-invalid={!!shownError}
            aria-describedby={shownError ? 'location-error' : 'location-hint'}
            placeholder="Paste your Google Maps link"
            value={link}
            onChange={(event) => {
              setLink(event.target.value);
              setProblem('');
            }}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return;
              event.preventDefault();
              void addLink();
            }}
            className="h-full min-w-0 flex-1 bg-transparent px-3.5 text-base outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={addLink}
            disabled={isCheckingLink}
            className="h-9 cursor-pointer rounded-sm bg-primary px-4 text-[15px] font-semibold text-primary-foreground outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60"
          >
            {isCheckingLink ? 'Checking…' : 'Add'}
          </button>
        </div>
      )}
      {shownError && <FieldError id="location-error">{shownError}</FieldError>}
      {isLinkOpen && !shownError && (
        <p id="location-hint" className="mt-1.5 text-sm text-muted-foreground">
          In Google Maps, open your shop, tap Share and copy the link.
        </p>
      )}
    </div>
  );

  return <MapPicker error={error} fallback={withoutMap} onOpen={() => onChange(null)} onConfirm={onChange} />;
}
