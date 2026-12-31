'use client';

import { Camera, ImagePlus, Pencil, Plus, Star, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';
import { ActionMenu } from '@/components/shared/action-menu';
import { FieldError } from '@/components/shared/field-error';
import { PencilButton } from '@/components/shared/pencil-button';
import { PhotoViewer } from '@/components/shared/photo-viewer';
import { ShopFront } from '@/components/shared/shop-front';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { appConfig } from '@/config/app.config';
import { ToastId } from '@/constants/app.constants';
import { IMAGE_TYPES } from '@/constants/files.constants';
import { useSave } from '@/hooks/use-save';
import { shopsApi } from '@/lib/api/shops.api';
import { checkImage } from '@/lib/files.utils';
import { isOpenNow } from '@/lib/shop-opening.utils';
import type { MyShop, ShopPhoto } from '@/types/shop.types';
import type { MenuAction } from '@/types/ui.types';

const { maxMb, maxCount } = appConfig.uploads.shopPhoto;
const NEW = 'new';
const COLUMNS = ['grid-cols-1', 'grid-cols-[3fr_1fr]', 'grid-cols-[2fr_1fr]', 'grid-cols-[2fr_1fr_1fr]', 'grid-cols-[2fr_1fr_1fr]'];

function getTileSpan(index: number, count: number): string {
  if (index === 0 || count === 2) return 'row-span-2';
  return count === 4 && index === 3 ? 'col-span-2' : '';
}

interface ShopPhotosProps {
  shop: Pick<MyShop, 'uuid' | 'name' | 'status' | 'opening' | 'hasPrices'>;
  photos: ShopPhoto[];
  canEdit: boolean;
}

export function ShopPhotos({ shop, photos, canEdit }: ShopPhotosProps) {
  const shopUuid = shop.uuid;
  const gallery = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  const changing = useRef<string | null>(null);
  const { saving, isRefreshing, save } = useSave(ToastId.PHOTOS);
  const [menu, setMenu] = useState<{ anchor: HTMLElement; uuid?: string; actions: MenuAction[] } | null>(null);
  const [openAt, setOpenAt] = useState<number | null>(null);
  const [error, setError] = useState('');
  const closeMenu = useCallback(() => setMenu(null), []);
  const isBusy = !!saving || isRefreshing;
  const room = maxCount - photos.length;
  const canAdd = canEdit && room > 0;
  const tileCount = photos.length + (canAdd ? 1 : 0);

  function openPicker(input: HTMLInputElement | null, uuid: string | null) {
    if (!input) return;
    changing.current = uuid;
    if (input === gallery.current) input.multiple = !uuid;
    input.click();
  }

  function pickActions(uuid: string | null, hasCamera: boolean): MenuAction[] {
    const pick = { label: hasCamera ? 'Choose from gallery' : 'Change photo', icon: ImagePlus, onSelect: () => openPicker(gallery.current, uuid) };
    const take = { label: uuid ? 'Take a new photo' : 'Take a photo', icon: Camera, onSelect: () => openPicker(camera.current, uuid) };
    return hasCamera ? [take, pick] : [pick];
  }

  function openMenu(anchor: HTMLElement, photo?: ShopPhoto) {
    const hasCamera = window.matchMedia('(pointer: coarse)').matches;
    setError('');
    if (menu?.anchor === anchor) return closeMenu();
    if (!photo) return hasCamera ? setMenu({ anchor, actions: pickActions(null, true) }) : openPicker(gallery.current, null);

    const { uuid } = photo;
    const makeMain = {
      label: 'Make main photo',
      icon: Star,
      onSelect: () =>
        void save(
          uuid,
          () => shopsApi.makeMainPhoto(shopUuid, uuid),
          () => 'Main photo changed.',
        ),
    };
    const remove = {
      label: 'Remove photo',
      icon: Trash2,
      isDanger: true,
      confirm: { question: 'Remove this photo?', yes: 'Remove', no: 'Keep it' },
      onSelect: () =>
        void save(
          uuid,
          () => shopsApi.removePhoto(shopUuid, uuid),
          () => 'Photo removed.',
        ),
    };
    setMenu({ anchor, uuid, actions: [...(uuid === photos[0].uuid ? [] : [makeMain]), ...pickActions(uuid, hasCamera), remove] });
  }

  async function savePicked(input: HTMLInputElement) {
    const uuid = changing.current;
    const picked = [...(input.files ?? [])];
    const files = picked.slice(0, uuid ? 1 : room);
    input.value = '';
    setError(picked.length > files.length ? `You can add up to ${maxCount} photos.` : '');

    for (const file of files) {
      try {
        await checkImage(file, maxMb);
      } catch (failure) {
        setError((failure as Error).message);
        continue;
      }
      const isSaved = uuid
        ? await save(
            uuid,
            () => shopsApi.changePhoto(shopUuid, uuid, file),
            () => 'Photo changed.',
          )
        : await save(
            NEW,
            () => shopsApi.addPhoto(shopUuid, file),
            () => 'Photo added.',
          );
      if (!isSaved) break;
    }
  }

  return (
    <section id="photos" aria-label="Photos" className="scroll-mt-24">
      {photos.length === 0 ? (
        <div className="relative overflow-hidden rounded-md bg-scene-sky">
          <ShopFront name={shop.name} status={shop.status} isOpen={isOpenNow(shop)} className="h-52 w-full sm:h-84 2xl:h-105" />
          {canEdit && (
            <Button
              isBusy={saving === NEW}
              busyText="Saving…"
              disabled={isBusy}
              className="m-3 w-[calc(100%-1.5rem)] bg-scene-ink! text-scene-paper! sm:absolute sm:right-5 sm:bottom-5 sm:m-0 sm:w-auto sm:shadow-lg"
              onClick={({ currentTarget }) => openMenu(currentTarget)}
            >
              Add photos
            </Button>
          )}
        </div>
      ) : (
        <div
          className={`grid grid-rows-[repeat(2,6.5rem)] gap-1.5 overflow-hidden rounded-md sm:grid-rows-[repeat(2,10.25rem)] 2xl:grid-rows-[repeat(2,12.875rem)] sm:gap-2 ${COLUMNS[tileCount - 1]}`}
        >
          {photos.map((photo, index) => (
            <div key={photo.uuid} className={`relative overflow-hidden bg-muted ${getTileSpan(index, tileCount)}`}>
              <button
                type="button"
                aria-label={`See photo ${index + 1}`}
                onClick={() => setOpenAt(index)}
                className="absolute inset-0 isolate cursor-zoom-in -outline-offset-3 focus-visible:outline-3 focus-visible:outline-ring"
              >
                <Image src={photo.url} alt="" fill unoptimized className="-z-1 object-cover" />
              </button>
              {index === 0 && (
                <span className="pointer-events-none absolute top-2 left-2 rounded-full bg-scene-ink px-2.5 py-0.5 text-[13px] text-scene-paper">Main</span>
              )}
              {canEdit && (
                <PencilButton
                  isOnPhoto
                  label={`Change or remove photo ${index + 1}`}
                  icon={Pencil}
                  isOpen={menu?.uuid === photo.uuid}
                  isBusy={saving === photo.uuid}
                  disabled={isBusy}
                  className="right-1.5 bottom-1.5 border-card"
                  onClick={({ currentTarget }) => openMenu(currentTarget, photo)}
                />
              )}
            </div>
          ))}
          {canAdd && (
            <button
              type="button"
              disabled={isBusy}
              onClick={({ currentTarget }) => openMenu(currentTarget)}
              className={`grid cursor-pointer place-content-center justify-items-center gap-0.5 rounded-md border-[1.5px] border-dashed border-input bg-card p-1 text-sm font-semibold text-card-foreground -outline-offset-3 hover:bg-muted focus-visible:outline-3 focus-visible:outline-ring disabled:cursor-default sm:text-[15px] ${getTileSpan(photos.length, tileCount)}`}
            >
              {saving === NEW ? <Spinner className="size-6" /> : <Plus aria-hidden="true" className="size-6" />}
              <span role={saving === NEW ? 'status' : undefined}>{saving === NEW ? 'Saving…' : 'Add photo'}</span>
              <span className="text-[13px] font-normal text-muted-foreground">
                {photos.length} of {maxCount}
              </span>
            </button>
          )}
        </div>
      )}

      {error && <FieldError id="photos-error">{error}</FieldError>}
      {menu && <ActionMenu anchor={menu.anchor} label="Photo options" actions={menu.actions} onClose={closeMenu} />}
      <input ref={gallery} type="file" aria-label="Choose photos" accept={IMAGE_TYPES.join()} hidden onChange={(event) => void savePicked(event.target)} />
      <input
        ref={camera}
        type="file"
        aria-label="Take a photo"
        accept="image/*"
        capture="environment"
        hidden
        onChange={(event) => void savePicked(event.target)}
      />
      <PhotoViewer label="Shop photo" urls={photos.map(({ url }) => url)} openAt={openAt} onChange={setOpenAt} />
    </section>
  );
}
