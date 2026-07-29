import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { FilterCidadeDto } from "./dto/filter-cidade.dto";
import { contains } from "class-validator";

@Injectable()
export class CidadeService{
    constructor(private readonly prisma: PrismaService){}

    getAll(filtros: FilterCidadeDto){
        return this.prisma.cidade.findMany({
            where:{
                nome: filtros.nome ? {
                    contains: filtros.nome
                } : undefined
            }
        });
    }

    getById(id: number){
        return this.prisma.cidade.findFirst({
            where:{
                id
            }
        })
    }
    
}