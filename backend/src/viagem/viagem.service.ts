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

    async getPendenciasDashboard() {
        const agora = new Date();
        const viagens = await this.prisma.viagem.findMany({
            where: { status: { notIn: ["CONCLUIDA", "CANCELADA"] } },
            orderBy: { dataSaida: "asc" },
            include: {
                viagemonibus: {
                    include: {
                        onibus: true,
                        passageiroviagem: {
                            include: {
                                cliente: { include: { hospedagem: true } },
                                pagamentoCliente: true,
                            },
                        },
                    },
                },
                viagemhotel: true,
            },
        });

        const itens: Array<{ tipo: string; severidade: string; titulo: string; descricao: string; viagemId: number; path: string }> = [];
        let pagamentosVencidos = 0;
        let passageirosSemPoltrona = 0;
        let passageirosSemQuarto = 0;

        for (const viagem of viagens) {
            const passageiros = viagem.viagemonibus.flatMap((item) => item.passageiroviagem);
            const semPoltrona = passageiros.filter((item) => item.usaPoltrona && !item.numeroPoltrona).length;
            const semQuarto = viagem.viagemhotel.length > 0
                ? passageiros.filter((item) => !item.cliente.hospedagem.some((hospedagem) => hospedagem.viagemId === viagem.id)).length
                : 0;
            const vencidos = passageiros.flatMap((item) => item.pagamentoCliente).filter(
                (pagamento) => pagamento.status === "PENDENTE" && pagamento.dataVencimento && pagamento.dataVencimento < agora,
            ).length;
            const capacidade = viagem.viagemonibus.reduce((total, item) => total + item.onibus.capacidade, 0);
            const ocupacao = capacidade > 0 ? passageiros.length / capacidade : 0;

            pagamentosVencidos += vencidos;
            passageirosSemPoltrona += semPoltrona;
            passageirosSemQuarto += semQuarto;

            if (vencidos) itens.push({ tipo: "PAGAMENTO", severidade: "alta", titulo: `${vencidos} pagamento(s) vencido(s)`, descricao: viagem.nome, viagemId: viagem.id, path: `/viagens/${viagem.id}/financeiro` });
            if (semPoltrona) itens.push({ tipo: "POLTRONA", severidade: "media", titulo: `${semPoltrona} passageiro(s) sem poltrona`, descricao: viagem.nome, viagemId: viagem.id, path: `/viagens/${viagem.id}/passageiros` });
            if (semQuarto) itens.push({ tipo: "HOSPEDAGEM", severidade: "media", titulo: `${semQuarto} passageiro(s) sem quarto`, descricao: viagem.nome, viagemId: viagem.id, path: `/viagens/${viagem.id}/detalhes` });
            if (ocupacao >= 0.9) itens.push({ tipo: "LOTACAO", severidade: ocupacao >= 1 ? "alta" : "baixa", titulo: `Lotação em ${Math.round(ocupacao * 100)}%`, descricao: `${passageiros.length} de ${capacidade} lugares em ${viagem.nome}`, viagemId: viagem.id, path: `/viagens/${viagem.id}/operacao` });
            if (!viagem.localEmbarque || !viagem.horarioEmbarque) itens.push({ tipo: "OPERACAO", severidade: "baixa", titulo: "Dados de embarque incompletos", descricao: viagem.nome, viagemId: viagem.id, path: `/viagens/${viagem.id}/detalhes` });
        }

        return {
            resumo: { pagamentosVencidos, passageirosSemPoltrona, passageirosSemQuarto, viagensAtivas: viagens.length },
            itens: itens.slice(0, 12),
        };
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

    updateEmbarque(viagemId: number, clienteId: number, status: string) {
        return this.prisma.passageiroviagem.update({
            where: { viagemId_clienteId: { viagemId, clienteId } },
            data: {
                statusEmbarque: status,
                horarioEmbarque: status === "EMBARCADO" ? new Date() : null,
            },
            include: { cliente: true, viagemonibus: { include: { onibus: true } } },
        });
    }

    async insertPassageirosToViagem(viagemId: number, passageiros: InsertPassageiroViagemDto[]) {
        const clienteIds = passageiros.map((item) => item.clienteId);
        if (new Set(clienteIds).size !== clienteIds.length) {
            throw new ConflictException("Um cliente foi selecionado mais de uma vez");
        }

        const onibusIds = [...new Set(passageiros.map((item) => item.onibusId))];
        const onibusDaViagem = await this.prisma.viagemonibus.findMany({
            where: { viagemId, onibusId: { in: onibusIds } },
            include: { onibus: true },
        });
        if (onibusDaViagem.length !== onibusIds.length) {
            throw new ConflictException("Todos os onibus precisam estar vinculados a viagem");
        }

        const existentes = await this.prisma.passageiroviagem.findMany({
            where: { viagemId, clienteId: { in: clienteIds } },
            include: { cliente: true },
        });
        if (existentes.length) {
            throw new ConflictException(`${existentes.map((item) => item.cliente.nome).join(", ")} ja esta(ao) nesta viagem`);
        }

        const assentos = passageiros.filter((item) => item.usaPoltrona && item.numeroPoltrona);
        const chavesAssentos = assentos.map((item) => `${item.onibusId}:${item.numeroPoltrona}`);
        if (new Set(chavesAssentos).size !== chavesAssentos.length) {
            throw new ConflictException("A mesma poltrona foi informada para mais de um passageiro");
        }

        for (const item of assentos) {
            const onibus = onibusDaViagem.find((vinculo) => vinculo.onibusId === item.onibusId)?.onibus;
            if (onibus && Number(item.numeroPoltrona) > onibus.capacidade) {
                throw new ConflictException(`A poltrona ${item.numeroPoltrona} excede a capacidade do onibus ${onibus.nome || onibus.id}`);
            }
        }

        const assentosOcupados = assentos.length ? await this.prisma.passageiroviagem.findMany({
            where: {
                viagemId,
                OR: assentos.map((item) => ({ onibusId: item.onibusId, numeroPoltrona: item.numeroPoltrona })),
            },
        }) : [];
        if (assentosOcupados.length) {
            throw new ConflictException(`A poltrona ${assentosOcupados[0].numeroPoltrona} ja esta ocupada`);
        }

        return this.prisma.$transaction(
            passageiros.map((item) => this.prisma.passageiroviagem.create({
                data: {
                    viagemId,
                    clienteId: item.clienteId,
                    onibusId: item.onibusId,
                    usaPoltrona: item.usaPoltrona,
                    numeroPoltrona: item.usaPoltrona ? item.numeroPoltrona : null,
                },
                include: { cliente: true, viagemonibus: { include: { onibus: true } } },
            })),
        );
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
