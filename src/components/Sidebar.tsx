import { NavLink } from "react-router-dom";

interface SidebarProps {
  recolhida?: boolean;
  onAlternar?: () => void;
  onNavegar?: () => void;
}

export default function Sidebar({ recolhida = false, onAlternar, onNavegar }: SidebarProps) {
  return (
    <div className="d-flex flex-column h-100">
      <div className={`sidebar-topo ${recolhida ? "sidebar-topo-recolhido" : ""}`}>
        <div className="d-flex align-items-center gap-2">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 10 12 4l9 6" />
            <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" />
            <path d="M3 20h18" />
          </svg>
          {!recolhida && <span className="sidebar-logo-texto">BANCO</span>}
        </div>
        {onAlternar && (
          <button
            type="button"
            className="sidebar-alternar"
            onClick={onAlternar}
            aria-label={recolhida ? "Expandir menu" : "Recolher menu"}
            aria-expanded={!recolhida}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}
      </div>
      <nav aria-label="Navegação principal" className="sidebar-nav">
        <NavLink
          to="/"
          className="sidebar-link"
          onClick={onNavegar}
          title={recolhida ? "Clientes" : undefined}
          aria-label={recolhida ? "Clientes" : undefined}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          {!recolhida && <span>Clientes</span>}
        </NavLink>
      </nav>
    </div>
  );
}