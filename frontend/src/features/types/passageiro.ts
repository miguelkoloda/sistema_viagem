export type Passageiro = {
    id: number;
    viagemId?: number;
    nome: String;
    poltrona: number;
    cpf: String;
}

export type PassageiroForm = {
    viagemId: number;
    nome: String;
    poltrona: number;
    cpf: String;
}