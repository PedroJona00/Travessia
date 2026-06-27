import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import {
  GraduationCap,
  Briefcase,
  HandHeart,
  CheckCircle2,
  ShieldCheck,
  BadgeCheck,
  Rocket,
  Accessibility,
  BookOpen,
  FolderKanban,
  Handshake,
  Network,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Travessia — Da margem ao mercado" },
      {
        name: "description",
        content:
          "Plataforma que conecta pessoas trans à educação, trabalho e renda para construir carreira com dignidade.",
      },
      { property: "og:title", content: "Travessia — Da margem ao mercado" },
      {
        property: "og:description",
        content: "Educação, trabalho e ajuda financeira para a comunidade trans.",
      },
    ],
  }),
  component: Index,
});

function Badge({ children, tone }: { children: React.ReactNode; tone: "pink" | "gray" | "blue" }) {
  const tones = {
    pink: "bg-trans-pink/15 text-trans-pink-foreground",
    gray: "bg-neutral-100 text-neutral-700",
    blue: "bg-trans-blue/15 text-trans-blue-foreground",
  };
  return (
    <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${tones[tone]}`}>
      {children}
    </span>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Badge tone="pink">BOOTCAMP QUEER · PROJETO 2026</Badge>
              <Badge tone="gray">PELA COMUNIDADE</Badge>
              <Badge tone="blue">PARA A COMUNIDADE</Badge>
            </div>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Travessia:<br />
              <span className="text-neutral-900">DA MARGEM AO MERCADO.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-neutral-600">
              A plataforma que conecta pessoas trans à educação, trabalho e renda — para sair
              do ciclo da vulnerabilidade e construir carreira com dignidade.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link
                to="/cadastro"
                className="rounded-md bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Quero participar
              </Link>
              <a
                href="#sobre"
                className="rounded-md border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-50"
              >
                Saiba mais
              </a>
            </div>
          </div>

          {/* Right: corporate mockup card */}
          <div className="relative">
            <div className="rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-neutral-50 p-8 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">Sua jornada</p>
                  <p className="mt-1 text-xl font-bold">Progresso 2026</p>
                </div>
                <span className="rounded-full bg-trans-blue/20 px-3 py-1 text-xs font-semibold text-trans-blue-foreground">
                  Ativa
                </span>
              </div>

              <div className="space-y-4">
                {[
                  { icon: GraduationCap, label: "Bootcamp Tech", pct: 80, tone: "bg-trans-pink" },
                  { icon: Briefcase, label: "Vagas aplicadas", pct: 55, tone: "bg-trans-blue" },
                  { icon: HandHeart, label: "Auxílio financeiro", pct: 100, tone: "bg-neutral-900" },
                ].map((row) => (
                  <div key={row.label} className="rounded-lg border border-neutral-200 bg-white p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm font-medium text-neutral-800">
                        <row.icon className="h-4 w-4 text-neutral-500" />
                        {row.label}
                      </div>
                      <span className="text-xs font-semibold text-neutral-500">{row.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-neutral-100">
                      <div className={`h-full rounded-full ${row.tone}`} style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-3 text-sm text-white">
                <CheckCircle2 className="h-4 w-4 text-trans-pink" />
                Carreira em construção, com dignidade.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="scroll-mt-20 border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col gap-6">
              <Badge tone="blue">SOBRE · HISTÓRIA E CONTEXTO</Badge>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                O Cenário Atual e Nossa Missão
              </h2>
              <p className="text-base leading-relaxed text-neutral-600">
                Iniciativas de capacitação e vagas de emprego afirmativas para pessoas trans
                (especialmente mulheres trans) existem, mas estão pulverizadas. Informações
                sobre cursos acessíveis, ONGs parceiras, coletivos e postagens de RH ficam
                dispersas em redes sociais, grupos de mensagens e sites institucionais.
              </p>

              <div className="mt-2 rounded-xl border border-neutral-200 bg-neutral-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-trans-pink-foreground">
                  O Problema Principal
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  A fragmentação gera barreiras de entrada e desmotivação. Para se qualificar
                  e encontrar um ambiente seguro, a pessoa trans precisa garimpar oportunidades
                  manualmente, sem garantias de que a cultura interna da empresa seja inclusiva
                  e preparada para recebê-la (respeito ao nome social e letramento da equipe).
                </p>
              </div>
            </div>

            {/* Card mockup: centralização da informação */}
            <div className="relative">
              <div className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                      Hub Travessia
                    </p>
                    <p className="mt-1 text-lg font-bold">Informação centralizada</p>
                  </div>
                  <Network className="h-5 w-5 text-trans-blue-foreground" />
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Cursos & Bootcamps", count: "128 ativos", tone: "bg-trans-pink" },
                    { label: "Vagas afirmativas", count: "47 empresas", tone: "bg-trans-blue" },
                    { label: "ONGs & Coletivos", count: "62 parceiros", tone: "bg-neutral-900" },
                    { label: "Auxílios disponíveis", count: "18 programas", tone: "bg-trans-pink" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between rounded-lg border border-neutral-200 bg-neutral-50/60 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`h-2 w-2 rounded-full ${row.tone}`} />
                        <span className="text-sm font-medium text-neutral-800">{row.label}</span>
                      </div>
                      <span className="text-xs font-semibold text-neutral-500">{row.count}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2 rounded-lg border border-dashed border-neutral-300 px-4 py-3 text-xs text-neutral-600">
                  <CheckCircle2 className="h-4 w-4 text-trans-blue-foreground" />
                  Tudo em um único lugar, com curadoria comunitária.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PILARES */}
      <section id="pilares" className="scroll-mt-20 border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Badge tone="pink">PILARES · PRINCÍPIOS COMPARTILHADOS</Badge>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
            Princípios que guiam cada decisão da plataforma.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Privacidade e Segurança",
                desc:
                  "O uso do nome social é soberano em todas as etapas visíveis. A plataforma não coleta dados sensíveis (como nome civil de transição ou dados médicos) sem justificativa explícita de segurança ou por obrigatoriedade legal de contratação.",
                tone: "pink" as const,
              },
              {
                icon: BadgeCheck,
                title: "Transparência Corporativa",
                desc:
                  "Critério e validação rigorosa. As vagas listadas passam por um crivo comunitário ou critérios mínimos de letramento para receberem o selo exclusivo de 'Vaga Afirmativa Real'.",
                tone: "blue" as const,
              },
              {
                icon: Rocket,
                title: "Foco em Autonomia",
                desc:
                  "Aprendizado direcionado à prática e criação de portfólio. Permitimos que a usuária comprove sua capacidade técnica e construa independência de forma rápida e objetiva.",
                tone: "pink" as const,
              },
              {
                icon: Accessibility,
                title: "Acessibilidade Digital",
                desc:
                  "Interface leve, intuitiva e inclusiva. Projetada detalhadamente para funcionar com excelente desempenho em diferentes dispositivos e níveis de letramento digital.",
                tone: "blue" as const,
              },
            ].map((p) => {
              const bg = p.tone === "pink" ? "bg-trans-pink/15" : "bg-trans-blue/15";
              const fg =
                p.tone === "pink" ? "text-trans-pink-foreground" : "text-trans-blue-foreground";
              return (
                <div
                  key={p.title}
                  className="flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:shadow-md"
                >
                  <div className={`mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg ${bg}`}>
                    <p.icon className={`h-5 w-5 ${fg}`} />
                  </div>
                  <h3 className="text-base font-semibold text-neutral-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="scroll-mt-20 border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Badge tone="blue">COMO FUNCIONA · A JORNADA</Badge>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
            Da capacitação à contratação em três passos.
          </h2>

          <div className="relative mt-14">
            {/* connector line */}
            <div className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-trans-pink via-neutral-300 to-trans-blue md:block" />
            <div className="grid gap-10 md:grid-cols-3">
              {[
                {
                  icon: BookOpen,
                  step: "01",
                  title: "Capacitação Prática",
                  desc: "Trilhas de aprendizado focadas nas demandas reais do mercado de trabalho.",
                },
                {
                  icon: FolderKanban,
                  step: "02",
                  title: "Construção de Portfólio",
                  desc:
                    "Desenvolvimento de projetos reais e geração de certificações validadas pela plataforma.",
                },
                {
                  icon: Handshake,
                  step: "03",
                  title: "Encaminhamento Seguro",
                  desc: "Conexão direta dos talentos com as vagas afirmativas mapeadas.",
                },
              ].map((s) => (
                <div key={s.step} className="relative flex flex-col">
                  <div className="relative z-10 mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-xs font-bold tracking-wider text-neutral-700 shadow-sm">
                    {s.step}
                  </div>
                  <div className="rounded-xl border border-neutral-200 bg-white p-6">
                    <s.icon className="h-5 w-5 text-trans-blue-foreground" />
                    <h3 className="mt-4 text-base font-semibold text-neutral-900">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ECOSSISTEMA */}
      <section id="ecossistema" className="scroll-mt-20 border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <div className="rounded-2xl border border-neutral-200 bg-white p-10 shadow-sm md:p-14">
            <div className="flex flex-col items-center text-center">
              <Badge tone="pink">ECOSSISTEMA · PROPOSTA DE VALOR</Badge>
              <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">
                Conectando as Pontas do Mercado
              </h2>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-neutral-600">
                A Travessia é uma plataforma de aceleração de carreira e conexões seguras.
                Nossa proposta não é competir com os cursos ou consultorias de diversidade
                existentes, mas sim integrar o ecossistema: preparar a candidata para o
                mercado e garantir que o destino final seja um ambiente corporativo
                verdadeiramente acolhedor e inclusivo.
              </p>

              <div className="mt-10 flex w-full max-w-3xl items-center justify-between gap-4">
                <div className="flex flex-1 flex-col items-center rounded-lg border border-neutral-200 bg-neutral-50/60 px-4 py-5">
                  <GraduationCap className="h-5 w-5 text-trans-pink-foreground" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    Candidatas
                  </p>
                </div>
                <div className="hidden h-px flex-1 bg-gradient-to-r from-trans-pink to-trans-blue sm:block" />
                <div className="flex flex-1 flex-col items-center rounded-lg border border-neutral-200 bg-white px-4 py-5 shadow-sm">
                  <Network className="h-5 w-5 text-neutral-800" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    Travessia
                  </p>
                </div>
                <div className="hidden h-px flex-1 bg-gradient-to-r from-trans-blue to-trans-pink sm:block" />
                <div className="flex flex-1 flex-col items-center rounded-lg border border-neutral-200 bg-neutral-50/60 px-4 py-5">
                  <Briefcase className="h-5 w-5 text-trans-blue-foreground" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    Empresas
                  </p>
                </div>
              </div>

              <Link
                to="/cadastro"
                className="mt-10 rounded-md bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Fazer parte da Travessia
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-8 md:flex-row">
          <p className="text-sm text-neutral-500">© 2026 Travessia. Da margem ao mercado.</p>
          <div className="flex items-center gap-1 text-xs font-medium text-neutral-400">
            <span className="h-2 w-6 rounded-sm bg-trans-blue" />
            <span className="h-2 w-6 rounded-sm bg-trans-pink" />
            <span className="h-2 w-6 rounded-sm bg-white border border-neutral-200" />
            <span className="h-2 w-6 rounded-sm bg-trans-pink" />
            <span className="h-2 w-6 rounded-sm bg-trans-blue" />
          </div>
        </div>
      </footer>
    </div>
  );
}
