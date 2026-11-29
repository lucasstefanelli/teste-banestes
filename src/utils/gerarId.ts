import type { Cliente } from "../types/cliente";

const prefixo = "CLI-";
const padraoId = /^CLI-(\d+)$/i;

export function gerarProximoIdCliente(clientes: Cliente[]): string {
  let maiorNumero = 0;
  let largura = 3;

  for (const cliente of clientes) {
    const correspondencia = padraoId.exec(cliente.id);

    if (correspondencia) {
      const numero = Number(correspondencia[1]);

      if (numero >= maiorNumero) {
        maiorNumero = numero;
        largura = Math.max(largura, correspondencia[1].length);
      }
    }
  }

  return `${prefixo}${String(maiorNumero + 1).padStart(largura, "0")}`;
}