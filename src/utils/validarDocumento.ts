export function somenteDigitos(valor: string): string {
  return valor.replace(/\D/g, "");
}

function calcularDigito(digitos: string, pesos: number[]): number {
  const soma = pesos.reduce((acumulado, peso, indice) => {
    return acumulado + Number(digitos[indice]) * peso;
  }, 0);
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

function validarDigitosCpf(cpf: string): boolean {
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
    return false;
  }
  const primeiro = calcularDigito(cpf, [10, 9, 8, 7, 6, 5, 4, 3, 2]);
  const segundo = calcularDigito(cpf, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
  return primeiro === Number(cpf[9]) && segundo === Number(cpf[10]);
}

function validarDigitosCnpj(cnpj: string): boolean {
  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) {
    return false;
  }
  const primeiro = calcularDigito(cnpj, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const segundo = calcularDigito(cnpj, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return primeiro === Number(cnpj[12]) && segundo === Number(cnpj[13]);
}

export function possuiDigitosVerificadoresValidos(valor: string): boolean {
  const digitos = somenteDigitos(valor);
  return digitos.length === 11 ? validarDigitosCpf(digitos) : validarDigitosCnpj(digitos);
}

export function validarCpfCnpj(valor: string): boolean {
  const quantidade = somenteDigitos(valor).length;
  return quantidade === 11 || quantidade === 14;
}