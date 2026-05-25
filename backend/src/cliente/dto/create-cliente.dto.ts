import { TipoDocumento } from "@prisma/client";

export class CreateClienteDto {
  nome!: string;
  numeroDocumento?: string;
  tipoDocumento?: TipoDocumento;
  telefone?: string;
  email?: string;
  dataNascimento?: string;
  responsavelId?: number;
}
