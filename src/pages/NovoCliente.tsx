import { useMemo } from "react";
import { Breadcrumb, Button, Col, Container, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import CampoFormulario from "../components/CampoFormulario";
import {
  criarClienteSchema,
  estadosCivis,
  type ClienteFormulario,
} from "../schema/clienteSchema";
import { gerarProximoIdCliente } from "../utils/gerarId";
import { somenteDigitos } from "../utils/validarDocumento";
import type { Agencia } from "../types/agencia";
import type { Cliente } from "../types/cliente";

interface NovoClienteProps {
  clientes: Cliente[];
  agencias: Agencia[];
  onCadastrar: (cliente: Cliente) => void;
}

export default function NovoCliente({ clientes, agencias, onCadastrar }: NovoClienteProps) {
  const navigate = useNavigate();

  const schema = useMemo(() => {
    return criarClienteSchema(
      clientes.map((cliente) => somenteDigitos(cliente.cpfCnpj)),
      agencias.map((agencia) => agencia.codigo)
    );
  }, [clientes, agencias]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ClienteFormulario>({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: "",
      nomeSocial: "",
      cpfCnpj: "",
      rg: "",
      dataNascimento: "",
      estadoCivil: "",
      email: "",
      endereco: "",
      rendaAnual: "",
      patrimonio: "",
      codigoAgencia: "",
    },
  });

  function aoEnviar(dados: ClienteFormulario) {
    const novoCliente: Cliente = {
      id: gerarProximoIdCliente(clientes),
      cpfCnpj: somenteDigitos(dados.cpfCnpj),
      rg: dados.rg,
      dataNascimento: new Date(`${dados.dataNascimento}T00:00:00`),
      nome: dados.nome,
      nomeSocial: dados.nomeSocial || undefined,
      email: dados.email,
      endereco: dados.endereco,
      rendaAnual: Number(dados.rendaAnual),
      patrimonio: Number(dados.patrimonio),
      estadoCivil: dados.estadoCivil as Cliente["estadoCivil"],
      codigoAgencia: Number(dados.codigoAgencia),
    };

    onCadastrar(novoCliente);
    navigate(`/clientes/${novoCliente.id}`);
  }

  const hoje = new Date().toISOString().split("T")[0];

  return (
    <Container className="py-4 px-3 px-md-4">
      <Breadcrumb className="mb-3">
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
          Clientes
        </Breadcrumb.Item>
        <Breadcrumb.Item active>Novo cliente</Breadcrumb.Item>
      </Breadcrumb>

      <h1 className="titulo-pagina h2 mb-1">Novo cliente</h1>
      <p className="subtitulo-pagina mb-0">
        Preencha os dados abaixo para cadastrar um novo cliente.
      </p>

      <hr className="divisor-pagina my-4" />

      <form noValidate onSubmit={handleSubmit(aoEnviar)}>
        <section className="card-tema p-4 mb-4" aria-labelledby="titulo-pessoais">
          <h2 id="titulo-pessoais" className="h5 titulo-pagina mb-4">
            Dados pessoais
          </h2>
          <Row>
            <Col md={6}>
              <CampoFormulario
                id="nome"
                label="Nome"
                autoComplete="name"
                registro={register("nome")}
                erro={errors.nome?.message}
              />
            </Col>
            <Col md={6}>
              <CampoFormulario
                id="nomeSocial"
                label="Nome social (opcional)"
                registro={register("nomeSocial")}
                erro={errors.nomeSocial?.message}
              />
            </Col>
            <Col md={6}>
              <CampoFormulario
                id="cpfCnpj"
                label="CPF/CNPJ"
                inputMode="numeric"
                ajuda="Pode digitar com ou sem pontuação."
                registro={register("cpfCnpj")}
                erro={errors.cpfCnpj?.message}
              />
            </Col>
            <Col md={6}>
              <CampoFormulario
                id="rg"
                label="RG"
                registro={register("rg")}
                erro={errors.rg?.message}
              />
            </Col>
            <Col md={6}>
              <CampoFormulario
                id="dataNascimento"
                label="Data de nascimento"
                tipo="date"
                max={hoje}
                autoComplete="bday"
                registro={register("dataNascimento")}
                erro={errors.dataNascimento?.message}
              />
            </Col>
            <Col md={6}>
              <CampoFormulario
                id="estadoCivil"
                label="Estado civil"
                selecao
                registro={register("estadoCivil")}
                erro={errors.estadoCivil?.message}
              >
                <option value="">Selecione...</option>
                {estadosCivis.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </CampoFormulario>
            </Col>
          </Row>
        </section>

        <section className="card-tema p-4 mb-4" aria-labelledby="titulo-contato">
          <h2 id="titulo-contato" className="h5 titulo-pagina mb-4">
            Contato
          </h2>
          <Row>
            <Col md={6}>
              <CampoFormulario
                id="email"
                label="E-mail"
                tipo="email"
                autoComplete="email"
                registro={register("email")}
                erro={errors.email?.message}
              />
            </Col>
            <Col md={6}>
              <CampoFormulario
                id="endereco"
                label="Endereço"
                autoComplete="street-address"
                registro={register("endereco")}
                erro={errors.endereco?.message}
              />
            </Col>
          </Row>
        </section>

        <section className="card-tema p-4 mb-4" aria-labelledby="titulo-financeiro">
          <h2 id="titulo-financeiro" className="h5 titulo-pagina mb-4">
            Dados financeiros
          </h2>
          <Row>
            <Col md={6}>
              <CampoFormulario
                id="rendaAnual"
                label="Renda anual (R$)"
                tipo="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                registro={register("rendaAnual")}
                erro={errors.rendaAnual?.message}
              />
            </Col>
            <Col md={6}>
              <CampoFormulario
                id="patrimonio"
                label="Patrimônio (R$)"
                tipo="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                registro={register("patrimonio")}
                erro={errors.patrimonio?.message}
              />
            </Col>
            <Col md={6}>
              <CampoFormulario
                id="codigoAgencia"
                label="Agência"
                selecao
                registro={register("codigoAgencia")}
                erro={errors.codigoAgencia?.message}
              >
                <option value="">Selecione...</option>
                {agencias.map((agencia) => (
                  <option key={agencia.id} value={agencia.codigo}>
                    {agencia.codigo} - {agencia.nome}
                  </option>
                ))}
              </CampoFormulario>
            </Col>
          </Row>
        </section>

        <div className="d-flex justify-content-end gap-2">
          <Link to="/" className="btn btn-contorno">
            Cancelar
          </Link>
          <Button type="submit" className="btn-primario" disabled={isSubmitting}>
            Cadastrar cliente
          </Button>
        </div>
      </form>
    </Container>
  );
}