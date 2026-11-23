import type { Cliente } from "../types/cliente";
import type { Agencia } from "../types/agencia";
import type { Conta } from "../types/conta";

type linhaCSV = Record<string, string>;

export function mapearCliente(dados: linhaCSV[]): Cliente[]{
    return dados.map(item => ({    
            id: item.id,
            cpfCnpj: item.cpfCnpj,
            rg: item.rg || undefined,
            dataNascimento: new Date(item.dataNascimento),
            nome: item.nome,
            nomeSocial: item.nomeSocial || undefined,
            email: item.email,
            endereco: item.endereco,
            rendaAnual: Number(item.rendaAnual),
            patrimonio: Number(item.patrimonio),
            estadoCivil: item.estadoCivil as Cliente["estadoCivil"],
            codigoAgencia: Number(item.codigoAgencia)
        })
    );
}

export function mapearConta(dados: linhaCSV[]): Conta[]{
    return dados.map(item => ({
        id: item.id,
        cpfCnpjCliente: item.cpfCnpjCliente,
        tipo: item.tipo as Conta["tipo"],
        saldo: Number(item.saldo),
        limiteCredito: Number(item.limiteCredito),
        creditoDisponivel: Number(item.creditoDisponivel)
    })
    )
}

export function mapearAgencia(dados: linhaCSV[]): Agencia[]{
    return dados.map(item => ({
        id: item.id,
        codigo: Number(item.codigo),
        nome: item.nome,
        endereco: item.endereco
    }));
}