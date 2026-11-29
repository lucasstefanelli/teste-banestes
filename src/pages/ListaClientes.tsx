import { useState } from "react";
import { Alert, Col, Container, Pagination, Row, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import Tabela from "../components/Tabela";
import Input from "../components/Input";
import type { Cliente } from "../types/cliente";

interface ListaClientesProps {
  clientes: Cliente[];
  carregando: boolean;
  erro: string | null;
}

export default function ListaClientes({ clientes, carregando, erro }: ListaClientesProps) {
  const [busca, setBusca] = useState<string>("");
  const [paginaAtual, setPaginaAtual] = useState<number>(1);

  const itensPorPagina = 10;

  const termoBusca = busca.toLowerCase().trim();
  const termoNumerico = busca.replace(/\D/g, "");

  const clientesFiltrados = clientes.filter((cliente) => {
    return (
      cliente.nome.toLowerCase().includes(termoBusca) ||
      (termoNumerico !== "" && cliente.cpfCnpj.includes(termoNumerico))
    );
  });

  const totalPaginas = Math.ceil(clientesFiltrados.length / itensPorPagina);
  const indiceInicio = (paginaAtual - 1) * itensPorPagina;
  const clientesPaginados = clientesFiltrados.slice(
    indiceInicio,
    indiceInicio + itensPorPagina
  );

  function handleBusca(e: React.ChangeEvent<HTMLInputElement>) {
    setBusca(e.target.value);
    setPaginaAtual(1);
  }

  function renderizarConteudo() {
    if (carregando && clientes.length === 0) {
      return (
        <div className="card-tema p-5 text-center" role="status">
          <Spinner animation="border" size="sm" className="me-2" />
          Carregando clientes...
        </div>
      );
    }

    if (clientesFiltrados.length === 0) {
      return (
        <div className="card-tema p-5 text-center subtitulo-pagina">
          {erro ? "Nenhum cliente disponível." : "Nenhum cliente encontrado para a busca informada."}
        </div>
      );
    }

    return (
      <Tabela clientes={clientesPaginados} headers={["ID", "Nome", "CPF/CNPJ"]} />
    );
  }

  return (
    <Container className="py-4 px-3 px-md-4">
      <Row className="align-items-center g-3">
        <Col>
          <h1 className="titulo-pagina h2 mb-1">Clientes</h1>
          <p className="subtitulo-pagina mb-0">
            Pesquise por nome ou CPF/CNPJ e acesse os detalhes de cada cliente.
          </p>
        </Col>
        <Col xs="auto">
          <Link to="/clientes/novo" className="btn btn-primario">
            Novo cliente
          </Link>
        </Col>
      </Row>

      <hr className="divisor-pagina my-4" />

      {erro && (
        <Alert variant="danger" role="alert">
          {erro}
        </Alert>
      )}

      <Row>
        <Col>
          <Input
            placeholder="Digite o nome ou CPF/CNPJ..."
            value={busca}
            onChange={handleBusca}
          />
        </Col>
      </Row>
      <Row>
        <Col>{renderizarConteudo()}</Col>
      </Row>
      {totalPaginas > 1 && (
        <Row className="mt-3">
          <Col className="d-flex justify-content-end">
            <nav aria-label="Paginação da lista de clientes">
              <div className="rounded-4 overflow-hidden border bg-white shadow-sm">
                <Pagination
                  className="mb-0"
                  style={
                    {
                      "--bs-pagination-color": "#212529",
                      "--bs-pagination-bg": "#ffffff",
                      "--bs-pagination-border-width": "0px",
                      "--bs-pagination-hover-color": "#000000",
                      "--bs-pagination-hover-bg": "#f8f9fa",
                      "--bs-pagination-active-color": "#ffffff",
                      "--bs-pagination-active-bg": "#212529",
                      "--bs-pagination-active-border-color": "#212529",
                      "--bs-pagination-disabled-color": "#adb5bd",
                      "--bs-pagination-disabled-bg": "#ffffff",
                      "--bs-pagination-focus-box-shadow": "none",
                    } as React.CSSProperties
                  }
                >
                  <Pagination.Item
                    aria-label="Página anterior"
                    disabled={paginaAtual === 1}
                    onClick={() => setPaginaAtual(paginaAtual - 1)}
                  >
                    ‹
                  </Pagination.Item>
                  <Pagination.Item active activeLabel="(página atual)">
                    {paginaAtual} de {totalPaginas}
                  </Pagination.Item>
                  <Pagination.Item
                    aria-label="Próxima página"
                    disabled={paginaAtual === totalPaginas}
                    onClick={() => setPaginaAtual(paginaAtual + 1)}
                  >
                    ›
                  </Pagination.Item>
                </Pagination>
              </div>
            </nav>
          </Col>
        </Row>
      )}
    </Container>
  );
}