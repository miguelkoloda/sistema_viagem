import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreatePassageiroDto } from "./dto/create-passageiro.dto";

type ListarPassageiroFiltros = {
  viagemId?: string;
  onibusId?: string;
  clienteId?: string;
};

@Injectable()
export class PassageiroService {
  constructor(private readonly prisma: PrismaService) {}

  listar(filtros: ListarPassageiroFiltros) {
    const viagemId = filtros.viagemId ? Number(filtros.viagemId) : undefined;
    const onibusId = filtros.onibusId ? Number(filtros.onibusId) : undefined;
    const clienteId = filtros.clienteId ? Number(filtros.clienteId) : undefined;

    return this.prisma.passageiroViagem.findMany({
      where: {
        viagemId,
        onibusId,
        clienteId,
      },
      include: {
        cliente: true,
      },
      orderBy: [{ viagemId: "asc" }, { onibusId: "asc" }, { numeroPoltrona: "asc" }],
    });
  }

  criar(data: CreatePassageiroDto) {
    return this.prisma.passageiroViagem.create({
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
    return this.prisma.passageiroViagem.findMany({
      where: { viagemId },
      include: {
        cliente: true,
      },
      orderBy: [{ onibusId: "asc" }, { numeroPoltrona: "asc" }],
    });
  }
}
