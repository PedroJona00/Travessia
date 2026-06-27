import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  GraduationCap,
  Briefcase,
  HandHeart,
  CheckCircle2,
  Clock,
  Award,
  Building2,
  LogOut,
  UserCircle2,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { currentUser, logout, objetivoLabel, type User } from "@/lib/auth";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Travessia" }] }),
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // TODO: GET /api/user/dashboard (Authorization: Bearer <token>)
    const u = currentUser();
    if (!u) {
      navigate({ to: "/login" });
      return;
    }
    setUser(u);
  }, [navigate]);

  if (!user) return null;

  function handleLogout() {
    logout();
    navigate({ to: "/login" });
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#343434]">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Logo />
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] px-3 py-1.5 text-sm font-medium text-[#343434] transition hover:bg-neutral-50"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[280px_1fr]">
        {/* SIDEBAR */}
        <aside className="flex flex-col gap-4">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-trans-pink/20">
                <UserCircle2 className="h-7 w-7 text-trans-pink-foreground" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Nome Social
                </p>
                <p className="truncate text-sm font-bold text-[#343434]">{user.nomeSocial}</p>
              </div>
            </div>

            <dl className="mt-6 space-y-4 border-t border-[#E2E8F0] pt-5 text-sm">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  E-mail
                </dt>
                <dd className="mt-1 break-all text-[#343434]">{user.email}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Objetivo principal
                </dt>
                <dd className="mt-1 text-[#343434]">{objetivoLabel[user.objetivo]}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Status do Perfil
                </dt>
                <dd className="mt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-trans-blue/15 px-2.5 py-1 text-xs font-semibold text-trans-blue-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-trans-blue-foreground" />
                    Ativo · Verificado
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <Link
            to="/"
            className="rounded-xl border border-dashed border-[#E2E8F0] bg-white p-4 text-center text-xs font-medium text-neutral-600 transition hover:bg-neutral-50"
          >
            Voltar ao site
          </Link>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trans-pink-foreground">
              Painel da Candidata
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#343434] md:text-3xl">
              Olá, {user.nomeSocial.split(" ")[0]} 👋
            </h1>
            <p className="mt-1 text-sm text-neutral-600">
              Acompanhe sua jornada nos três pilares da Travessia.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <FormacoesCard />
            <VagasCard />
            <AuxiliosCard />
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------------- Card 1: FORMAÇÕES ---------------- */
function FormacoesCard() {
  // TODO: GET /api/user/formacoes
  const trilhas = [
    { nome: "Bootcamp Full Stack JS", progresso: 72 },
    { nome: "Inglês para Tech", progresso: 40 },
    { nome: "UX Foundations", progresso: 100 },
  ];

  return (
    <Card
      tone="pink"
      eyebrow="Pilar · Educação"
      icon={GraduationCap}
      title="Minhas Formações e Cursos"
    >
      <ul className="space-y-4">
        {trilhas.map((t) => (
          <li key={t.nome}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-[#343434]">{t.nome}</span>
              <span className="text-xs font-semibold text-neutral-500">{t.progresso}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-trans-pink"
                style={{ width: `${t.progresso}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-neutral-50 px-3 py-2.5">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-[#343434]">
          <Award className="h-4 w-4 text-trans-pink-foreground" />
          Certificados gerados
        </span>
        <span className="text-sm font-bold text-[#343434]">2</span>
      </div>
    </Card>
  );
}

/* ---------------- Card 2: VAGAS ---------------- */
function VagasCard() {
  // TODO: GET /api/user/vagas
  const vagas = [
    { empresa: "Nubank", cargo: "Dev Jr.", status: "Entrevista agendada", tone: "blue" as const },
    { empresa: "Magalu", cargo: "Suporte N1", status: "Em análise", tone: "gray" as const },
    { empresa: "Natura", cargo: "Estágio UX", status: "Em análise", tone: "gray" as const },
  ];

  const statusTone = {
    blue: "bg-trans-blue/15 text-trans-blue-foreground",
    gray: "bg-neutral-100 text-neutral-700",
    pink: "bg-trans-pink/15 text-trans-pink-foreground",
  };

  return (
    <Card
      tone="blue"
      eyebrow="Pilar · Trabalho"
      icon={Briefcase}
      title="Processos Seletivos e Vagas"
    >
      <ul className="space-y-3">
        {vagas.map((v) => (
          <li
            key={v.empresa}
            className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white p-3"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-neutral-50">
                <Building2 className="h-4 w-4 text-[#343434]" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#343434]">{v.empresa}</p>
                <p className="text-xs text-neutral-500">{v.cargo}</p>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusTone[v.tone]}`}
            >
              {v.status}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ---------------- Card 3: AUXÍLIOS ---------------- */
function AuxiliosCard() {
  // TODO: GET /api/user/auxilios
  const pedidos = [
    { nome: "Bolsa permanência", status: "Aprovado", tone: "ok" as const, data: "Mai/2026" },
    { nome: "Auxílio transporte", status: "Em análise", tone: "wait" as const, data: "Jun/2026" },
    { nome: "Apoio moradia", status: "Aguardando docs", tone: "wait" as const, data: "Jun/2026" },
  ];

  return (
    <Card
      tone="pink"
      eyebrow="Pilar · Ajuda Financeira"
      icon={HandHeart}
      title="Solicitações de Auxílio"
    >
      <ul className="space-y-3">
        {pedidos.map((p) => (
          <li
            key={p.nome}
            className="rounded-lg border border-[#E2E8F0] bg-white p-3"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#343434]">{p.nome}</p>
              <span className="text-[11px] font-medium text-neutral-500">{p.data}</span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs">
              {p.tone === "ok" ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-trans-blue-foreground" />
              ) : (
                <Clock className="h-3.5 w-3.5 text-trans-pink-foreground" />
              )}
              <span className="font-medium text-[#343434]">{p.status}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ---------------- Card shell ---------------- */
function Card({
  eyebrow,
  title,
  icon: Icon,
  tone,
  children,
}: {
  eyebrow: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: "pink" | "blue";
  children: React.ReactNode;
}) {
  const accent =
    tone === "pink"
      ? "bg-trans-pink/15 text-trans-pink-foreground"
      : "bg-trans-blue/15 text-trans-blue-foreground";
  return (
    <section className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-4 flex items-center gap-3">
        <span className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${accent}`}>
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            {eyebrow}
          </p>
          <h2 className="text-base font-bold text-[#343434]">{title}</h2>
        </div>
      </div>
      <div className="flex-1">{children}</div>
    </section>
  );
}
