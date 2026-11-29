import { z } from "zod";
import { somenteDigitos, validarCpfCnpj } from "../utils/validarDocumento";

export const estadosCivis = ["Solteiro", "Casado", "Viúvo", "Divorciado"] as const;

function numeroNaoNegativo(valor: string): boolean {
  if (valor.trim() === "") {
    return false;
  }
  const numero = Number(valor);
  return Number.isFinite(numero) && numero >= 0;
}

function dataValida(valor: string): boolean {
  const data = new Date(`${valor}T00:00:00`);
  if (Number.isNaN(data.getTime())) {
    return false;
  }
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  return data <= hoje && data.getFullYear() >= 1900;
}

export function criarClienteSchema(documentosExistentes: string[], codigosAgencia: number[]) {
  return z.object({
    nome: z
      .string()
      .trim()
      .min(3, "Informe o nome completo (mínimo de 3 caracteres).")
      .max(100, "O nome deve ter no máximo 100 caracteres."),
    nomeSocial: z.string().trim().max(100, "O nome social deve ter no máximo 100 caracteres."),
    cpfCnpj: z
      .string()
      .trim()
      .min(1, "Informe o CPF ou CNPJ.")
      .refine((valor) => validarCpfCnpj(valor), { message: "CPF ou CNPJ inválido." })
      .refine((valor) => !documentosExistentes.includes(somenteDigitos(valor)), {
        message: "Já existe um cliente com este CPF/CNPJ.",
      }),
    rg: z.string().trim().max(20, "O RG deve ter no máximo 20 caracteres."),
    dataNascimento: z
      .string()
      .min(1, "Informe a data de nascimento.")
      .refine(dataValida, { message: "Informe uma data válida que não seja futura." }),
    estadoCivil: z
      .string()
      .refine((valor) => (estadosCivis as readonly string[]).includes(valor), {
        message: "Selecione o estado civil.",
      }),
    email: z
      .string()
      .trim()
      .min(1, "Informe o e-mail.")
      .refine((valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor), {
        message: "Informe um e-mail válido.",
      }),
    endereco: z.string().trim().min(5, "Informe o endereço completo."),
    rendaAnual: z.string().refine(numeroNaoNegativo, {
      message: "Informe um valor igual ou maior que zero.",
    }),
    patrimonio: z.string().refine(numeroNaoNegativo, {
      message: "Informe um valor igual ou maior que zero.",
    }),
    codigoAgencia: z
      .string()
      .refine((valor) => valor !== "" && codigosAgencia.includes(Number(valor)), {
        message: "Selecione uma agência.",
      }),
  });
}

export type ClienteFormulario = z.infer<ReturnType<typeof criarClienteSchema>>;