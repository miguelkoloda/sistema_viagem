import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateOnibusDto } from "./dto/create-onibus.dto";
import { UpdateOnibusDto } from "./dto/update-onibus.dto";

@Injectable()
export class OnibusService {
  constructor(private readonly prisma: PrismaService) {}

  getAll() {
    return this.prisma.onibus.findMany({
      orderBy: {
        id: "asc",
      },
    });
  }

  getById(id: number) {
    return this.prisma.onibus.findFirst({
      where: { id },
    });
  }

  create(data: CreateOnibusDto) {
    return this.prisma.onibus.create({
      data,
    });
  }

  update(id: number, data: UpdateOnibusDto) {
    return this.prisma.onibus.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.onibus.delete({
      where: { id },
    });
  }
}
