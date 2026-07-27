import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { FinanceiroService } from "./financeiro.service";
import { CreateDespesaViagemDto } from "./dto/create-despesa-viagem.dto";
import { CreatePagamentoClienteDto } from "./dto/create-pagamento-cliente.dto";
import { CreatePagamentoDespesaDto } from "./dto/create-pagamento-despesa.dto";
import { UpdateValorTotalClienteDto } from "./dto/update-valor-total-cliente.dto";

@Controller("financeiro")
export class FinanceiroController {
  constructor(private readonly financeiroService: FinanceiroService) {}

  @Get("viagens/:viagemId/passageiros/:clienteId")
  resumoCliente(
    @Param("viagemId", ParseIntPipe) viagemId: number,
    @Param("clienteId", ParseIntPipe) clienteId: number,
  ) {
    return this.financeiroService.resumoCliente(viagemId, clienteId);
  }

  @Put("viagens/:viagemId/passageiros/:clienteId/valor-total")
  atualizarValorTotalCliente(
    @Param("viagemId", ParseIntPipe) viagemId: number,
    @Param("clienteId", ParseIntPipe) clienteId: number,
    @Body() dto: UpdateValorTotalClienteDto,
  ) {
    return this.financeiroService.atualizarValorTotalCliente(viagemId, clienteId, dto);
  }

  @Post("viagens/:viagemId/passageiros/:clienteId/pagamentos")
  criarPagamentoCliente(
    @Param("viagemId", ParseIntPipe) viagemId: number,
    @Param("clienteId", ParseIntPipe) clienteId: number,
    @Body() dto: CreatePagamentoClienteDto,
  ) {
    return this.financeiroService.criarPagamentoCliente(viagemId, clienteId, dto);
  }

  @Delete("pagamentos-clientes/:id")
  removerPagamentoCliente(@Param("id", ParseIntPipe) id: number) {
    return this.financeiroService.removerPagamentoCliente(id);
  }

  @Get("viagens/:viagemId/despesas")
  listarDespesasViagem(@Param("viagemId", ParseIntPipe) viagemId: number) {
    return this.financeiroService.listarDespesasViagem(viagemId);
  }

  @Post("viagens/:viagemId/despesas")
  criarDespesaViagem(
    @Param("viagemId", ParseIntPipe) viagemId: number,
    @Body() dto: CreateDespesaViagemDto,
  ) {
    return this.financeiroService.criarDespesaViagem(viagemId, dto);
  }

  @Post("despesas/:despesaId/pagamentos")
  criarPagamentoDespesa(
    @Param("despesaId", ParseIntPipe) despesaId: number,
    @Body() dto: CreatePagamentoDespesaDto,
  ) {
    return this.financeiroService.criarPagamentoDespesa(despesaId, dto);
  }
}
