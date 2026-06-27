import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/travessia-logo.png.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-3 ${className}`}>
      <img
        src={logoAsset.url}
        alt="Travessia"
        className="h-10 w-10 rounded-lg object-contain"
      />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-ink">Travessia</span>
        <span className="mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-neutral-500">
          {"\n"}
        </span>
      </span>
    </Link>
  );
}
