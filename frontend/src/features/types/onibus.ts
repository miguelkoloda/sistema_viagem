export type Onibus = {
    id: number;
    nome: string | undefined;
    modelo: string | undefined;
    capacidade: number;
    imagem: string;
}

export type CreateOnibus = {
    nome?: string;
    modelo?: string;
    capacidade: number;
    imagem?: string;
}