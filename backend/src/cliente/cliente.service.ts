import { BadRequestException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateClienteDto, TipoDocumento } from "./dto/create-cliente.dto";
import { UpdateClienteDto } from "./dto/update-cliente.dto";
import * as ExcelJS from 'exceljs';
import { Readable } from "stream";


@Injectable()
export class ClienteService {
  constructor(private readonly prisma: PrismaService) { }

  getAll() {
    return this.prisma.cliente.findMany({
      orderBy: {
        nome: "asc",
      },
      include: {
        cidade: {
          select: {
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

  async importarPlanilha(arquivo: Express.Multer.File) {
    const workbook = new ExcelJS.Workbook();

     try {
    await workbook.xlsx.load(arquivo.buffer as any);
  } catch (error) {
    console.error('Erro ao interpretar XLSX:', error);

    throw new BadRequestException(
      'Não foi possível interpretar a planilha XLSX.',
    );
  }


    const worksheet = workbook.worksheets[0];

    if (!worksheet) {
      throw new BadRequestException('A planilha não possui nenhuma página');
    }

    const clientes: {
      nome: string;
      telefone?: string;
      email?: string;
      numeroDocumento?: string;
      dataNascimento?: Date;
      tipoDocumento?: TipoDocumento;
      cidadeId?: number;
      responsavelId?: number;
    }[] = [];

    worksheet.eachRow((row, numeroLinha) => {
      if (numeroLinha === 1) {
        return;
      }

      const nome = this.obterTexto(row.getCell(1).value);
      const telefone = this.obterTexto(row.getCell(2).value);
      const email = this.obterTexto(row.getCell(3).value);
      const numeroDocumento = this.obterTexto(row.getCell(4).value);
      const dataNascimento = this.obterData(row.getCell(5).value);
      const tipoDocumento = this.obterTexto(row.getCell(6).value);
      const cidadeId = this.obterNumero(row.getCell(7).value);
      const responsavelId = this.obterNumero(row.getCell(8).value);

      if (!nome && !telefone && !email && !numeroDocumento) {
        return;
      }

      if (!nome) {
        throw new BadRequestException(
          `O nome é obrigatório na linha ${numeroLinha}`,
        );
      }

      function documentoValido(documento: string){
        const documentoLimpo = documento.trim();

        if(!Object.values(TipoDocumento).includes(documento as TipoDocumento || !documentoLimpo)){
          return undefined;
        }

        return documento as TipoDocumento;
      }

      if(!numeroDocumento && tipoDocumento){
        throw new BadRequestException(
          `O número do documento é obrigatório quando o tipo é informado, na linha ${numeroLinha}`
        )
      }
      
      if(numeroDocumento && !tipoDocumento){
        throw new BadRequestException(
          `O tipo de documento é obrigatório quando o tipo é informado, na linha ${numeroLinha}`
        )
      }

      clientes.push({
        nome,
        telefone: telefone || undefined,
        email: email || undefined,
        numeroDocumento: numeroDocumento || undefined,
        dataNascimento,
        tipoDocumento: documentoValido(tipoDocumento),
        cidadeId: cidadeId || undefined ,
        responsavelId: responsavelId || undefined,
      });
    });

    if (clientes.length === 0) {
      throw new BadRequestException(
        'A planilha não possui clientes para importar',
      );
    }

    return this.prisma.cliente.createMany({
      data: clientes,
      skipDuplicates: true,
    });
  }

  private obterTexto(valor: ExcelJS.CellValue): string {
    if (valor === null || valor === undefined) {
      return '';
    }

    if (typeof valor === 'object' && 'text' in valor) {
      return String(valor.text).trim();
    }

    return String(valor).trim();
  }

  private obterData(valor: ExcelJS.CellValue): Date | undefined {
    if (!valor) {
      return undefined;
    }

    if (valor instanceof Date) {
      return valor;
    }

    const data = new Date(String(valor));

    return Number.isNaN(data.getTime()) ? undefined : data;
  }

  private obterNumero(valor: ExcelJS.CellValue): number | undefined {
  if (valor === null || valor === undefined || valor === '') {
    return undefined;
  }

  const numero = Number(valor);

  return Number.isNaN(numero) ? undefined : numero;
}
}
