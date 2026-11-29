import Table from "react-bootstrap/Table"; 
import type { Cliente } from "../types/cliente";

interface TabelaProps {
    clientes: Cliente[],
    headers: string[]
}

export default function Tabela({clientes, headers}: TabelaProps){
    const larguras = ["25%", "45%", "30%"];

    const listaClientes = clientes.map(cliente => {
        return (
            <tr key={cliente.id}>  
                <td className="py-3 px-4 text-truncate">{cliente.id}</td>
                <td className="py-3 px-4 text-truncate">{cliente.nome}</td>
                <td className="py-3 px-4 text-truncate">{cliente.cpfCnpj}</td>
            </tr>
        )
    });

    const nomeColunas = headers.map((header, index) => {
        return (
            <th key={index} className="py-3 px-4" style={{ width: larguras[index] }}>{header}</th>
        );
    });
    
    return (
        <div className="rounded-4 overflow-hidden border bg-white shadow-sm">
            <Table responsive="md" hover className="mb-0 align-middle w-100" style={{ tableLayout: "fixed" }}>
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