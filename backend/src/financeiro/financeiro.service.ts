import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateDespesaViagemDto } from "./dto/create-despesa-viagem.dto";
import { CreatePagamentoClienteDto } from "./dto/create-pagamento-cliente.dto";
import { CreatePagamentoDespesaDto } from "./dto/create-pagamento-despesa.dto";
import { UpdateValorTotalClienteDto } from "./dto/update-valor-total-cliente.dto";
import { Decimal } from "@prisma/client/runtime/library";

@Injectable()
export class FinanceiroService {
  constructor(private readonly prisma: PrismaService) {}

  private toNumber(value: unknown) {
    return Number(value ?? 0);
  }

  private toDate(value?: string) {
    return value ? new Date(value) : undefined;
  }

  private mapPagamentoCliente(pagamento: any) {
    return {
      ...pagamento,
      valor: this.toNumber(pagamento.valor),
    };
  }

  private mapDespesa(despesa: any) {
    const pagamentos = despesa.pagamentoDespesaViagem ?? [];
    const valorPago = pagamentos
      .filter((pagamento: any) => pagamento.status === "PAGO")
      .reduce((total: number, pagamento: any) => total + this.toNumber(pagamento.valor), 0);
    const valorTotal = this.toNumber(despesa.valor);

    return {
      ...despesa,
      valorTotal,
      valorPago,
      saldo: Math.max(0, valorTotal - valorPago),
      pagamentos: pagamentos.map((pagamento: any) => ({
        ...pagamento,
        valor: this.toNumber(pagamento.valor),
      })),
    };
  }

  async resumoCliente(viagemId: number, clienteId: number) {
    const passageiro = await this.prisma.passageiroviagem.findUnique({
      where: {
        viagemId_clienteId: {
          viagemId,
          clienteId,
        },
      },
      include: {
        cliente: true,
        pagamentoCliente: {
          orderBy: [
            { dataVencimento: "asc" },
            { criadoEm: "asc" },
          ],
        },
      },
    });

    if (!passageiro) {
      throw new NotFoundException("Passageiro nao encontrado nesta viagem");
    }

    const registros = (passageiro as any).pagamentoCliente ?? [];
    const valorTotal = this.toNumber(registros.find((pagamento: any) => pagamento.tipo === "VALOR_TOTAL")?.valor);
    const pagamentos = registros
      .filter((pagamento: any) => pagamento.tipo !== "VALOR_TOTAL")
      .map((pagamento: any) => this.mapPagamentoCliente(pagamento));
    const valorPago = pagamentos
      .filter((pagamento: any) => pagamento.status === "PAGO")
      .reduce((total: number, pagamento: any) => total + pagamento.valor, 0);
    const proximoPagamento = pagamentos.find((pagamento: any) => pagamento.status === "PENDENTE") ?? null;

    return {
      viagemId,
      clienteId,
      cliente: passageiro.cliente,
      valorTotal,
      valorPago,
      saldo: Math.max(0, valorTotal - valorPago),
      proximoPagamento,
      pagamentos,
    };
  }

  async atualizarValorTotalCliente(viagemId: number, clienteId: number, dto: UpdateValorTotalClienteDto) {
    await this.prisma.passageiroviagem.findUniqueOrThrow({
      where: { viagemId_clienteId: { viagemId, clienteId } },
    });

    await this.prisma.$transaction(async (tx) => {
      await tx.pagamentoCliente.deleteMany({ where: { viagemId, clienteId, tipo: "VALOR_TOTAL" } });
      await tx.pagamentoCliente.create({
        data: {
          viagemId,
          clienteId,
          valor: new Decimal(dto.valorTotal),
          tipo: "VALOR_TOTAL",
          status: "PENDENTE",
          descricao: "Valor contratado da viagem",
        },
      });
    });

    return this.resumoCliente(viagemId, clienteId);
  }

  async criarPagamentoCliente(viagemId: number, clienteId: number, dto: CreatePagamentoClienteDto) {
    await this.prisma.passageiroviagem.findUniqueOrThrow({
      where: {
        viagemId_clienteId: {
          viagemId,
          clienteId,
        },
      },
    });

    const status = dto.status ?? "PAGO";

    await this.prisma.pagamentoCliente.create({
      data: {
        viagemId,
        clienteId,
        valor: new Decimal(dto.valor),
        tipo: dto.tipo,
        forma: dto.forma,
        status,
        dataVencimento: this.toDate(dto.dataVencimento),
        dataPagamento: this.toDate(dto.dataPagamento) ?? (status === "PAGO" ? new Date() : undefined),
        observacao: dto.observacao,
      },
    });

    return this.resumoCliente(viagemId, clienteId);
  }

  async removerPagamentoCliente(id: number) {
    return this.prisma.pagamentoCliente.delete({
      where: { id },
    });
  }

  async listarDespesasViagem(viagemId: number) {
    const despesas = await this.prisma.despesaViagem.findMany({
      where: { viagemId },
      include: {
        pagamentoDespesaViagem: {
          orderBy: [
            { criadoEm: "asc" },
          ],
        },
      },
      orderBy: [
        { dataCriacao: "asc" },
        { criadoEm: "asc" },
      ],
    });

    return despesas.map((despesa: any) => this.mapDespesa(despesa));
  }

  async criarDespesaViagem(viagemId: number, dto: CreateDespesaViagemDto) {
    await this.prisma.viagem.findUniqueOrThrow({
      where: { id: viagemId },
    });

    const despesa = await this.prisma.despesaViagem.create({
      data: {
        viagemId,
        categoria: dto.categoria,
        descricao: dto.descricao,
        valor: new Decimal(dto.valorTotal),
        status: dto.status,
        dataRealizacao: this.toDate(dto.dataVencimento),
      },
      include: {
        pagamentoDespesaViagem: true,
      },
    });

    return this.mapDespesa(despesa);
  }

  async criarPagamentoDespesa(despesaId: number, dto: CreatePagamentoDespesaDto) {
    await this.prisma.despesaViagem.findUniqueOrThrow({
      where: { id: despesaId },
    });

    const status = dto.status ?? "PAGO";

    const pagamento = await this.prisma.pagamentoDespesaViagem.create({
      data: {
        despesaId,
        valor: new Decimal(dto.valor),
        status,
        forma: dto.forma,
        dataPagamento: this.toDate(dto.dataPagamento) ?? (status === "PAGO" ? new Date() : undefined),
      },
    });

    return {
      ...pagamento,
      valor: this.toNumber(pagamento.valor),
    };
  }
}
