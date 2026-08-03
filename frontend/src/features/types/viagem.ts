export type CreateViagem = {
    nome: string;
    dataSaida: Date;
    dataRetorno?: Date;
    destino?: string;
    status?: StatusViagem;
    localEmbarque?: string;
    horarioEmbarque?: Date;
    coordenadorNome?: string;
    coordenadorTelefone?: string;
    pontosParada?: string;
    observacoes?: string;
}

export type UpdateViagem = {
    nome?: string;
    dataSaida?: Date;
    dataRetorno?: Date;
    destino?: string;
    status?: StatusViagem;
    localEmbarque?: string;
    horarioEmbarque?: Date;
    coordenadorNome?: string;
    coordenadorTelefone?: string;
    pontosParada?: string;
    observacoes?: string;
}

export type StatusViagem = "PLANEJAMENTO" | "CONFIRMADA" | "EM_ANDAMENTO" | "CONCLUIDA" | "CANCELADA";

export type Viagem = {
    id: number;
    nome: string;
    dataSaida: Date;
    dataRetorno: Date;
    destino: string;
    status: StatusViagem;
    localEmbarque?: string;
    horarioEmbarque?: Date;
    coordenadorNome?: string;
    coordenadorTelefone?: string;
    pontosParada?: string;
    observacoes?: string;
}

export type DashboardPendencias = {
  resumo: { pagamentosVencidos: number; passageirosSemPoltrona: number; passageirosSemQuarto: number; viagensAtivas: number };
  itens: Array<{ tipo: string; severidade: "alta" | "media" | "baixa"; titulo: string; descricao: string; viagemId: number; path: string }>;
};

export type UpdateViagemMutation = {
  id: number;
  data: UpdateViagem;
};
