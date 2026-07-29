import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateClienteDto } from "./dto/create-cliente.dto";
import { UpdateClienteDto } from "./dto/update-cliente.dto";

@Injectable()
export class ClienteService {
  constructor(private readonly prisma: PrismaService) {}

  getAll() {
    return this.prisma.cliente.findMany({
      orderBy: {
        nome: "asc",
      },
      include:{
        cidade:{
          select:{
            nome: true 
          }
        }
      }
    });
  }

  getById(id: number) {
    return this.prisma.cliente.findFirst({
      where: {
        id,
      },
    });
  }

  create(data: CreateClienteDto) {
    return this.prisma.cliente.create({
      data: {
        ...data,
        dataNascimento: data.dataNascimento
          ? new Date(`${data.dataNascimento}T00:00:00.000Z`)
          : undefined,
      },
    });
  }

  update(id: number, data: UpdateClienteDto) {
    const { dataNascimento, ...rest } = data;

    return this.prisma.cliente.update({
      where: { id },
      data: {
        ...rest,
        dataNascimento: dataNascimento
          ? new Date(`${dataNascimento}T00:00:00.000Z`)
          : undefined,
      },
    });
  }

  remove(id: number) {
    return this.prisma.cliente.delete({
      where: { id },
    });
  }
}
