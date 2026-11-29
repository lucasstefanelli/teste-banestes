import { Alert, Breadcrumb, Col, Container, Row, Spinner } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { Link, useParams } from "react-router-dom";
import { formatarCpfCnpj, formatarData, formatarMoeda } from "../utils/formatadores";
import { somenteDigitos } from "../utils/validarDocumento";
import type { Agencia } from "../types/agencia";
import type { Cliente } from "../types/cliente";
import type { Conta } from "../types/conta";

interface DetalheClienteProps {
  clientes: Cliente[];
  contas: Conta[];
  agencias: Agencia[];
  carregando: boolean;
  erro: string | null;
}

interface CampoProps {
  rotulo: string;
  valor: string;
}

function Campo({ rotulo, valor }: CampoProps) {
  return (
    <div className="col-12 col-md-6 mb-4">
      <dt className="rotulo-campo mb-1">{rotulo}</dt>
      <dd className="mb-0 text-break">{valor}</dd>
    </div>
  );
}

function obterIniciais(nome: string): string {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

function formatarTipoConta(tipo: Conta["tipo"]): string {
  return tipo === "corrente" ? "Corrente" : "Poupança";
}

export default function DetalheCliente({
  clientes,
  contas,
  agencias,
  carregando,
  erro,
}: DetalheClienteProps) {
  const { id } = useParams<{ id: string }>();
  const cliente = clientes.find((c) => c.id === id);

  const contasDoCliente = cliente
    ? contas.filter(
        (conta) => somenteDigitos(conta.cpfCnpjCliente) === somenteDigitos(cliente.cpfCnpj)
      )
    : [];

  const agenciaDoCliente = cliente
    ? agencias.find((agencia) => agencia.codigo === cliente.codigoAgencia)
    : undefined;

  function renderizarConteudo() {
    if (!cliente) {
      if (carregando) {
        return (
          <section className="card-tema p-5 text-center" role="status">
            <Spinner animation="border" size="sm" className="me-2" />
            Carregando cliente...
          </section>
        );
      }

      return (
        <section className="card-tema p-4">
          <p className="mb-0">Cliente não encontrado.</p>
        </section>
      );
    }

    return (
      <>
        <section className="card-tema p-4 mb-4" aria-label="Resumo do cliente">
          <div className="d-flex align-items-center gap-3">
            <div className="avatar-cliente" aria-hidden="true">
              {obterIniciais(cliente.nome)}
            </div>
            <div className="min-w-0">
              <h2 className="h4 mb-1 titulo-pagina text-break">{cliente.nome}</h2>
              <p className="subtitulo-pagina mb-0">{formatarCpfCnpj(cliente.cpfCnpj)}</p>
            </div>
          </div>
        </section>

        <section className="card-tema p-4 mb-4" aria-labelledby="titulo-informacoes">
          <h2 id="titulo-informacoes" className="h5 titulo-pagina mb-4">
            Informações
          </h2>
          <dl className="row mb-0">
            <Campo rotulo="ID" valor={cliente.id} />
            <Campo rotulo="Nome" valor={cliente.nome} />
            <Campo rotulo="Nome social" valor={cliente.nomeSocial || "—"} />
            <Campo rotulo="CPF/CNPJ" valor={formatarCpfCnpj(cliente.cpfCnpj)} />
            <Campo rotulo="RG" valor={cliente.rg || "—"} />
            <Campo rotulo="Data de nascimento" valor={formatarData(cliente.dataNascimento)} />
            <Campo rotulo="Estado civil" valor={cliente.estadoCivil} />
            <Campo rotulo="E-mail" valor={cliente.email} />
            <Campo rotulo="Endereço" valor={cliente.endereco} />
            <Campo rotulo="Renda anual" valor={formatarMoeda(cliente.rendaAnual)} />
            <Campo rotulo="Patrimônio" valor={formatarMoeda(cliente.patrimonio)} />
            <Campo rotulo="Código da agência" valor={String(cliente.codigoAgencia)} />
          </dl>
        </section>

        <section className="card-tema p-4 mb-4" aria-labelledby="titulo-agencia">
          <h2 id="titulo-agencia" className="h5 titulo-pagina mb-4">
            Agência
          </h2>
          {agenciaDoCliente ? (
            <dl className="row mb-0">
              <Campo rotulo="ID" valor={agenciaDoCliente.id} />
              <Campo rotulo="Código" valor={String(agenciaDoCliente.codigo)} />
              <Campo rotulo="Nome" valor={agenciaDoCliente.nome} />
              <Campo rotulo="Endereço" valor={agenciaDoCliente.endereco} />
            </dl>
          ) : (
            <p className="subtitulo-pagina mb-0">Agência não encontrada para este cliente.</p>
          )}
        </section>

        <section className="card-tema overflow-hidden" aria-labelledby="titulo-contas">
          <h2 id="titulo-contas" className="h5 titulo-pagina p-4 pb-3 mb-0">
            Contas bancárias
          </h2>
          {contasDoCliente.length > 0 ? (
            <Table responsive hover className="mb-0 align-middle">
              <caption className="visually-hidden">Contas bancárias do cliente</caption>
              <thead className="table-light">
                <tr>
                  <th scope="col" className="py-3 px-4">ID</th>
                  <th scope="col" className="py-3 px-4">Tipo</th>
                  <th scope="col" className="py-3 px-4 text-nowrap">Saldo</th>
                  <th scope="col" className="py-3 px-4 text-nowrap">Limite de crédito</th>
                  <th scope="col" className="py-3 px-4 text-nowrap">Crédito disponível</th>
                </tr>
              </thead>
              <tbody>
                {contasDoCliente.map((conta) => (
                  <tr key={conta.id}>
                    <td className="py-3 px-4 text-break">{conta.id}</td>
                    <td className="py-3 px-4">{formatarTipoConta(conta.tipo)}</td>
                    <td className="py-3 px-4 text-nowrap">{formatarMoeda(conta.saldo)}</td>
                    <td className="py-3 px-4 text-nowrap">{formatarMoeda(conta.limiteCredito)}</td>
                    <td className="py-3 px-4 text-nowrap">{formatarMoeda(conta.creditoDisponivel)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="subtitulo-pagina px-4 pb-4 mb-0">
              Este cliente não possui contas bancárias.
            </p>
          )}
        </section>
      </>
    );
  }

  return (
    <Container className="py-4 px-3 px-md-4">
      <Breadcrumb className="mb-3">
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
          Clientes
        </Breadcrumb.Item>
        <Breadcrumb.Item active>{cliente ? cliente.nome : "Detalhes"}</Breadcrumb.Item>
      </Breadcrumb>

      <Row className="align-items-center g-3">
        <Col>
          <h1 className="titulo-pagina h2 mb-1">Detalhes do cliente</h1>
          <p className="subtitulo-pagina mb-0">
            Veja todas as informações cadastradas para este cliente.
          </p>
        </Col>
        <Col xs="auto">
          <Link to="/" className="btn btn-contorno">
            Voltar
          </Link>
        </Col>
      </Row>

      <hr className="divisor-pagina my-4" />

      {erro && (
        <Alert variant="danger" role="alert">
          {erro}
        </Alert>
      )}

      {renderizarConteudo()}
    </Container>
  );
}