import { api } from "../../shared/utils/axios";

export type FormaPagamento =
  | "DINHEIRO"
  | "PIX"
  | "CARTAO_DEBITO"
  | "CARTAO_CREDITO"
  | "TRANSFERENCIA"
  | "OUTRO";

export type StatusPagamento = "PENDENTE" | "PAGO" | "CANCELADO";
export type TipoPagamentoCliente = "ENTRADA" | "PARCELA" | "QUITACAO" | "AJUSTE";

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
  valorTotal: number;
  valorPago: number;
  saldo: number;
  proximoPagamento: null | {
    id: number;
    valor: number;
    tipo: TipoPagamentoCliente;
    status: StatusPagamento;
    forma?: FormaPagamento | null;
    dataVencimento?: string | null;
    dataPagamento?: string | null;
  };
  pagamentos: Array<{
    id: number;
    valor: number;
    tipo: TipoPagamentoCliente;
    status: StatusPagamento;
    forma?: FormaPagamento | null;
    dataVencimento?: string | null;
    dataPagamento?: string | null;
    observacao?: string | null;
  }>;
};

async function getResumoCliente(viagemId: number, clienteId: number) {
  const response = await api.get<ResumoFinanceiroCliente>(
    `/financeiro/viagens/${viagemId}/passageiros/${clienteId}`,
  );

  return response.data;
}

async function atualizarValorTotalCliente(
  viagemId: number,
  clienteId: number,
  valorTotal: number,
) {
  const response = await api.put<ResumoFinanceiroCliente>(
    `/financeiro/viagens/${viagemId}/passageiros/${clienteId}/valor-total`,
    { valorTotal },
  );

  return response.data;
}

async function criarPagamentoCliente(
  viagemId: number,
  clienteId: number,
  data: PagamentoClienteRequest,
) {
  const response = await api.post<ResumoFinanceiroCliente>(
    `/financeiro/viagens/${viagemId}/passageiros/${clienteId}/pagamentos`,
    data,
  );

  return response.data;
}

export const financeiroService = {
  getResumoCliente,
  atualizarValorTotalCliente,
  criarPagamentoCliente,
};
