import prisma from "../config/prisma";
import { CreateHotel, UpdateHotel } from "../types/hotel";

async function getAll(filtros: any){
    return prisma.hotel.findMany({
        orderBy: {
            nome: "asc"
        }
    })
}

async function create(dataRequest: CreateHotel){
    return prisma.hotel.create({
        data:{
         ...dataRequest 
        }
    })
}

async function update(id: number, dataRequest: UpdateHotel){
    return prisma.hotel.update({
        where: {
            id
        },
        data:{
            ...dataRequest
        }
    })
}

async function getById(id: number){
    return prisma.hotel.findFirst({
        where:{
            id
        }
    })
}

async function remove(id: number){
    return prisma.hotel.delete({
        where: {
            id
        }
    })
}

export const hotelRepository = {
    getAll, getById, create, update, remove
}