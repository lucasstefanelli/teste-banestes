import baixarDados from "./utils/baixarDados";
import { useEffect } from "react";
import parsearDados from "./utils/parsearDados";

const urlCliente = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=clientes";
const urlConta = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=contas";
const urlAgencia = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=agencias";

import { mapearCliente, mapearConta, mapearAgencia } from "./utils/converterTipos";

function App() {
  useEffect(() => {
    async function carregarDados(){
      const clientes = await baixarDados(urlCliente);
      const clientesParseados = parsearDados<Record<string, string>>(clientes);
      const clientesConvertidos = mapearCliente(clientesParseados);
      console.log(clientesConvertidos);

      const contas = await baixarDados(urlConta);
      const contasParseadas = parsearDados<Record<string, string>>(contas);
      const contasConvertidas = mapearConta(contasParseadas);
      console.log(contasConvertidas);

      const agencias = await baixarDados(urlAgencia);
      const agenciasParseadas = parsearDados<Record<string, string>>(agencias);
      const agenciasConvertidas = mapearAgencia(agenciasParseadas);
      console.log(agenciasConvertidas);
    }

    carregarDados();
  }, []);

  return (
    <>
      <section id="center">
        <div>
          <h1>Teste Banestes</h1>
        </div>
      </section>
    </>
  )
}

export default App
