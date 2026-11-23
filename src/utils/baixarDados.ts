export default async function baixarDados(url: string): Promise<string>{
  try{
    const resposta = await fetch(url);

    if (!resposta.ok){
        throw new Error(`Status da resposta: ${resposta.status}`);
    }

    const resultado = await resposta.text();
    return resultado;
  }catch(erro){
    const mensagem = erro instanceof Error ? erro.message : String(erro);
    console.log(`Erro ao baixar os dados: ${mensagem}`);
    throw erro;
  }
}