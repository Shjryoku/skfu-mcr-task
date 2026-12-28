import { initProfileForm } from "./pages/form.js";
import { renderProfile } from "./pages/profile.js";
import { initPasswordForm } from "./widgets/passwordForm.js";

export function App(): void {
  initProfileForm();
  renderProfile();
  initPasswordForm();
}
