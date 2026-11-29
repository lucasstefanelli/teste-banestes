import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import baixarDados from "./utils/baixarDados";
import { useEffect, useState } from "react";
import parsearDados from "./utils/parsearDados";
import Tabela from "./components/Tabela";
import Input from "./components/Input";
import type { Cliente } from "./types/cliente";

const urlCliente = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=clientes";
const urlConta = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=contas";
const urlAgencia = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=agencias";

import { mapearCliente, mapearConta, mapearAgencia } from "./utils/converterTipos";
import { Col, Container, Pagination, Row } from "react-bootstrap";

function App() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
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
  
  useEffect(() => {
    async function carregarDados(){
      const clientesCSV = await baixarDados(urlCliente);
      const clientesParseados = parsearDados<Record<string, string>>(clientesCSV);
      const clientesConvertidos = mapearCliente(clientesParseados);
      setClientes(clientesConvertidos);
      console.log(clientesConvertidos);
    }

    carregarDados();
  }, []);

  return (
    <div className="fundo-principal min-vh-100">
      <Container className="pb-4">
        <Row>
          <Col className="pt-4">
            <Input placeholder="Digite o nome..." value={busca} onChange={handleBusca}/>
          </Col>
        </Row>
        <Row>
          <Col>
            <Tabela clientes={clientesPaginados} headers={["ID", "Nome", "CPF/CNPJ"]}/>
          </Col>
        </Row>
        {totalPaginas > 1 && (
          <Row className="mt-3">
            <Col className="d-flex justify-content-end">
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
                  <Pagination.Prev
                    disabled={paginaAtual === 1}
                    onClick={() => setPaginaAtual(paginaAtual - 1)}
                  />
                  <Pagination.Item active>
                    {paginaAtual}
                  </Pagination.Item>
                  <Pagination.Next
                    disabled={paginaAtual === totalPaginas}
                    onClick={() => setPaginaAtual(paginaAtual + 1)}
                  />
                </Pagination>
              </div>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  )
}

export default App