import { somenteDigitos } from "./validarDocumento";

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatarMoeda(valor: number): string {
  return Number.isFinite(valor) ? formatadorMoeda.format(valor) : "—";
}

export function formatarData(data: Date): string {
  if (!(data instanceof Date) || Number.isNaN(data.getTime())) {
    return "—";
  }
  return data.toLocaleDateString("pt-BR");
}

export function formatarCpfCnpj(valor: string): string {
  const digitos = somenteDigitos(valor);

  if (digitos.length === 11) {
    return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  }

  if (digitos.length === 14) {
    return digitos.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
  }

  return valor;
}