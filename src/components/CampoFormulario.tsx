import type { HTMLAttributes, ReactNode } from "react";
import { Form } from "react-bootstrap";
import type { UseFormRegisterReturn } from "react-hook-form";

interface CampoFormularioProps {
  id: string;
  label: string;
  registro: UseFormRegisterReturn;
  erro?: string;
  ajuda?: string;
  tipo?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  step?: string;
  min?: string;
  max?: string;
  selecao?: boolean;
  children?: ReactNode;
}

export default function CampoFormulario({
  id,
  label,
  registro,
  erro,
  ajuda,
  tipo = "text",
  inputMode,
  autoComplete,
  step,
  min,
  max,
  selecao = false,
  children,
}: CampoFormularioProps) {
  const idErro = `erro-${id}`;
  const idAjuda = `ajuda-${id}`;
  const descricao = erro ? idErro : ajuda ? idAjuda : undefined;

  return (
    <Form.Group className="mb-4" controlId={id}>
      <Form.Label>{label}</Form.Label>
      {selecao ? (
        <Form.Select isInvalid={!!erro} aria-describedby={descricao} {...registro}>
          {children}
        </Form.Select>
      ) : (
        <Form.Control
          type={tipo}
          inputMode={inputMode}
          autoComplete={autoComplete}
          step={step}
          min={min}
          max={max}
          isInvalid={!!erro}
          aria-describedby={descricao}
          {...registro}
        />
      )}
      {ajuda && !erro && (
        <Form.Text id={idAjuda} muted>
          {ajuda}
        </Form.Text>
      )}
      <Form.Control.Feedback type="invalid" id={idErro}>
        {erro}
      </Form.Control.Feedback>
    </Form.Group>
  );
}