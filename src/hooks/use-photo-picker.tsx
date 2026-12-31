import { Camera, ImagePlus } from 'lucide-react';
import { useRef } from 'react';
import { IMAGE_TYPES } from '@/constants/files.constants';
import type { MenuAction } from '@/types/ui.types';

interface PhotoPickerOptions {
  facing: 'user' | 'environment';
  onPick: (files: File[]) => void;
}

export function usePhotoPicker({ facing, onPick }: PhotoPickerOptions) {
  const gallery = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);

  function openGallery(isMultiple = false) {
    if (!gallery.current) return;
    gallery.current.multiple = isMultiple;
    gallery.current.click();
  }

  function getPickActions(isChange: boolean, isMultiple = false): MenuAction[] {
    const hasCamera = hasTouch();
    const pick = { label: hasCamera ? 'Choose from gallery' : 'Change photo', icon: ImagePlus, onSelect: () => openGallery(isMultiple) };
    const take = { label: isChange ? 'Take a new photo' : 'Take a photo', icon: Camera, onSelect: () => camera.current?.click() };
    return hasCamera ? [take, pick] : [pick];
  }

  function onChange({ target }: React.ChangeEvent<HTMLInputElement>) {
    const files = [...(target.files ?? [])];
    target.value = '';
    if (files.length) onPick(files);
  }

  const inputs = (
    <>
      <input ref={gallery} type="file" aria-label="Choose photos" accept={IMAGE_TYPES.join()} hidden onChange={onChange} />
      <input ref={camera} type="file" aria-label="Take a photo" accept="image/*" capture={facing} hidden onChange={onChange} />
    </>
  );

  return { hasTouch, openGallery, getPickActions, inputs };
}

const hasTouch = () => window.matchMedia('(pointer: coarse)').matches;
