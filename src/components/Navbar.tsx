import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const links = [
  { to: "/#sobre", label: "Sobre" },
  { to: "/#pilares", label: "Pilares" },
  { to: "/#como-funciona", label: "Como Funciona" },
  { to: "/#ecossistema", label: "Ecossistema" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-6 px-6">
        {/* Left: logo */}
        <div className="flex items-center">
          <Logo />
        </div>

        {/* Center: links uniformly spaced */}
        <div className="hidden items-center justify-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.to}
              href={l.to}
              className="text-sm font-medium text-neutral-600 transition hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right: auth */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden rounded-md border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:border-trans-blue hover:text-trans-blue-foreground sm:inline-flex"
          >
            Login
          </Link>
          <Link
            to="/cadastro"
            className="relative inline-flex items-center overflow-hidden rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/90"
          >
            <span className="relative z-10">Participar</span>
            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-trans-blue via-trans-pink to-trans-blue" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
