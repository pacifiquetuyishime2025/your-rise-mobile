import { apiFetch } from "./apiClient";
import { saveTokens, clearTokens } from "./tokenStorage";

export async function login(phone_e164: string, password: string) {
  const response = await apiFetch("/api/v1/accounts/auth/login/", {
    method: "POST",
    body: JSON.stringify({ phone_e164, password }),
  });

  if (!response.ok) {
    throw new Error(`Connexion échouée (${response.status})`);
  }

  const data = await response.json();
  await saveTokens(data.access, data.refresh);
  return data;
}

export async function logout() {
  await clearTokens();
}
