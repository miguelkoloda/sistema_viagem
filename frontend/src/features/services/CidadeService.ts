import { api } from "../../shared/utils/axios";
import type { Cidade } from "../types/cidade";
import type { CidadeFilter } from "../types/filters/cidadeFilter";

const URL = '/cidades';

async function getAll(filters: CidadeFilter): Promise<Cidade[]>{
    const cidades = await api.get(URL, {
        params: filters
    });

    return cidades.data;
}

async function getById(id: number): Promise<Cidade>{
    const cidade = await api.get(`${URL}/${id}`);
    return cidade.data;
}


export default {
    getAll, getById
}