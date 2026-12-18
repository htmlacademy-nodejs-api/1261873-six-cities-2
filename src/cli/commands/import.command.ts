import {Command} from './command.interface.js';
import {TSVFileReader} from '../../shared/libs/file-reader/tsv-file-reader.js';

export class ImportCommand implements Command {
  public getName(): string {
    return '--import';
  }

  public async execute(...parameters: string[]): Promise<void> {
    const [filename] = parameters;
    const fileReader = new TSVFileReader(filename.trim());

    try {
      await fileReader.read();
      console.log(fileReader.toArray());
    } catch (error) {

      if (!(error instanceof Error)) {
        throw error;
      }

      console.error('cant import');
    }
  }
}
