import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import "./styles/tema.css";
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import baixarDados from "./utils/baixarDados";
import parsearDados from "./utils/parsearDados";
import { mapearCliente, mapearConta, mapearAgencia } from "./utils/converterTipos";
import Layout from "./components/Layout";
import ListaClientes from "./pages/ListaClientes";
import DetalheCliente from "./pages/DetalheCliente";
import NovoCliente from "./pages/NovoCliente";
import type { Agencia } from "./types/agencia";
import type { Cliente } from "./types/cliente";
import type { Conta } from "./types/conta";

const urlCliente = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=clientes";
const urlConta = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=contas";
const urlAgencia = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=agencias";

function App() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [contas, setContas] = useState<Conta[]>([]);
  const [agencias, setAgencias] = useState<Agencia[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      try {
        const [clientesCSV, contasCSV, agenciasCSV] = await Promise.all([
          baixarDados(urlCliente),
          baixarDados(urlConta),
          baixarDados(urlAgencia),
        ]);

        const clientesConvertidos = mapearCliente(parsearDados<Record<string, string>>(clientesCSV));
        const contasConvertidas = mapearConta(parsearDados<Record<string, string>>(contasCSV));
        const agenciasConvertidas = mapearAgencia(parsearDados<Record<string, string>>(agenciasCSV));

        if (!ativo) {
          return;
        }

        setClientes((atuais) => [...clientesConvertidos, ...atuais]);
        setContas(contasConvertidas);
        setAgencias(agenciasConvertidas);
      } catch {
        if (ativo) {
          setErro("Não foi possível carregar os dados. Verifique sua conexão e tente novamente.");
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarDados();

    return () => {
      ativo = false;
    };
  }, []);

  function adicionarCliente(novoCliente: Cliente) {
    setClientes((atuais) => [...atuais, novoCliente]);
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={<ListaClientes clientes={clientes} carregando={carregando} erro={erro} />}
        />
        <Route
          path="/clientes/novo"
          element={
            <NovoCliente clientes={clientes} agencias={agencias} onCadastrar={adicionarCliente} />
          }
        />
        <Route
          path="/clientes/:id"
          element={
            <DetalheCliente
              clientes={clientes}
              contas={contas}
              agencias={agencias}
              carregando={carregando}
              erro={erro}
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default App;