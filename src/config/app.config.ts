export const appConfig = {
  name: 'Gettit',
  description: 'Upload a file and collect it printed and bound from a shop near you.',
  uploads: {
    productImage: { 
      maxMb: 2
    },
    shopPhoto: { 
      maxMb: 10, 
      maxCount: 5 
    },
    profilePhoto: {
      savedSide: 512,
      placeSide: 256,
    },
  },
};
