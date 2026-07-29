import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from "@nestjs/common";
import { FinanceiroService } from "./financeiro.service";
import { CreateDespesaViagemDto } from "./dto/create-despesa-viagem.dto";
import { CreatePagamentoClienteDto } from "./dto/create-pagamento-cliente.dto";
import { CreatePagamentoDespesaDto } from "./dto/create-pagamento-despesa.dto";
import { UpdateValorTotalClienteDto } from "./dto/update-valor-total-cliente.dto";
import { ListarFinanceiroClientesDto } from "./dto/listar-financeiro-clientes.dto";
import { ListarDespesasFiltrosDto } from "./dto/listar-despesas-filtros.dto";

@Controller("financeiro")
export class FinanceiroController {
  constructor(private readonly financeiroService: FinanceiroService) {}

  @Get("viagens/:viagemId/resumo")
  resumoViagem(@Param("viagemId", ParseIntPipe) viagemId: number) {
    return this.financeiroService.resumoViagem(viagemId);
  }

  @Get("viagens/:viagemId/clientes")
  listarClientes(
    @Param("viagemId", ParseIntPipe) viagemId: number,
    @Query() filtros: ListarFinanceiroClientesDto,
  ) {
    return this.financeiroService.listarClientes(viagemId, filtros);
  }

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
    return this.financeiroService.atualizarValorTotalCliente(
      viagemId,
      clienteId,
      dto,
    );
  }

  @Post("viagens/:viagemId/passageiros/:clienteId/pagamentos")
  criarPagamentoCliente(
    @Param("viagemId", ParseIntPipe) viagemId: number,
    @Param("clienteId", ParseIntPipe) clienteId: number,
    @Body() dto: CreatePagamentoClienteDto,
  ) {
    return this.financeiroService.criarPagamentoCliente(
      viagemId,
      clienteId,
      dto,
    );
  }

  @Delete("pagamentos-clientes/:id")
  removerPagamentoCliente(@Param("id", ParseIntPipe) id: number) {
    return this.financeiroService.removerPagamentoCliente(id);
  }

  @Get("viagens/:viagemId/despesas")
  listarDespesasViagem(
    @Param("viagemId", ParseIntPipe) viagemId: number,
    @Query() filtros: ListarDespesasFiltrosDto,
  ) {
    return this.financeiroService.listarDespesasViagem(viagemId, filtros);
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

  @Delete("despesas/:despesaId")
  removerDespesa(@Param("despesaId", ParseIntPipe) despesaId: number) {
    return this.financeiroService.removerDespesa(despesaId);
  }

  @Delete("pagamentos-despesas/:id")
  removerPagamentoDespesa(@Param("id", ParseIntPipe) id: number) {
    return this.financeiroService.removerPagamentoDespesa(id);
  }
}
