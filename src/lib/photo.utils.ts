import type { PhotoPlace, PhotoSize } from '@/types/photo.types';

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function fitPhoto({ width, height }: PhotoSize, place: PhotoPlace, side: number) {
  const scale = (side / Math.min(width, height)) * place.zoom;
  const shown = { width: width * scale, height: height * scale };
  return { ...shown, x: clamp(place.x, (shown.width - side) / 2), y: clamp(place.y, (shown.height - side) / 2) };
}

export async function cropPhoto(file: File, place: PhotoPlace, side: number, savedSide: number): Promise<File> {
  const picture = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = savedSide;
  const pen = canvas.getContext('2d')!;
  const { width, height, x, y } = fitPhoto(picture, place, side);
  pen.fillStyle = 'white';
  pen.fillRect(0, 0, savedSide, savedSide);
  pen.scale(savedSide / side, savedSide / side);
  pen.drawImage(picture, (side - width) / 2 + x, (side - height) / 2 + y, width, height);
  picture.close();
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.92));
  if (!blob) throw new Error('The photo could not be cut');
  return new File([blob], 'photo.jpg', { type: blob.type });
}
