export interface Profile {
  name: string;
  nickname: string;
  email: string;
  password: string;
  age: string;
  birthday: string;
  books: string;
  genre: string;
  format: string;
  favoriteBook: string;
  word: string;
  about: string;
  news: boolean;
  consent: boolean;
}

const STORAGE_KEY = "bookspaceProfile";

export function getProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}
