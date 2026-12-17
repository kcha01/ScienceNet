import type { ReactNode } from "react";

const shapes = {
  orbit: <><circle cx="12" cy="12" r="5" /><ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(-36 12 12)" /><circle cx="19.5" cy="6.5" r="1.3" fill="currentColor" stroke="none" /></>,
  down: <path d="M12 5v14m-5-5 5 5 5-5" />,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  external: <path d="M6 18 18 6M8 6h10v10" />,
  search: <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4" /></>,
  target: <><circle cx="12" cy="12" r="6" /><path d="M12 2v5m0 10v5M2 12h5m10 0h5" /></>,
  database: <><ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>,
  expand: <path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4" />,
} satisfies Record<string, ReactNode>;

export function ScienceIcon({ name, className = "size-4" }: { name: keyof typeof shapes; className?: string }) {
  return (
    <svg aria-hidden="true" className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {shapes[name]}
    </svg>
  );
}
