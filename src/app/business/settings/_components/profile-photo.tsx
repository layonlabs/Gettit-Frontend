'use client';

import { Pencil, Trash2 } from 'lucide-react';
import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { ActionMenu } from '@/components/shared/action-menu';
import { Avatar } from '@/components/shared/avatar';
import { PencilButton } from '@/components/shared/pencil-button';
import { PhotoViewer } from '@/components/shared/photo-viewer';
import { appConfig } from '@/config/app.config';
import { ToastId } from '@/constants/app.constants';
import { usePhotoPicker } from '@/hooks/use-photo-picker';
import { useSave } from '@/hooks/use-save';
import { accountApi } from '@/lib/api/account.api';
import { checkImage } from '@/lib/files.utils';
import { cropPhoto } from '@/lib/photo.utils';
import type { PhotoPlace } from '@/types/photo.types';
import type { MenuAction } from '@/types/ui.types';
import { PlacePhotoModal } from './place-photo-modal';

const { placeSide, savedSide } = appConfig.uploads.profilePhoto;
const AVATAR = 'size-20 text-3xl sm:size-24 sm:text-4xl';

export function ProfilePhoto({ name, photoUrl }: { name: string; photoUrl: string | null }) {
  const { saving, isRefreshing, save } = useSave(ToastId.SETTINGS);
  const [menu, setMenu] = useState<{ anchor: HTMLElement; actions: MenuAction[] } | null>(null);
  const [picked, setPicked] = useState<{ file: File; url: string } | null>(null);
  const [openAt, setOpenAt] = useState<number | null>(null);
  const picker = usePhotoPicker({ facing: 'user', onPick: ([file]) => void pick(file) });
  const closeMenu = useCallback(() => setMenu(null), []);

  async function pick(file: File) {
    try {
      await checkImage(file);
      setPicked({ file, url: URL.createObjectURL(file) });
    } catch (failure) {
      toast.error((failure as Error).message, { id: ToastId.SETTINGS });
    }
  }

  function closePicked() {
    if (picked) URL.revokeObjectURL(picked.url);
    setPicked(null);
  }

  async function savePhoto(place: PhotoPlace) {
    if (!picked) return;
    const isSaved = await save(
      'photo',
      async () => accountApi.savePhoto(await cropPhoto(picked.file, place, placeSide, savedSide)),
      () => 'Photo saved.',
    );
    if (isSaved) closePicked();
  }

  function openMenu(anchor: HTMLElement) {
    if (menu) return closeMenu();
    if (!photoUrl) return picker.hasTouch() ? setMenu({ anchor, actions: picker.getPickActions(false) }) : picker.openGallery();
    const remove = {
      label: 'Remove photo',
      icon: Trash2,
      isDanger: true,
      confirm: { question: 'Remove your photo?', yes: 'Remove', no: 'Keep it' },
      onSelect: () => void save('remove', accountApi.removePhoto, () => 'Photo removed.'),
    };
    setMenu({ anchor, actions: [...picker.getPickActions(true), remove] });
  }

  return (
    <div className="relative shrink-0">
      {photoUrl ? (
        <button
          type="button"
          aria-label="See your photo"
          onClick={() => setOpenAt(0)}
          className="block cursor-zoom-in rounded-full outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Avatar name={name} photoUrl={photoUrl} className={AVATAR} />
        </button>
      ) : (
        <Avatar name={name} photoUrl={null} className={AVATAR} />
      )}
      <PencilButton
        isOnPhoto
        label={photoUrl ? 'Change or remove your photo' : 'Add your photo'}
        icon={Pencil}
        isOpen={!!menu}
        isBusy={!!saving || isRefreshing}
        className="-right-1 -bottom-1 border-card"
        onClick={({ currentTarget }) => openMenu(currentTarget)}
      />
      {menu && <ActionMenu anchor={menu.anchor} label="Photo options" actions={menu.actions} onClose={closeMenu} />}
      {picker.inputs}
      {picked && <PlacePhotoModal key={picked.url} url={picked.url} isBusy={!!saving} onClose={closePicked} onUse={(place) => void savePhoto(place)} />}
      <PhotoViewer label="Your photo" urls={photoUrl ? [photoUrl] : []} openAt={openAt} onChange={setOpenAt} />
    </div>
  );
}
