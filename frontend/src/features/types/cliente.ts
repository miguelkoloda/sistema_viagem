export type CreateClient = {
    nome: string;
    numeroDocumento?: string;
    tipoDocumento?: string;
    telefone?: string;
    email?: string;
    dataNascimento: String;
    responsavelId?: number | null;
}

export type UpdateClient = {
    nome?: string;
    numeroDocumento?: string;
    tipoDocumento?: string;
    telefone?: string;
    email?: string;
    dataNascimento?: String;
    responsavelId?: number | null;
}

export type Client = {
    id: number;
    nome: string;
    numeroDocumento?: string;
    tipoDocumento?: string;
    telefone?: string;
    email?: string;
    dataNascimento: string;
    responsavelId?: number;
    cidadeId?: number | null;
    cidade?: {
        nome: string;
    } | null;
}

export type UpdateClienteMutation = {
  id: number;
  data: UpdateClient;
};
