export const Apartment = {
  apartment: 'apartment',
  house: 'house',
  room: 'room',
  hotel: 'hotel'
} as const;

export type Apartment = keyof typeof Apartment;
