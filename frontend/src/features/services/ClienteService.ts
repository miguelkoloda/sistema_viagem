import { api } from "../../shared/utils/axios";
import type { Client, CreateClient, UpdateClient } from "../types/cliente";

const URL = '/clientes';

async function getAll(filters: any): Promise<Client[]>{
    const clientes = await api.get(URL, {
        params: filters
    });

    return clientes.data;
}

async function getById(id: number): Promise<Client>{
    const cliente = await api.get(`${URL}/${id}`);
    return cliente.data;
}

async function create(dataRequest: CreateClient):Promise<Client>{
    const response = await api.post(URL, dataRequest);
    return response.data;
}

async function update(id: number, dataRequest: UpdateClient):Promise<Client>{
    const response = await api.put(`${URL}/${id}`, dataRequest);
    return response.data;
}

async function remove(id: number):Promise<Client>{
    const response = await api.delete(`${URL}/${id}`);
    return response.data;
}

async function cargaClientes(file: File){
    const formData = new FormData();
    formData.append("arquivo", file);

    await api.post(`${URL}/importar`, formData, {
        headers:{
            "Content-Type": "multipart/form-data"
        }
    })
}

export default {
    getAll, create, getById, update, remove, cargaClientes
}