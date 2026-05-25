import { onibusRepository } from "../repositories/onibusRepository";
import { CreateOnibus, UpdateOnibus } from "../types/Onibus";

async function getAll(filters: any){
    return onibusRepository.getAll(filters);
}

async function getById(id: number){
    return onibusRepository.getById(id);
}

async function create(dataRequest: CreateOnibus){
    return onibusRepository.create(dataRequest);
}

async function update(id: number, dataRequest: UpdateOnibus){
    return onibusRepository.update(id, dataRequest);
}

async function remove(id: number){
    return onibusRepository.remove(id);
}

export const onibusService = {
    getAll, getById, create, update, remove
}