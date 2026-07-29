import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateDespesaViagemDto } from "./dto/create-despesa-viagem.dto";
import { CreatePagamentoClienteDto } from "./dto/create-pagamento-cliente.dto";
import { CreatePagamentoDespesaDto } from "./dto/create-pagamento-despesa.dto";
import { UpdateValorTotalClienteDto } from "./dto/update-valor-total-cliente.dto";
import { Decimal } from "@prisma/client/runtime/library";
import { ListarFinanceiroClientesDto } from "./dto/listar-financeiro-clientes.dto";
import { ListarDespesasFiltrosDto } from "./dto/listar-despesas-filtros.dto";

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
      .reduce(
        (total: number, pagamento: any) =>
          total + this.toNumber(pagamento.valor),
        0,
      );
    const valorTotal = this.toNumber(despesa.valor);

    const saldo = Math.max(0, valorTotal - valorPago);
    const vencida =
      despesa.dataVencimento &&
      new Date(despesa.dataVencimento) < new Date() &&
      saldo > 0;
    const situacao =
      despesa.status === "CANCELADA"
        ? "CANCELADA"
        : saldo <= 0 && valorTotal > 0
          ? "PAGA"
          : vencida
            ? "VENCIDA"
            : valorPago > 0
              ? "PARCIAL"
              : "ABERTA";
    return {
      ...despesa,
      valorTotal,
      valorPago,
      saldo,
      situacao,
      pagamentos: pagamentos.map((pagamento: any) => ({
        ...pagamento,
        valor: this.toNumber(pagamento.valor),
      })),
    };
  }

  private mapResumoPassageiro(passageiro: any) {
    const registros = passageiro.pagamentoCliente ?? [];
    const valorTotal = this.toNumber(
      registros.find((item: any) => item.tipo === "VALOR_TOTAL")?.valor,
    );
    const pagamentos = registros
      .filter((item: any) => item.tipo !== "VALOR_TOTAL")
      .map((item: any) => this.mapPagamentoCliente(item));
    const valorPago = pagamentos
      .filter((item: any) => item.status === "PAGO")
      .reduce((total: number, item: any) => total + item.valor, 0);
    const saldo = Math.max(0, valorTotal - valorPago);
    const pendentes = pagamentos.filter(
      (item: any) => item.status === "PENDENTE",
    );
    const proximoPagamento = pendentes[0] ?? null;
    const vencido = pendentes.some(
      (item: any) =>
        item.dataVencimento && new Date(item.dataVencimento) < new Date(),
    );
    const situacao =
      valorTotal <= 0
        ? "SEM_VALOR"
        : saldo <= 0
          ? "QUITADO"
          : vencido
            ? "VENCIDO"
            : "PENDENTE";
    return {
      viagemId: passageiro.viagemId,
      clienteId: passageiro.clienteId,
      cliente: passageiro.cliente,
      valorTotal,
      valorPago,
      saldo,
      proximoPagamento,
      pagamentos,
      situacao,
    };
  }

  async listarClientes(
    viagemId: number,
    filtros: ListarFinanceiroClientesDto = {},
  ) {
    const passageiros = await this.prisma.passageiroviagem.findMany({
      where: {
        viagemId,
        cliente: filtros.busca
          ? { nome: { contains: filtros.busca.trim() } }
          : undefined,
        pagamentoCliente: filtros.forma
          ? { some: { forma: filtros.forma } }
          : undefined,
      },
      include: {
        cliente: true,
        pagamentoCliente: {
          orderBy: [{ dataVencimento: "asc" }, { criadoEm: "asc" }],
        },
      },
      orderBy: { cliente: { nome: "asc" } },
    });
    let resultados = passageiros.map((passageiro: any) =>
      this.mapResumoPassageiro(passageiro),
    );
    if (filtros.situacao && filtros.situacao !== "TODOS")
      resultados = resultados.filter(
        (item) => item.situacao === filtros.situacao,
      );
    if (filtros.vencimentoInicio)
      resultados = resultados.filter(
        (item) =>
          item.proximoPagamento?.dataVencimento &&
          new Date(item.proximoPagamento.dataVencimento) >=
            new Date(filtros.vencimentoInicio!),
      );
    if (filtros.vencimentoFim)
      resultados = resultados.filter(
        (item) =>
          item.proximoPagamento?.dataVencimento &&
          new Date(item.proximoPagamento.dataVencimento) <=
            new Date(`${filtros.vencimentoFim}T23:59:59`),
      );
    return resultados;
  }

  async resumoViagem(viagemId: number) {
    await this.prisma.viagem.findUniqueOrThrow({ where: { id: viagemId } });
    const [clientes, despesasBrutas] = await Promise.all([
      this.listarClientes(viagemId),
      this.prisma.despesaViagem.findMany({
        where: { viagemId },
        include: { pagamentoDespesaViagem: true },
      }),
    ]);
    const despesas = despesasBrutas
      .map((item: any) => this.mapDespesa(item))
      .filter((item) => item.situacao !== "CANCELADA");
    const receitaPrevista = clientes.reduce(
      (total, item) => total + item.valorTotal,
      0,
    );
    const receitaRecebida = clientes.reduce(
      (total, item) => total + item.valorPago,
      0,
    );
    const despesasContratadas = despesas.reduce(
      (total, item) => total + item.valorTotal,
      0,
    );
    const despesasPagas = despesas.reduce(
      (total, item) => total + item.valorPago,
      0,
    );
    return {
      receitaPrevista,
      receitaRecebida,
      aReceber: Math.max(0, receitaPrevista - receitaRecebida),
      despesasContratadas,
      despesasPagas,
      aPagar: Math.max(0, despesasContratadas - despesasPagas),
      resultadoEstimado: receitaPrevista - despesasContratadas,
      caixaAtual: receitaRecebida - despesasPagas,
      clientes: {
        total: clientes.length,
        quitados: clientes.filter((item) => item.situacao === "QUITADO").length,
        pendentes: clientes.filter((item) => item.situacao === "PENDENTE")
          .length,
        vencidos: clientes.filter((item) => item.situacao === "VENCIDO").length,
        semValor: clientes.filter((item) => item.situacao === "SEM_VALOR")
          .length,
      },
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
          orderBy: [{ dataVencimento: "asc" }, { criadoEm: "asc" }],
        },
      },
    });

    if (!passageiro) {
      throw new NotFoundException("Passageiro nao encontrado nesta viagem");
    }

    return this.mapResumoPassageiro(passageiro);
  }

  async atualizarValorTotalCliente(
    viagemId: number,
    clienteId: number,
    dto: UpdateValorTotalClienteDto,
  ) {
    await this.prisma.passageiroviagem.findUniqueOrThrow({
      where: { viagemId_clienteId: { viagemId, clienteId } },
    });

    await this.prisma.$transaction(async (tx) => {
      await tx.pagamentoCliente.deleteMany({
        where: { viagemId, clienteId, tipo: "VALOR_TOTAL" },
      });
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

  async criarPagamentoCliente(
    viagemId: number,
    clienteId: number,
    dto: CreatePagamentoClienteDto,
  ) {
    await this.prisma.passageiroviagem.findUniqueOrThrow({
      where: {
        viagemId_clienteId: {
          viagemId,
          clienteId,
        },
      },
    });

    const status = dto.status ?? "PAGO";
    const resumo = await this.resumoCliente(viagemId, clienteId);
    if (status === "PAGO" && resumo.valorTotal > 0 && dto.valor > resumo.saldo)
      throw new BadRequestException(
        "O pagamento não pode ser maior que o saldo do cliente",
      );

    await this.prisma.pagamentoCliente.create({
      data: {
        viagemId,
        clienteId,
        valor: new Decimal(dto.valor),
        tipo: dto.tipo,
        forma: dto.forma,
        status,
        dataVencimento: this.toDate(dto.dataVencimento),
        dataPagamento:
          this.toDate(dto.dataPagamento) ??
          (status === "PAGO" ? new Date() : undefined),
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

  async listarDespesasViagem(
    viagemId: number,
    filtros: ListarDespesasFiltrosDto = {},
  ) {
    const despesas = await this.prisma.despesaViagem.findMany({
      where: {
        viagemId,
        categoria: filtros.categoria || undefined,
        descricao: filtros.busca
          ? { contains: filtros.busca.trim() }
          : undefined,
        dataVencimento:
          filtros.vencimentoInicio || filtros.vencimentoFim
            ? {
                gte: this.toDate(filtros.vencimentoInicio),
                lte: filtros.vencimentoFim
                  ? new Date(`${filtros.vencimentoFim}T23:59:59`)
                  : undefined,
              }
            : undefined,
      },
      include: {
        pagamentoDespesaViagem: {
          orderBy: [{ criadoEm: "asc" }],
        },
      },
      orderBy: [{ dataCriacao: "asc" }, { criadoEm: "asc" }],
    });

    const resultados = despesas.map((despesa: any) => this.mapDespesa(despesa));
    return filtros.situacao && filtros.situacao !== "TODAS"
      ? resultados.filter((item) => item.situacao === filtros.situacao)
      : resultados;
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
        status: dto.status ?? "ABERTA",
        hotelId: dto.hotelId,
        onibusId: dto.onibusId,
        dataVencimento: this.toDate(dto.dataVencimento),
        observacao: dto.observacao,
      },
      include: {
        pagamentoDespesaViagem: true,
      },
    });

    return this.mapDespesa(despesa);
  }

  async criarPagamentoDespesa(
    despesaId: number,
    dto: CreatePagamentoDespesaDto,
  ) {
    const despesa = await this.prisma.despesaViagem.findUniqueOrThrow({
      where: { id: despesaId },
      include: { pagamentoDespesaViagem: true },
    });

    const status = dto.status ?? "PAGO";
    const resumo = this.mapDespesa(despesa);
    if (status === "PAGO" && dto.valor > resumo.saldo)
      throw new BadRequestException(
        "O pagamento não pode ser maior que o saldo da despesa",
      );

    const pagamento = await this.prisma.pagamentoDespesaViagem.create({
      data: {
        despesaId,
        valor: new Decimal(dto.valor),
        status,
        forma: dto.forma,
        dataVencimento: this.toDate(dto.dataVencimento),
        dataPagamento:
          this.toDate(dto.dataPagamento) ??
          (status === "PAGO" ? new Date() : undefined),
        observacao: dto.observacao,
      },
    });

    return {
      ...pagamento,
      valor: this.toNumber(pagamento.valor),
    };
  }

  removerDespesa(id: number) {
    return this.prisma.despesaViagem.delete({ where: { id } });
  }

  removerPagamentoDespesa(id: number) {
    return this.prisma.pagamentoDespesaViagem.delete({ where: { id } });
  }
}
