import { BRAND_NAME } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 64" className={cn("h-9 w-auto", className)} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
        <path d="M27 55 L32 62" strokeLinecap="round" fill="none" />
        <ellipse
          cx="21"
          cy="46"
          rx="8.5"
          ry="8"
          transform="rotate(-20 21 46)"
          className="fill-brand-peach"
        />
        <ellipse
          cx="23"
          cy="31"
          rx="8.5"
          ry="9"
          transform="rotate(-20 23 31)"
          className="fill-brand-mint"
        />
        <ellipse
          cx="26"
          cy="14"
          rx="8"
          ry="12"
          transform="rotate(-18 26 14)"
          className="fill-brand-blue"
        />
      </g>
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", light ? "text-background" : "text-primary")}>
      <LogoMark />
      <span
        lang="ar"
        dir="rtl"
        className="whitespace-nowrap font-display text-xl font-bold leading-tight"
      >
        {BRAND_NAME}
      </span>
    </span>
  );
}
