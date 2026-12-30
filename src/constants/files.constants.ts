export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const IMAGE_ERRORS = {
  type: 'Please choose a JPG, PNG or WebP picture.',
  unreadable: "We couldn't open that picture. Please try another one.",
} as const;

export const imageTooBigError = (maxMb: number) => `Please choose an image smaller than ${maxMb} MB.`;
