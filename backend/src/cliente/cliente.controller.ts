import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";
import { ClienteService } from "./cliente.service";
import { CreateClienteDto } from "./dto/create-cliente.dto";
import { UpdateClienteDto } from "./dto/update-cliente.dto";
import { FileInterceptor } from "@nestjs/platform-express";
import { Express } from 'express';

@Controller("clientes")
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) { }

  @Get()
  getAll() {
    return this.clienteService.getAll();
  }

  @Get(":id")
  getById(@Param("id", ParseIntPipe) id: number) {
    return this.clienteService.getById(id);
  }

  @Post()
  create(@Body() body: CreateClienteDto) {
    return this.clienteService.create(body);
  }

  @Put(":id")
  update(@Param("id", ParseIntPipe) id: number, @Body() body: UpdateClienteDto) {
    return this.clienteService.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.clienteService.remove(id);
  }

  @Post('importar')
  @UseInterceptors(
    FileInterceptor('arquivo', {
      limits: {
        fileSize: 5 * 1024 * 1024,
      },
      fileFilter: (req, file, callback) => {
        const extensaoValida = /\.xlsx$/i.test(file.originalname);

        const mimeValido = [
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'application/octet-stream',
        ].includes(file.mimetype);

        if (!extensaoValida || !mimeValido) {
          return callback(
            new BadRequestException('Envie uma planilha XLSX válida'),
            false,
          );
        }

        callback(null, true);
      },
    }),
  )
  importar(@UploadedFile() arquivo: Express.Multer.File) {
    if (!arquivo) {
      throw new BadRequestException('Nenhum arquivo foi enviado');
    }

    console.log({
      nome: arquivo.originalname,
      tipo: arquivo.mimetype,
      tamanho: arquivo.size,
      inicio: arquivo.buffer.subarray(0, 4).toString(),
    });

    return this.clienteService.importarPlanilha(arquivo);
  }
}
