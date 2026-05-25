import { TipoDocumento } from "@prisma/client";

export type CreateClient = {
    nome: string;
    numeroDocumento?: string;
    tipoDocumento?: TipoDocumento;
    telefone?: string;
    email?: string;
    dataNascimento: String;
    responsavelId?: number;
}

export type UpdateClient = {
    nome?: string;
    numeroDocumento?: string;
    tipoDocumento?: TipoDocumento;
    telefone?: string;
    email?: string;
    dataNascimento?: String;
    responsavelId?: number;
}