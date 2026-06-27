import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { registerUser, type Objetivo } from "@/lib/auth";

export const Route = createFileRoute("/cadastro")({
  head: () => ({ meta: [{ title: "Cadastro — Travessia" }] }),
  component: Cadastro,
});

function Cadastro() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nomeSocial: "",
    nomeRegistro: "",
    email: "",
    senha: "",
    objetivo: "educacao" as Objetivo,
  });
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    // TODO: POST /api/auth/register
    const res = registerUser(form);
    if (!res.ok) return setError(res.error || "Erro ao cadastrar.");
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      <main className="mx-auto max-w-md px-6 py-16">
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold tracking-tight">Criar conta</h1>
          <p className="mt-1 text-sm text-neutral-600">Comece sua travessia rumo ao mercado.</p>

          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
            <Field label="Nome Social" required>
              <input
                required
                className="input"
                value={form.nomeSocial}
                onChange={(e) => setForm({ ...form, nomeSocial: e.target.value })}
              />
            </Field>
            <Field label="Nome de Registro (opcional)">
              <input
                className="input"
                value={form.nomeRegistro}
                onChange={(e) => setForm({ ...form, nomeRegistro: e.target.value })}
              />
            </Field>
            <Field label="E-mail" required>
              <input
                required
                type="email"
                className="input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Field>
            <Field label="Senha" required>
              <input
                required
                type="password"
                minLength={6}
                className="input"
                value={form.senha}
                onChange={(e) => setForm({ ...form, senha: e.target.value })}
              />
            </Field>
            <Field label="Objetivo principal" required>
              <select
                className="input"
                value={form.objetivo}
                onChange={(e) => setForm({ ...form, objetivo: e.target.value as Objetivo })}
              >
                <option value="educacao">Educação (Cursos/Bootcamps)</option>
                <option value="trabalho">Trabalho (Vagas de Emprego)</option>
                <option value="financeiro">Ajuda Financeira (Auxílios)</option>
              </select>
            </Field>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              className="mt-2 rounded-md bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Criar Conta
            </button>
            <p className="text-center text-xs text-neutral-500">
              Já tem conta?{" "}
              <Link to="/login" className="font-semibold text-trans-blue-foreground hover:underline">
                Entrar
              </Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
        {label} {required && <span className="text-trans-pink-foreground">*</span>}
      </span>
      {children}
    </label>
  );
}
