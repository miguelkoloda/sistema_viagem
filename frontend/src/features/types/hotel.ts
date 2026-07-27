export type Hotel = {
    id: number;
    nome: string;
    endereco?: string | null;
    cidade?: string | null;
    imagem?: string;
};

export type CreateHotel = {
    nome: string;
    endereco?: string;
    cidade?: string;
    imagem?: string;
};
