import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from "@nestjs/common";
import { PassageiroService } from "./passageiro.service";
import { CreatePassageiroDto } from "./dto/create-passageiro.dto";
import { ListarPassageiroFiltrosDto } from "./dto/listar-passageiro-filtros.dto";

@Controller("passageiros")
export class PassageiroController {
  constructor(private readonly passageiroService: PassageiroService) {}

  @Get()
  listar(@Query() filtros: ListarPassageiroFiltrosDto) {
    return this.passageiroService.listar(filtros);
  }

  @Get("viagem/:viagemId")
  listarPorViagem(@Param("viagemId", ParseIntPipe) viagemId: number) {
    return this.passageiroService.listarPorViagem(viagemId);
  }

  @Post()
  criar(@Body() body: CreatePassageiroDto) {
    return this.passageiroService.criar(body);
  }
}
