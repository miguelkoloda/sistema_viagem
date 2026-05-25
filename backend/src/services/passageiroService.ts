import * as passageiroRepository from "../repositories/passageiroRepository";

type CriarPassageiroParams = {
  viagemId: number | string;
  poltrona: number | string;
  nome: string;
  cpf: string;
};

async function listar(filtros: any) {
  return passageiroRepository.listar(filtros);
}

async function criar({ viagemId, poltrona, nome, cpf }: CriarPassageiroParams) {
  return passageiroRepository.criar({
    viagemId,
    poltrona,
    nome,
    cpf,
  });
}

async function listarPorViagem(viagemId: number){
  return passageiroRepository.listarPorViagem(viagemId);
}

export { listar, criar, listarPorViagem };
