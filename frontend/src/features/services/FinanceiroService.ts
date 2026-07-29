import { api } from "../../shared/utils/axios";

export type FormaPagamento =
  | "DINHEIRO"
  | "PIX"
  | "CARTAO_DEBITO"
  | "CARTAO_CREDITO"
  | "TRANSFERENCIA"
  | "OUTRO";
export type StatusPagamento = "PENDENTE" | "PAGO" | "CANCELADO";
export type TipoPagamentoCliente =
  | "ENTRADA"
  | "PARCELA"
  | "QUITACAO"
  | "AJUSTE";
export type SituacaoCliente = "SEM_VALOR" | "PENDENTE" | "VENCIDO" | "QUITADO";
export type SituacaoDespesa =
  | "ABERTA"
  | "PARCIAL"
  | "VENCIDA"
  | "PAGA"
  | "CANCELADA";

export type Pagamento = {
  id: number;
  valor: number;
  tipo?: string;
  status: StatusPagamento;
  forma?: FormaPagamento | null;
  dataVencimento?: string | null;
  dataPagamento?: string | null;
  observacao?: string | null;
  criadoEm?: string;
};
export type PagamentoClienteRequest = {
  valor: number;
  tipo?: TipoPagamentoCliente;
  status?: StatusPagamento;
  forma?: FormaPagamento;
  dataVencimento?: string;
  dataPagamento?: string;
  observacao?: string;
};
export type ResumoFinanceiroCliente = {
  viagemId: number;
  clienteId: number;
  cliente: { id: number; nome: string; telefone?: string; email?: string };
  valorTotal: number;
  valorPago: number;
  saldo: number;
  situacao: SituacaoCliente;
  proximoPagamento: Pagamento | null;
  pagamentos: Pagamento[];
};
export type ResumoViagem = {
  receitaPrevista: number;
  receitaRecebida: number;
  aReceber: number;
  despesasContratadas: number;
  despesasPagas: number;
  aPagar: number;
  resultadoEstimado: number;
  caixaAtual: number;
  clientes: {
    total: number;
    quitados: number;
    pendentes: number;
    vencidos: number;
    semValor: number;
  };
};
export type FiltrosClientes = {
  busca?: string;
  situacao?: string;
  forma?: string;
  vencimentoInicio?: string;
  vencimentoFim?: string;
};
export type FiltrosDespesas = {
  busca?: string;
  categoria?: string;
  situacao?: string;
  vencimentoInicio?: string;
  vencimentoFim?: string;
};
export type Despesa = {
  id: number;
  viagemId: number;
  categoria: string;
  descricao: string;
  valorTotal: number;
  valorPago: number;
  saldo: number;
  situacao: SituacaoDespesa;
  dataVencimento?: string | null;
  observacao?: string | null;
  pagamentos: Pagamento[];
};
export type CriarDespesa = {
  categoria: string;
  descricao: string;
  valorTotal: number;
  dataVencimento?: string;
  observacao?: string;
  hotelId?: number;
  onibusId?: number;
};
export type CriarPagamentoDespesa = {
  valor: number;
  status?: StatusPagamento;
  forma?: FormaPagamento;
  dataVencimento?: string;
  dataPagamento?: string;
  observacao?: string;
};

const getResumoViagem = async (viagemId: number) =>
  (await api.get<ResumoViagem>(`/financeiro/viagens/${viagemId}/resumo`)).data;
const listarClientes = async (viagemId: number, filtros: FiltrosClientes) =>
  (
    await api.get<ResumoFinanceiroCliente[]>(
      `/financeiro/viagens/${viagemId}/clientes`,
      { params: filtros },
    )
  ).data;
const getResumoCliente = async (viagemId: number, clienteId: number) =>
  (
    await api.get<ResumoFinanceiroCliente>(
      `/financeiro/viagens/${viagemId}/passageiros/${clienteId}`,
    )
  ).data;
const atualizarValorTotalCliente = async (
  viagemId: number,
  clienteId: number,
  valorTotal: number,
) =>
  (
    await api.put<ResumoFinanceiroCliente>(
      `/financeiro/viagens/${viagemId}/passageiros/${clienteId}/valor-total`,
      { valorTotal },
    )
  ).data;
const criarPagamentoCliente = async (
  viagemId: number,
  clienteId: number,
  data: PagamentoClienteRequest,
) =>
  (
    await api.post<ResumoFinanceiroCliente>(
      `/financeiro/viagens/${viagemId}/passageiros/${clienteId}/pagamentos`,
      data,
    )
  ).data;
const removerPagamentoCliente = async (id: number) =>
  (await api.delete(`/financeiro/pagamentos-clientes/${id}`)).data;
const listarDespesas = async (viagemId: number, filtros: FiltrosDespesas) =>
  (
    await api.get<Despesa[]>(`/financeiro/viagens/${viagemId}/despesas`, {
      params: filtros,
    })
  ).data;
const criarDespesa = async (viagemId: number, data: CriarDespesa) =>
  (await api.post<Despesa>(`/financeiro/viagens/${viagemId}/despesas`, data))
    .data;
const removerDespesa = async (id: number) =>
  (await api.delete(`/financeiro/despesas/${id}`)).data;
const criarPagamentoDespesa = async (id: number, data: CriarPagamentoDespesa) =>
  (await api.post(`/financeiro/despesas/${id}/pagamentos`, data)).data;
const removerPagamentoDespesa = async (id: number) =>
  (await api.delete(`/financeiro/pagamentos-despesas/${id}`)).data;

export const financeiroService = {
  getResumoViagem,
  listarClientes,
  getResumoCliente,
  atualizarValorTotalCliente,
  criarPagamentoCliente,
  removerPagamentoCliente,
  listarDespesas,
  criarDespesa,
  removerDespesa,
  criarPagamentoDespesa,
  removerPagamentoDespesa,
};
