import type { Profile } from "../shared/lib/storage/profileStorage.js";
import { getProfile, saveProfile } from "../shared/lib/storage/profileStorage.js";

function getNamedField(form: HTMLFormElement, name: string): HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null {
  const field = form.elements.namedItem(name);
  if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
    return field;
  }
  return null;
}

function fillForm(form: HTMLFormElement, profile: Profile): void {
  for (const [name, value] of Object.entries(profile)) {
    const field = getNamedField(form, name);
    if (!field) continue;

    if (field instanceof HTMLInputElement && field.type === "checkbox") {
      field.checked = Boolean(value);
    } else if (field instanceof HTMLInputElement && field.type === "radio") {
      form.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${name}"]`).forEach((radio) => {
        radio.checked = radio.value === value;
      });
    } else {
      field.value = String(value ?? "");
    }
  }
}

function readForm(form: HTMLFormElement): Profile {
  const values = Object.fromEntries(new FormData(form).entries());
  const checkboxValue = (name: string): boolean => {
    const field = getNamedField(form, name);
    return field instanceof HTMLInputElement && field.checked;
  };

  return {
    name: String(values.name ?? ""),
    nickname: String(values.nickname ?? ""),
    email: String(values.email ?? ""),
    password: String(values.password ?? ""),
    age: String(values.age ?? ""),
    birthday: String(values.birthday ?? ""),
    books: String(values.books ?? ""),
    genre: String(values.genre ?? ""),
    format: String(values.format ?? ""),
    favoriteBook: String(values.favoriteBook ?? ""),
    word: String(values.word ?? ""),
    about: String(values.about ?? ""),
    news: checkboxValue("news"),
    consent: checkboxValue("consent"),
  };
}

export function initProfileForm(): void {
  const form = document.getElementById("profileForm");
  if (!(form instanceof HTMLFormElement)) return;

  const saved = getProfile();
  if (saved) fillForm(form, saved);

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    saveProfile(readForm(form));
    const success = document.getElementById("formSuccess");
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  form.addEventListener("reset", () => {
    const success = document.getElementById("formSuccess");
    if (success) success.hidden = true;
  });
}
