import { Controller, Get, Param, ParseIntPipe, Query } from "@nestjs/common";
import { FilterCidadeDto } from "./dto/filter-cidade.dto";
import { CidadeService } from "./cidade.service";

@Controller("cidades")
export class CidadeController{
    constructor(private readonly cidadeService: CidadeService){}

    @Get()
    listar(@Query() filtros: FilterCidadeDto){
        return this.cidadeService.getAll(filtros);
    }

    @Get(":id")
    getById(@Param("id", ParseIntPipe) id: number){
        return this.cidadeService.getById(id);
    }
}