import { clienteRepository } from "../repositories/clienteRepository";

async function getAll(filtros: any){
    return clienteRepository.getAll(filtros);
}

async function getById(id: number){
    return clienteRepository.getById(id)
}

async function create(dataRequest: CreateClient){
    return clienteRepository.create(dataRequest);
}

async function update(id: number, dataRequest: UpdateClient){
    return clienteRepository.update(id, dataRequest);
}

async function remove(id: number){
    return clienteRepository.remove(id);
}

export const clienteService = {
    getAll, create, getById, update, remove
}