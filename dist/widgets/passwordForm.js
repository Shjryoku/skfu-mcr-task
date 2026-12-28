import { getProfile, saveProfile } from "../shared/lib/storage/profileStorage.js";
export function initPasswordForm() {
    const form = document.getElementById("passwordForm");
    if (!(form instanceof HTMLFormElement))
        return;
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const currentField = form.elements.namedItem("currentPassword");
        const nextField = form.elements.namedItem("newPassword");
        const repeatField = form.elements.namedItem("repeatPassword");
        const message = document.getElementById("passwordMessage");
        if (!(currentField instanceof HTMLInputElement) || !(nextField instanceof HTMLInputElement) || !(repeatField instanceof HTMLInputElement) || !message)
            return;
        const stored = getProfile();
        let error = "";
        if (!stored || currentField.value !== stored.password) {
            error = "Текущий пароль не совпадает с паролем анкеты.";
        }
        else if (nextField.value !== repeatField.value) {
            error = "Новые пароли не совпадают. Проверь оба поля.";
        }
        else if (nextField.value.length < 6) {
            error = "Новый пароль должен содержать минимум 6 символов.";
        }
        if (error) {
            message.textContent = error;
            message.className = "password-message error";
            return;
        }
        if (!stored)
            return;
        stored.password = nextField.value;
        saveProfile(stored);
        form.reset();
        message.textContent = "Пароль успешно изменён.";
        message.className = "password-message success";
    });
}
