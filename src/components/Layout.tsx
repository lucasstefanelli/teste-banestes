import { useState } from "react";
import { Button, Offcanvas } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  const [menuAberto, setMenuAberto] = useState<boolean>(false);
  const [sidebarRecolhida, setSidebarRecolhida] = useState<boolean>(false);

  return (
    <div className="layout">
      <aside className={`sidebar d-none d-lg-block ${sidebarRecolhida ? "sidebar-recolhida" : ""}`}>
        <Sidebar
          recolhida={sidebarRecolhida}
          onAlternar={() => setSidebarRecolhida((atual) => !atual)}
        />
      </aside>

      <div className="layout-principal">
        <header className="topo-mobile d-flex d-lg-none align-items-center gap-2 px-3 py-2">
          <Button
            variant="link"
            className="text-white fs-4 p-0 text-decoration-none"
            aria-label="Abrir menu"
            onClick={() => setMenuAberto(true)}
          >
            ☰
          </Button>
          <span className="sidebar-logo-texto">BANCO</span>
        </header>

        <main className="conteudo">
          <Outlet />
        </main>
      </div>

      <Offcanvas
        show={menuAberto}
        onHide={() => setMenuAberto(false)}
        placement="start"
        className="sidebar-offcanvas"
      >
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title className="visually-hidden">Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Sidebar onNavegar={() => setMenuAberto(false)} />
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
}