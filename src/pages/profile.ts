import { getProfile } from "../shared/lib/storage/profileStorage.js";

function putText(id: string, value: string | null | undefined, fallback = "—"): void {
  const element = document.getElementById(id);
  if (element) element.textContent = value || fallback;
}

export function renderProfile(): void {
  const profile = getProfile();
  if (!profile || !document.getElementById("profileName")) return;

  putText("profileName", profile.name, "Новый читатель");
  putText("profileNickname", profile.nickname ? `@${profile.nickname.replace(/^@/, "")}` : "@твой_ник");
  putText("profileEmail", profile.email);
  putText("profileAge", profile.age ? `${profile.age} лет` : "—");
  putText("profileBirthday", profile.birthday ? new Date(`${profile.birthday}T00:00:00`).toLocaleDateString("ru-RU") : "—");
  putText("profileGenre", profile.genre, "Пока не выбран");
  putText("profileFormat", profile.format);
  putText("profileBooks", profile.books || "0");
  putText("profileFavorite", profile.favoriteBook, "Пока не указана");
  putText("profileWord", profile.word);
  putText("profileAbout", profile.about, "Пока ничего не рассказано.");
}
