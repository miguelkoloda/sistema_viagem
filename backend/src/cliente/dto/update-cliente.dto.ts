import { TipoDocumento } from "@prisma/client";

export class UpdateClienteDto {
  nome?: string;
  numeroDocumento?: string;
  tipoDocumento?: TipoDocumento;
  telefone?: string;
  email?: string;
  dataNascimento?: string;
  responsavelId?: number;
}
