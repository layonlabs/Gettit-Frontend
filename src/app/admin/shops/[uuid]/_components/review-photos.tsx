'use client';

import { Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useState } from 'react';
import { ActionMenu } from '@/components/shared/action-menu';
import { PencilButton } from '@/components/shared/pencil-button';
import { PhotoViewer } from '@/components/shared/photo-viewer';
import { ToastId } from '@/constants/app.constants';
import { useSave } from '@/hooks/use-save';
import { adminApi } from '@/lib/api/admin.api';
import type { ShopPhoto } from '@/types/shop.types';

interface ReviewPhotosProps {
  shopUuid: string;
  photos: ShopPhoto[];
  canRemove?: boolean;
}

export function ReviewPhotos({ shopUuid, photos, canRemove = true }: ReviewPhotosProps) {
  const { saving, isRefreshing, save } = useSave(ToastId.PHOTOS);
  const [menu, setMenu] = useState<{ anchor: HTMLElement; uuid: string } | null>(null);
  const [openAt, setOpenAt] = useState<number | null>(null);
  const closeMenu = useCallback(() => setMenu(null), []);

  if (photos.length === 0) return <p className="mt-1 text-muted-foreground">No photos yet.</p>;

  const remove = (uuid: string) => ({
    label: 'Remove photo',
    icon: Trash2,
    isDanger: true,
    confirm: { question: 'Remove this photo?', yes: 'Remove', no: 'Keep it' },
    onSelect: () => void save(uuid, () => adminApi.removeShopPhoto(shopUuid, uuid), () => 'Photo removed.'),
  });

  return (
    <>
      <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
        {photos.map(({ uuid, url }, index) => (
          <li key={uuid} className="relative aspect-4/3 overflow-hidden rounded-md bg-muted">
            <button
              type="button"
              aria-label={`See photo ${index + 1}`}
              onClick={() => setOpenAt(index)}
              className="absolute inset-0 isolate cursor-zoom-in rounded-md -outline-offset-3 focus-visible:outline-3 focus-visible:outline-ring"
            >
              <Image src={url} alt="" fill unoptimized className="-z-1 object-cover" />
            </button>
            {canRemove && (
            <PencilButton
              isOnPhoto
              label={`Remove photo ${index + 1}`}
              icon={Trash2}
              isOpen={menu?.uuid === uuid}
              isBusy={saving === uuid}
              disabled={!!saving || isRefreshing}
              className="right-1.5 bottom-1.5 border-card"
              onClick={({ currentTarget }) => setMenu(menu?.uuid === uuid ? null : { anchor: currentTarget, uuid })}
            />
            )}
          </li>
        ))}
      </ul>
      {menu && <ActionMenu anchor={menu.anchor} label="Photo options" actions={[remove(menu.uuid)]} onClose={closeMenu} />}
      <PhotoViewer label="Shop photo" urls={photos.map(({ url }) => url)} openAt={openAt} onChange={setOpenAt} />
    </>
  );
}
