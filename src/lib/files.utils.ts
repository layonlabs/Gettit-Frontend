import { IMAGE_ERRORS, IMAGE_TYPES, imageTooBigError } from '@/constants/files.constants';

export async function checkImage(file: File, maxMb = Infinity): Promise<void> {
  if (!IMAGE_TYPES.includes(file.type)) throw new Error(IMAGE_ERRORS.type);
  if (file.size > maxMb * 1024 * 1024) throw new Error(imageTooBigError(maxMb));
  const picture = await createImageBitmap(file).catch(() => {
    throw new Error(IMAGE_ERRORS.unreadable);
  });
  picture.close();
}
