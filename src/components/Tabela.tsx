import Table from "react-bootstrap/Table";
import { Link } from "react-router-dom";
import { formatarCpfCnpj } from "../utils/formatadores";
import type { Cliente } from "../types/cliente";

interface TabelaProps {
    clientes: Cliente[],
    headers: string[]
}

export default function Tabela({clientes, headers}: TabelaProps){
    const larguras = ["20%", "30%", "20%", "15%"];

    const listaClientes = clientes.map(cliente => {
        return (
            <tr key={cliente.id}>
                <td className="py-3 px-4 text-truncate">{cliente.id}</td>
                <td className="py-3 px-4 text-truncate">{cliente.nome}</td>
                <td className="py-3 px-4 text-truncate">{formatarCpfCnpj(cliente.cpfCnpj)}</td>
                <td className="py-3 px-4 text-truncate">
                    <Link
                        to={`/clientes/${cliente.id}`}
                        className="btn btn-primario"
                        aria-label={`Ver mais sobre ${cliente.nome}`}
                    >
                        Ver mais
                    </Link>
                </td>
            </tr>
        )
    });

    const nomeColunas = headers.map((header, index) => {
        return (
            <th key={index} scope="col" className="py-3 px-4" style={{ width: larguras[index] }}>{header}</th>
        );
    });

    nomeColunas.push(
        <th key={nomeColunas.length} scope="col" className="py-3 px-4" style={{ width: larguras[nomeColunas.length] }}>
            <span className="visually-hidden">Ações</span>
        </th>
    )

    return (
        <div className="card-tema overflow-hidden">
            <Table responsive="md" hover className="mb-0 align-middle w-100" style={{ tableLayout: "fixed" }}>
                <caption className="visually-hidden">Lista de clientes</caption>
                <thead className="table-light">
                    <tr>
                        {nomeColunas}
                    </tr>
                </thead>
                <tbody>
                    {listaClientes}
                </tbody>
            </Table>
        </div>
    )
}