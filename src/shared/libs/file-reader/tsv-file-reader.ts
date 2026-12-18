import {readFile} from 'node:fs/promises';
import {Apartment, City, Facilities, type Post} from '../../types/index.js';

type ImportedPost = Omit<Post, 'author'> & {author: string};

export class TSVFileReader {
  private rawData?: string;

  constructor (
    private readonly fileName: string
  ) {}

  public async read(): Promise<void> {
    this.rawData = await readFile(this.fileName, { encoding: 'utf8' });
  }

  public toArray(): ImportedPost[] {
    if (this.rawData === undefined) {
      throw new Error('File was not read');
    }

    return this.rawData.split(/\r?\n/)
      .filter((row) => row.trim().length > 0)
      .map((row): ImportedPost => {
        const columns = row.split('\t').map((column) => column.trim());
        if (columns.length !== 17) {
          throw new Error(`Expected 17 TSV columns, got ${columns.length}`);
        }
        const [
          title, description, pubDate, city, preview, images, isPremium, isFavorite,
          rating, apartmentType, roomsCount, guestsCount, price, facilities, author,
          commentsCount, coordinates
        ] = columns;

        const date = new Date(pubDate);
        if (Number.isNaN(date.getTime())) {
          throw new Error(`Invalid publication date: "${pubDate}"`);
        }

        if (!Object.hasOwn(City, city) || !Object.hasOwn(Apartment, apartmentType) || !Object.hasOwn(Facilities, facilities)) {
          throw new Error('Invalid city, apartment type or facility');
        }
        for (const value of [isPremium, isFavorite]) {
          if (value !== 'true' && value !== 'false') {
            throw new Error(`Invalid boolean: "${value}"`);
          }
        }
        for (const value of [rating, roomsCount, guestsCount, price, commentsCount]) {
          if (!value || !Number.isFinite(Number(value))) {
            throw new Error(`Invalid number: "${value}"`);
          }
        }

        return {
          title,
          description,
          pubDate: date,
          city: City[city as City],
          preview,
          images: images.split(';').map((image) => image.trim()).filter(Boolean),
          isPremium: isPremium === 'true',
          isFavorite: isFavorite === 'true',
          rating: Number(rating),
          apartmentType: Apartment[apartmentType as Apartment],
          roomsCount: Number(roomsCount),
          guestsCount: Number(guestsCount),
          price: Number(price),
          facilities: Facilities[facilities as Facilities],
          author,
          commentsCount: Number(commentsCount),
          coordinates
        };
      });
  }
}
