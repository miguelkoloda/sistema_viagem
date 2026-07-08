export type CreateViagem = {
    nome: string;
    dataSaida: Date;
    dataRetorno?: Date;
    destino?: string;
}

export type UpdateViagem = {
    nome?: string;
    dataSaida?: Date;
    dataRetorno?: Date;
    destino?: string;
}

export type Viagem = {
    id: number;
    nome: string;
    dataSaida: Date;
    dataRetorno: Date;
    destino: string;
}

export type UpdateViagemMutation = {
  id: number;
  data: UpdateViagem;
};

