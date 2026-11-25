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
import { Col, Container, Row } from "react-bootstrap";

function App() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [busca, setBusca] = useState<string>("");

  const termoBusca = busca.toLowerCase().trim();
  const termoNumerico = busca.replace(/\D/g, "");

  const clientesFiltrados = clientes.filter((cliente) => {
    return (
      cliente.nome.toLowerCase().includes(termoBusca) ||
      (termoNumerico !== "" && cliente.cpfCnpj.includes(termoNumerico))
    );
  });
  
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
            <Input placeholder="Digite o nome..." value={busca} onChange={(e) => setBusca(e.target.value)}/>
          </Col>
        </Row>
        <Row>
          <Col>
            <Tabela clientes={clientesFiltrados} headers={["ID", "Nome", "CPF/CNPJ"]}/>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default App
