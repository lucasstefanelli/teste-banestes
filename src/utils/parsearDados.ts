import Papa from "papaparse";

export default function parsearDados<T>(dados: string): T[] {
  const resultado = Papa.parse<Record<string, string>>(dados, {
    delimiter: ",",
    header: true,
    skipEmptyLines: true,
  });

  return resultado.data.map((linha) => {
    const objetoLimpo: Record<string, string> = {};

    Object.keys(linha).forEach((chave) => {
      const chaveVazia = chave === "" || chave.startsWith("_");
      
      if (!chaveVazia) {
        objetoLimpo[chave] = linha[chave];
      }
    });

    return objetoLimpo as T;
  });
}