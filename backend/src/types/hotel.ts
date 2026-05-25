export type CreateHotel = {
    nome: string;
    endereco?: string;
    cidade?:string;
}

export type UpdateHotel = {
    nome?: string;
    endereco?: string;
    cidade?:string;
}