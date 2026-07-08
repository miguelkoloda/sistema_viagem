import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateViagemDto } from "./dto/create-viagem.dto";
import { UpdateViagemDto } from "./dto/update-viagem.dto";
import { ViagemHotelDto } from "./dto/create-viagem-hotel.dto";
import { ViagemOnibusDto } from "./dto/create-viagem-onibus.dto";
import { InsertPassageiroViagemDto } from "./dto/insert-cliente-viagem.dto";

@Injectable()
export class ViagemService {
    constructor(private readonly prisma : PrismaService){}

    listar(){
        return this.prisma.viagem.findMany({
            orderBy: {dataSaida: 'asc'}
        })
    }

    getById(id: number){
        return this.prisma.viagem.findUnique({
            where: {id}
        })
    }

    create(data: CreateViagemDto){
        const response = this.prisma.viagem.create({
            data
        });

        return response;
    }

    update(id:number, data: UpdateViagemDto){
        return this.prisma.viagem.update({
            data,
            where: {id}
        })
    }

    remove(id: number){
        return this.prisma.viagem.delete({where: {id}});
    }

    getHotel(viagemId: number){
        return this.prisma.viagemHotel.findMany({
            where: {viagemId},
            include: {
                hotel: true
            }
        });
    }

    createHotel(dto: ViagemHotelDto){
        return this.prisma.viagemHotel.create({
            data:{
                viagemId: dto.viagemId,
                hotelId: dto.hotelId
            },
            include:{
                viagem: true,
                hotel: true
            }
        })
    }

    removeHotel(viagemId: number, hotelId: number){
        return this.prisma.viagemHotel.delete({
            where: {viagemId_hotelId: {
                viagemId,
                hotelId
            }}
        })
    }

    getOnibus(viagemId: number){
        return this.prisma.viagemOnibus.findMany({
            where: {viagemId},
            include: {
                onibus: true
            }
        });
    }

    createOnibus(dto: ViagemOnibusDto){
        return this.prisma.viagemOnibus.create({
            data:{
                viagemId: dto.viagemId,
                onibusId: dto.onibusId
            },
            include:{
                viagem: true,
                onibus: true
            }
        })
    }

    removeOnibus(viagemId: number, onibusId: number){
        return this.prisma.viagemOnibus.delete({
            where: {viagemId_onibusId: {
                viagemId,
                onibusId
            }}
        })
    }

    getPassageiro(viagemId: number){
        return this.prisma.passageiroViagem.findMany({
            where: {viagemId},
            include:{
                cliente: true,
            }
        })
    }

    insertPassageiroToViagem(
  viagemId: number,
  dto: InsertPassageiroViagemDto,
) {
  return this.prisma.passageiroViagem.create({
    data: {
      viagemId,
      clienteId: dto.clienteId,
      onibusId: dto.onibusId,
      usaPoltrona: dto.usaPoltrona,
      numeroPoltrona: dto.usaPoltrona ? dto.numeroPoltrona : null,
    },
    include: {
      cliente: true,
      viagemOnibus: {
        include: {
          onibus: true,
        },
      },
    },
  });
}
}
