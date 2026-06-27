// Simple frontend auth simulation. Replace with API calls to Node/Express/MySQL.
// Endpoints expected:
//   POST /api/auth/register  { nomeSocial, nomeRegistro, email, senha, objetivo }
//   POST /api/auth/login     { email, senha } -> { user, token }
//   GET  /api/user/dashboard -> { user, educacao, trabalho, financeiro }

export type Objetivo = "educacao" | "trabalho" | "financeiro";

export interface User {
  nomeSocial: string;
  nomeRegistro?: string;
  email: string;
  senha: string;
  objetivo: Objetivo;
}

const USERS_KEY = "travessia_users";
const SESSION_KEY = "travessia_session";

function read(): User[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function write(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function registerUser(u: User): { ok: boolean; error?: string } {
  // TODO: fetch("/api/auth/register", { method: "POST", body: JSON.stringify(u) })
  const users = read();
  if (users.find((x) => x.email === u.email)) {
    return { ok: false, error: "E-mail já cadastrado." };
  }
  users.push(u);
  write(users);
  localStorage.setItem(SESSION_KEY, u.email);
  return { ok: true };
}

export function loginUser(email: string, senha: string): { ok: boolean; error?: string } {
  // TODO: fetch("/api/auth/login", { method: "POST", body: JSON.stringify({ email, senha }) })
  const users = read();
  const found = users.find((x) => x.email === email && x.senha === senha);
  if (!found) return { ok: false, error: "Credenciais inválidas." };
  localStorage.setItem(SESSION_KEY, email);
  return { ok: true };
}

export function currentUser(): User | null {
  if (typeof window === "undefined") return null;
  const email = localStorage.getItem(SESSION_KEY);
  if (!email) return null;
  return read().find((x) => x.email === email) || null;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export const objetivoLabel: Record<Objetivo, string> = {
  educacao: "Educação (Cursos/Bootcamps)",
  trabalho: "Trabalho (Vagas de Emprego)",
  financeiro: "Ajuda Financeira (Auxílios)",
};
