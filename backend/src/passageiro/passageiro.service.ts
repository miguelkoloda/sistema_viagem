import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreatePassageiroDto } from "./dto/create-passageiro.dto";
import { ListarPassageiroFiltrosDto } from "./dto/listar-passageiro-filtros.dto";

@Injectable()
export class PassageiroService {
  constructor(private readonly prisma: PrismaService) {}

  listar(filtros: ListarPassageiroFiltrosDto) {
    return this.prisma.passageiroviagem.findMany({
      where: {
        viagemId: filtros.viagemId,
        onibusId: filtros.onibusId,
        clienteId: filtros.clienteId,
      },
      include: {
        cliente: true,
      },
      orderBy: [{ viagemId: "asc" }, { onibusId: "asc" }, { numeroPoltrona: "asc" }],
    });
  }

  criar(data: CreatePassageiroDto) {
    return this.prisma.passageiroviagem.create({
      data: {
        viagemId: Number(data.viagemId),
        onibusId: Number(data.onibusId),
        clienteId: Number(data.clienteId),
        numeroPoltrona: data.numeroPoltrona,
        usaPoltrona: data.usaPoltrona ?? true,
      },
    });
  }

  listarPorViagem(viagemId: number) {
    return this.prisma.passageiroviagem.findMany({
      where: { viagemId },
      include: {
        cliente: {
          include: {
            hospedagem: {
              where: { viagemId },
              include: { apartamento: { include: { hotel: true } } },
            },
          },
        },
      },
      orderBy: [{ onibusId: "asc" }, { numeroPoltrona: "asc" }],
    });
  }

  listarPorId(viagemId: number, clienteId: number){
    return this.prisma.passageiroviagem.findFirst({
      where:{viagemId, clienteId},
      include:{
        cliente: true,
        pagamentoCliente: {
          orderBy: [
            { dataVencimento: "asc" },
            { criadoEm: "asc" },
          ],
        },
      }
    })
  }
}
