import { City } from './city.type.js';
import { Apartment } from './apartment.type.js';
import { Facilities } from './facilities.type.js';
import { Author } from './author.type.js';

export type Post = {
  title: string
  description: string
  pubDate: Date
  city: City
  preview: string
  images: string[]
  isPremium: boolean
  isFavorite: boolean
  rating: number
  apartmentType: Apartment
  roomsCount: number
  guestsCount: number
  price: number
  facilities: Facilities
  author: Author
  commentsCount: number
  coordinates: string
}
