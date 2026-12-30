import { ImagePlus, Pencil, Plus, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { ActionMenu } from '@/components/shared/action-menu';
import { FieldError } from '@/components/shared/field-error';
import { ProductPicture } from '@/components/shared/product-picture';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { Spinner } from '@/components/ui/spinner';
import { appConfig } from '@/config/app.config';
import { ToastId } from '@/constants/app.constants';
import { IMAGE_TYPES } from '@/constants/files.constants';
import { adminApi } from '@/lib/api/admin.api';
import { failureMessage } from '@/lib/common.utils';
import { checkImage } from '@/lib/files.utils';
import type { AdminProduct } from '@/types/product.types';

const { maxMb } = appConfig.uploads.productImage;

interface ProductImageProps {
  product: AdminProduct;
  onSaved: (imageUrl: string | null) => void;
}

export function ProductImage({ product: { uuid, name, imageUrl }, onSaved }: ProductImageProps) {
  const picker = useRef<HTMLInputElement>(null);
  const [chosen, setChosen] = useState<{ file: File; url: string } | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [pencil, setPencil] = useState<HTMLElement | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => () => URL.revokeObjectURL(chosen?.url ?? ''), [chosen]);

  const closeMenu = useCallback(() => setPencil(null), []);
  const close = () => {
    if (!isSaving) setIsOpen(false);
  };

  async function choose(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    setError('');
    try {
      await checkImage(file, maxMb);
      setChosen({ file, url: URL.createObjectURL(file) });
      setIsOpen(true);
    } catch (failure) {
      setError((failure as Error).message);
    }
  }

  async function save(file: File) {
    setIsSaving(true);
    try {
      const saved = await adminApi.saveProductImage(uuid, file);
      onSaved(saved.imageUrl);
      setIsOpen(false);
      toast.success('Picture saved for all shops.', { id: ToastId.PRODUCT });
    } catch (failure) {
      toast.error(failureMessage(failure), { id: ToastId.PRODUCT });
    } finally {
      setIsSaving(false);
    }
  }

  async function remove() {
    setIsRemoving(true);
    try {
      onSaved((await adminApi.removeProductImage(uuid)).imageUrl);
      toast.success('Picture removed.', { id: ToastId.PRODUCT });
    } catch (failure) {
      toast.error(failureMessage(failure), { id: ToastId.PRODUCT });
    } finally {
      setIsRemoving(false);
    }
  }

  const pick = () => picker.current?.click();
  const actions = [
    { label: 'Change picture', icon: ImagePlus, onSelect: pick },
    {
      label: 'Remove picture',
      icon: Trash2,
      isDanger: true,
      confirm: { question: 'Remove this picture?', yes: 'Remove', no: 'Keep it' },
      onSelect: () => void remove(),
    },
  ];
  const Icon = imageUrl ? Pencil : Plus;

  return (
    <section aria-label={name} className="mb-6">
      <div className="flex items-center gap-5">
        <div className="relative h-21 w-28 shrink-0 sm:h-24 sm:w-32">
          <div className="relative grid size-full place-items-center overflow-hidden rounded-md bg-card shadow-sm">
            <ProductPicture imageUrl={imageUrl} className="h-16 sm:h-19" />
          </div>
          <button
            type="button"
            aria-label={imageUrl ? `Change or remove the ${name} picture` : `Add a picture for ${name}`}
            aria-expanded={imageUrl ? !!pencil : undefined}
            aria-busy={isRemoving}
            disabled={isRemoving}
            onClick={({ currentTarget }) => (imageUrl ? setPencil(pencil ? null : currentTarget) : pick())}
            className="absolute -right-2 -bottom-2 grid size-9 cursor-pointer place-items-center rounded-full border-3 border-canvas bg-primary text-primary-foreground outline-offset-2 before:absolute before:right-0 before:bottom-0 before:h-23 before:w-30 focus-visible:outline-2 focus-visible:outline-ring sm:before:h-26 sm:before:w-34"
          >
            {isRemoving ? <Spinner className="size-4" /> : <Icon aria-hidden="true" className="size-4" />}
          </button>
        </div>
        <div className="min-w-0">
          <h2 className="text-xl leading-tight font-semibold sm:text-2xl">{name}</h2>
          <p className="mt-0.5 text-[15px] text-muted-foreground">
            {imageUrl ? `Shops see this picture on their ${name} card.` : `No picture yet. Add a JPG, PNG or WebP, up to ${maxMb} MB.`}
          </p>
        </div>
      </div>
      {error && <FieldError id="picture-error">{error}</FieldError>}
      {pencil && <ActionMenu anchor={pencil} label="Picture options" actions={actions} onClose={closeMenu} />}
      <input ref={picker} type="file" aria-label="Choose a picture" accept={IMAGE_TYPES.join()} hidden onChange={(event) => void choose(event.target)} />

      <Modal isOpen={isOpen} onClose={close} title="Use this picture?" subtitle="This is how shops will see it.">
        {chosen && (
          <>
            <ModalBody>
              <div className="mx-auto max-w-68 overflow-hidden rounded-md border">
                <div className="relative h-41 bg-muted">
                  <ProductPicture imageUrl={chosen.url} />
                </div>
                <p className="px-5 py-4 text-lg font-semibold">{name}</p>
              </div>
            </ModalBody>
            <ModalFooter isBusy={isSaving} onCancel={close}>
              <Button isBusy={isSaving} busyText="Saving…" onClick={() => void save(chosen.file)}>
                Save
              </Button>
            </ModalFooter>
          </>
        )}
      </Modal>
    </section>
  );
}
