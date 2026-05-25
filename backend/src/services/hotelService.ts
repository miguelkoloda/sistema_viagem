import { hotelRepository } from "../repositories/hotelRepository";
import { CreateHotel, UpdateHotel } from "../types/hotel";

async function getAll(filters: any){
    return hotelRepository.getAll(filters);
}

async function getById(id: number){
    return hotelRepository.getById(id);
}

async function create(dataRequest: CreateHotel){
    return hotelRepository.create(dataRequest);
}

async function update(id: number, dataRequest: UpdateHotel){
    return hotelRepository.update(id, dataRequest);
}

async function remove(id: number){
    return hotelRepository.remove(id);
}

export const hotelService = {
    getAll, getById, create, update, remove
}