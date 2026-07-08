import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateHotelDto } from "./dto/create-hotel.dto";
import { UpdateHotelDto } from "./dto/update-hotel.dto";

@Injectable()
export class HotelService {
  constructor(private readonly prisma: PrismaService) {}

  getAll() {
    return this.prisma.hotel.findMany({
      orderBy: {
        nome: "asc",
      },
    });
  }

  getById(id: number) {
    return this.prisma.hotel.findUnique({
      where: { id },
    });
  }

  create(data: CreateHotelDto) {
    return this.prisma.hotel.create({
      data,
    });
  }

  update(id: number, data: UpdateHotelDto) {
    return this.prisma.hotel.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.hotel.delete({
      where: { id },
    });
  }
}
