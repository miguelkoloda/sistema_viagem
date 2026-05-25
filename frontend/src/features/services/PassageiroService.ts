import { api } from "../../shared/utils/axios";
import type { FilterGetAll } from "../types/filters/passageiroFilter";
import type { Passageiro, PassageiroForm } from "../types/passageiro";

const url = "/passageiros";

async function getAll(filtros: FilterGetAll): Promise<Passageiro[]>{
    const passageiro = await api.get(url, {
        params:{
            viagemId: filtros.viagemId
        }
    })

    return passageiro.data;
}

async function create(dataRequest: PassageiroForm): Promise<Passageiro>{
    const response = await api.post(url, dataRequest);
    return response.data;
} 


export const passageiroService = {
    getAll,
    create
}