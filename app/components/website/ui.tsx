import type { Service } from "./data";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"} stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Icon({ kind }: { kind: Service }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {kind === "Mobile" ? (
        <><rect x="12" y="4" width="16" height="32" rx="4" /><path d="M17 8h6m-5 23h4M5 13a18 18 0 0 0 0 14m30-14a18 18 0 0 1 0 14" /></>
      ) : kind === "Home" ? (
        <><path d="m5 18 15-13 15 13M9 15v20h22V15M16 35V24h8v11" /><path d="M13 18a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0" /></>
      ) : (
        <><rect x="5" y="15" width="12" height="20" /><rect x="23" y="5" width="12" height="30" /><path d="M9 21h4m-4 6h4M27 11h4m-4 6h4m-4 6h4m-4 6h4M17 25h6" /></>
      )}
    </svg>
  );
}
