import { saveFileSchema, type SaveFileV1 } from './SaveSchema';

const STORAGE_KEY = 'pokemon-boricua-save-v1';

export class SaveManager {
  public hasSave(): boolean {
    if (typeof localStorage === 'undefined') {
      return false;
    }

    return localStorage.getItem(STORAGE_KEY) !== null;
  }

  public save(data: SaveFileV1): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  public load(): SaveFileV1 | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as unknown;
    const result = saveFileSchema.safeParse(parsed);
    return result.success ? result.data : null;
  }
}
