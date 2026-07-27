import { ConflictException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateViagemDto } from "./dto/create-viagem.dto";
import { UpdateViagemDto } from "./dto/update-viagem.dto";
import { ViagemHotelDto } from "./dto/create-viagem-hotel.dto";
import { ViagemOnibusDto } from "./dto/create-viagem-onibus.dto";
import { InsertPassageiroViagemDto } from "./dto/insert-cliente-viagem.dto";
import { SaveHospedagemQuartosDto } from "./dto/save-hospedagem-quartos.dto";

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
        return this.prisma.viagemhotel.findMany({
            where: {viagemId},
            include: {
                hotel: true
            }
        });
    }

    createHotel(dto: ViagemHotelDto){
        return this.prisma.viagemhotel.create({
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
        return this.prisma.viagemhotel.delete({
            where: {viagemId_hotelId: {
                viagemId,
                hotelId
            }}
        })
    }

    getOnibus(viagemId: number){
        return this.prisma.viagemonibus.findMany({
            where: {viagemId},
            include: {
                onibus: true
            }
        });
    }

    createOnibus(dto: ViagemOnibusDto){
        return this.prisma.viagemonibus.create({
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
        return this.prisma.viagemonibus.delete({
            where: {viagemId_onibusId: {
                viagemId,
                onibusId
            }}
        })
    }

    getPassageiro(viagemId: number){
        return this.prisma.passageiroviagem.findMany({
            where: {viagemId},
            include:{
                cliente: true,
                viagemonibus: {
                    include: {
                        onibus: true,
                    },
                },
            }
        })
    }

   async insertPassageiroToViagem(
  viagemId: number,
  dto: InsertPassageiroViagemDto,
) {
        const passageiroCadastrado = await this.prisma.passageiroviagem.findFirst({
        where: { 
            viagemId, 
            clienteId: dto.clienteId 
        }
    }); 

    if(passageiroCadastrado){
        throw new ConflictException('Este passageiro ja esta cadastrado nessa viagem')
    }

    return this.prisma.passageiroviagem.create({
    data: {
      viagemId,
      clienteId: dto.clienteId,
      onibusId: dto.onibusId,
      usaPoltrona: dto.usaPoltrona,
      numeroPoltrona: dto.usaPoltrona ? dto.numeroPoltrona : null,
    },
    include: {
      cliente: true,
      viagemonibus: {
        include: {
          onibus: true,
        },
      },
    },
  });
}

    async getHospedagemHotel(viagemId: number, hotelId: number) {
        const apartamentos = await this.prisma.apartamento.findMany({
            where: { hotelId },
            orderBy: { numero: "asc" },
            include: {
                hospedagens: {
                    where: { viagemId },
                    include: {
                        cliente: true,
                    },
                },
                hotel: true,
            },
        });

        return apartamentos.filter((apartamento: any) => (apartamento.hospedagem || []).length > 0);
    }

    async saveHospedagemHotel(
        viagemId: number,
        hotelId: number,
        dto: SaveHospedagemQuartosDto,
    ) {
        await this.prisma.viagemhotel.findUniqueOrThrow({
            where: {
                viagemId_hotelId: {
                    viagemId,
                    hotelId,
                },
            },
        });

        const quartosValidos = dto.quartos
            .filter((quarto) => quarto.numero?.trim())
            .map((quarto) => ({
                ...quarto,
                numero: quarto.numero.trim(),
                capacidade: Number(quarto.capacidade),
                clienteIds: [...new Set(quarto.clienteIds.map(Number))],
            }));

        const quartoInvalido = quartosValidos.find(
            (quarto) =>
                quarto.capacidade < 2 ||
                quarto.capacidade > 5 ||
                quarto.clienteIds.length > quarto.capacidade,
        );

        if (quartoInvalido) {
            throw new ConflictException("Cada quarto precisa ter capacidade entre 2 e 5 pessoas");
        }

        const clienteIds = quartosValidos.flatMap((quarto) => quarto.clienteIds);
        const clienteIdsUnicos = [...new Set(clienteIds)];

        if (clienteIds.length !== clienteIdsUnicos.length) {
            throw new ConflictException("Um passageiro nao pode ficar em dois quartos na mesma viagem");
        }

        const passageirosDaViagem = await this.prisma.passageiroviagem.findMany({
            where: {
                viagemId,
                clienteId: {
                    in: clienteIdsUnicos,
                },
            },
            select: {
                clienteId: true,
            },
        });

        if (passageirosDaViagem.length !== clienteIdsUnicos.length) {
            throw new ConflictException("Todos os hospedes precisam ser passageiros desta viagem");
        }

        const apartamentosDoHotel = await this.prisma.apartamento.findMany({
            where: { hotelId },
            select: { id: true },
        });

        const apartamentoIds = apartamentosDoHotel.map((apartamento) => apartamento.id);

        return this.prisma.$transaction(async (tx) => {
            if (apartamentoIds.length > 0) {
                await tx.hospedagem.deleteMany({
                    where: {
                        viagemId,
                        apartamentoId: {
                            in: apartamentoIds,
                        },
                    },
                });
            }

            for (const quarto of quartosValidos) {
                if (quarto.clienteIds.length === 0) continue;

                const apartamento = await tx.apartamento.upsert({
                    where: {
                        hotelId_numero: {
                            hotelId,
                            numero: quarto.numero,
                        },
                    },
                    create: {
                        hotelId,
                        numero: quarto.numero,
                        capacidade: quarto.capacidade,
                    },
                    update: {
                        capacidade: quarto.capacidade,
                    },
                });

                await tx.hospedagem.createMany({
                    data: quarto.clienteIds.map((clienteId) => ({
                        viagemId,
                        apartamentoId: apartamento.id,
                        clienteId,
                    })),
                });
            }

            return tx.apartamento.findMany({
                where: { hotelId },
                orderBy: { numero: "asc" },
                include: {
                    hospedagens: {
                        where: { viagemId },
                        include: {
                            cliente: true,
                        },
                    },
                    hotel: true,
                },
            });
        });
    }
}
