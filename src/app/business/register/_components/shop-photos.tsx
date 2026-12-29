'use client';

import { Camera, Eye, ImagePlus, Pencil, Plus, Star, Trash2, X } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';
import { ActionMenu } from '@/components/shared/action-menu';
import { FieldError } from '@/components/shared/field-error';
import { FieldLabel } from '@/components/shared/field-label';
import { appConfig } from '@/config/app.config';
import { PHOTO_ERRORS, SHOP_PHOTO_TYPES } from '@/constants/shop.constants';
import type { ShopPhoto } from '@/types/shop.types';
import type { MenuAction } from '@/types/ui.types';

const MAX_PHOTOS = appConfig.maxShopPhotos;

const TILE =
  'relative grid aspect-square cursor-pointer place-content-center justify-items-center gap-1.5 overflow-hidden rounded-md text-sm font-medium outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring first:row-span-2 first:aspect-auto';

async function readPhoto(file: File): Promise<ShopPhoto> {
  if (!SHOP_PHOTO_TYPES.includes(file.type)) throw new Error(PHOTO_ERRORS.type);
  const picture = await createImageBitmap(file).catch(() => {
    throw new Error(PHOTO_ERRORS.unreadable);
  });
  picture.close();
  return { id: crypto.randomUUID(), file, url: URL.createObjectURL(file) };
}

interface ShopPhotosProps {
  photos: ShopPhoto[];
  onChange: (photos: ShopPhoto[]) => void;
}

export function ShopPhotos({ photos, onChange }: ShopPhotosProps) {
  const gallery = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [menu, setMenu] = useState<{ anchor: HTMLElement; actions: MenuAction[] } | null>(null);
  const [error, setError] = useState('');
  const current = photos.at(selected);
  const closeMenu = useCallback(() => setMenu(null), []);

  function openTile(tile: HTMLElement, index: number) {
    if (menu?.anchor === tile) return closeMenu();
    const hasCamera = window.matchMedia('(pointer: coarse)').matches;
    setSelected(Math.min(index, photos.length));
    setError('');
    if (!photos[index] && !hasCamera) return openGallery(true);
    setMenu({ anchor: tile, actions: actionsFor(index, hasCamera) });
  }

  function openGallery(canPickMany: boolean) {
    if (!gallery.current) return;
    gallery.current.multiple = canPickMany;
    gallery.current.click();
  }

  async function addFiles(input: HTMLInputElement) {
    const files = [...(input.files ?? [])];
    input.value = '';
    if (!files.length) return;

    const room = current ? 1 : MAX_PHOTOS - photos.length;
    const results = await Promise.allSettled(files.slice(0, room).map(readPhoto));
    const added = results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []));
    const failed = results.find((result) => result.status === 'rejected');

    if (current && added.length) {
      URL.revokeObjectURL(current.url);
      onChange(photos.with(selected, added[0]));
    } else if (added.length) {
      onChange([...photos, ...added]);
    }
    if (failed) setError((failed.reason as Error).message);
    else if (files.length > room) setError(`You can add up to ${MAX_PHOTOS} photos.`);
  }

  function removePhoto(photo: ShopPhoto) {
    URL.revokeObjectURL(photo.url);
    onChange(photos.filter(({ id }) => id !== photo.id));
  }

  function actionsFor(index: number, hasCamera: boolean): MenuAction[] {
    const photo = photos.at(index);
    const takePhoto = { label: photo ? 'Take a new photo' : 'Take a photo', icon: Camera, onSelect: () => camera.current?.click() };
    const pickPhoto = { label: hasCamera ? 'Choose from gallery' : 'Change photo', icon: ImagePlus, onSelect: () => openGallery(!photo) };
    const change = hasCamera ? [takePhoto, pickPhoto] : [pickPhoto];
    if (!photo) return change;
    return [
      { label: 'View photo', icon: Eye, onSelect: () => viewer.current?.showModal() },
      ...(index > 0 ? [{ label: 'Make main photo', icon: Star, onSelect: () => onChange([photo, ...photos.filter(({ id }) => id !== photo.id)]) }] : []),
      ...change,
      {
        label: 'Remove photo',
        icon: Trash2,
        isDanger: true,
        confirm: { question: 'Remove this photo?', yes: 'Remove', no: 'Keep it' },
        onSelect: () => removePhoto(photo),
      },
    ];
  }

  return (
    <div>
      <FieldLabel id="photos-label" isOptional>
        Shop photos
      </FieldLabel>
      <p className="-mt-1 mb-2.5 text-sm text-muted-foreground">
        Start with the front, with your board clearly visible. Then add the inside, machines or binding samples.
      </p>

      <div role="group" aria-labelledby="photos-label" className="grid grid-cols-[2fr_1fr_1fr] gap-2">
        {Array.from({ length: MAX_PHOTOS }, (_, index) => {
          const photo = photos.at(index);
          const Icon = index === 0 ? Camera : Plus;
          return photo ? (
            <button
              key={index}
              type="button"
              aria-label={`Photo ${index + 1}, change or remove`}
              onClick={(event) => openTile(event.currentTarget, index)}
              className={TILE}
            >
              <Image src={photo.url} alt="" fill unoptimized className="object-cover" />
              {index === 0 && <span className="absolute top-2 left-2 rounded-full bg-scene-ink px-2.5 py-0.5 text-[13px] text-scene-paper">Main</span>}
              <span className="absolute right-1.5 bottom-1.5 grid size-7 place-items-center rounded-full border-2 border-background bg-primary text-primary-foreground">
                <Pencil aria-hidden="true" className="size-3" />
              </span>
            </button>
          ) : (
            <button
              key={index}
              type="button"
              aria-label={index === 0 ? 'Add a photo of the shop front' : 'Add another photo'}
              onClick={(event) => openTile(event.currentTarget, index)}
              className={`${TILE} border-[1.5px] border-dashed border-input ${index === 0 ? 'bg-scene-sky' : 'bg-muted'}`}
            >
              <Icon aria-hidden="true" className={index === 0 ? 'size-8' : 'size-5.5'} />
              {index === 0 && 'Shop front'}
            </button>
          );
        })}
      </div>
      {error && <FieldError id="photos-error">{error}</FieldError>}

      {menu && <ActionMenu anchor={menu.anchor} label="Photo options" actions={menu.actions} onClose={closeMenu} />}
      <input ref={gallery} type="file" accept={SHOP_PHOTO_TYPES.join()} hidden onChange={(event) => void addFiles(event.target)} />
      <input ref={camera} type="file" accept="image/*" capture="environment" hidden onChange={(event) => void addFiles(event.target)} />

      <dialog
        ref={viewer}
        aria-label="Shop photo"
        onClick={() => viewer.current?.close()}
        className="m-auto max-w-[min(92vw,45rem)] overflow-visible bg-transparent backdrop:bg-scene-ink/85"
      >
        {current && (
          <Image src={current.url} alt={`Shop photo ${selected + 1}`} width={1200} height={900} unoptimized className="h-auto max-h-[80dvh] w-full rounded-md object-contain" />
        )}
        <button type="button" aria-label="Close photo" className="absolute top-2 right-2 grid size-11 cursor-pointer place-items-center rounded-full bg-scene-ink text-scene-paper outline-offset-2 focus-visible:outline-2 focus-visible:outline-scene-paper">
          <X aria-hidden="true" className="size-5" />
        </button>
      </dialog>
    </div>
  );
}
