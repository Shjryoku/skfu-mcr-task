document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "bookspaceProfile";
  const getProfile = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; }
    catch { return null; }
  };

  const profileForm = document.getElementById("profileForm");
  if (profileForm) {
    const saved = getProfile();
    if (saved) {
      Object.entries(saved).forEach(([key, value]) => {
        const field = profileForm.elements.namedItem(key);
        if (!field) return;
        if (field.type === "checkbox") field.checked = Boolean(value);
        else if (field.type === "radio") {
          profileForm.querySelectorAll(`[name="${key}"]`).forEach(radio => radio.checked = radio.value === value);
        } else field.value = value ?? "";
      });
    }

    profileForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!profileForm.reportValidity()) return;
      const data = Object.fromEntries(new FormData(profileForm).entries());
      data.news = profileForm.elements.news.checked;
      data.consent = profileForm.elements.consent.checked;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      const success = document.getElementById("formSuccess");
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    profileForm.addEventListener("reset", () => {
      const success = document.getElementById("formSuccess");
      if (success) success.hidden = true;
    });
  }

  const profile = getProfile();
  if (profile && document.getElementById("profileName")) {
    const put = (id, value, fallback = "—") => {
      const el = document.getElementById(id);
      if (el) el.textContent = value || fallback;
    };
    put("profileName", profile.name, "Новый читатель");
    put("profileNickname", profile.nickname ? `@${profile.nickname.replace(/^@/, "")}` : "@твой_ник");
    put("profileEmail", profile.email);
    put("profileAge", profile.age ? `${profile.age} лет` : "—");
    put("profileBirthday", profile.birthday ? new Date(profile.birthday + "T00:00:00").toLocaleDateString("ru-RU") : "—");
    put("profileGenre", profile.genre, "Пока не выбран");
    put("profileFormat", profile.format);
    put("profileBooks", profile.books || "0");
    put("profileFavorite", profile.favoriteBook, "Пока не указана");
    put("profileWord", profile.word);
    put("profileAbout", profile.about, "Пока ничего не рассказано.");
  }

  const passwordForm = document.getElementById("passwordForm");
  if (passwordForm) {
    passwordForm.addEventListener("submit", event => {
      event.preventDefault();
      const current = passwordForm.elements.currentPassword.value;
      const next = passwordForm.elements.newPassword.value;
      const repeat = passwordForm.elements.repeatPassword.value;
      const message = document.getElementById("passwordMessage");
      const stored = getProfile();
      if (!stored || current !== stored.password) {
        message.textContent = "Текущий пароль не совпадает с паролем анкеты.";
        message.className = "password-message error";
        return;
      }
      if (next !== repeat) {
        message.textContent = "Новые пароли не совпадают. Проверь оба поля.";
        message.className = "password-message error";
        return;
      }
      if (next.length < 6) {
        message.textContent = "Новый пароль должен содержать минимум 6 символов.";
        message.className = "password-message error";
        return;
      }
      stored.password = next;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      passwordForm.reset();
      message.textContent = "Пароль успешно изменён.";
      message.className = "password-message success";
    });
  }
});