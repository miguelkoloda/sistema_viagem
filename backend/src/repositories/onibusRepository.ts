import prisma from "../config/prisma";
import { UpdateClient } from "../types/Client";
import { CreateOnibus } from "../types/Onibus";

async function getAll(filters: any){
    return prisma.onibus.findMany({
        orderBy: {
            id: "asc"
        }
    })
}

async function getById(id: number){
    return prisma.onibus.findFirst({
        where:{
            id
        }
    })
}

async function create(dataRequest: CreateOnibus){
    return prisma.onibus.create({
        data: {
            ...dataRequest
        }
    })
}

async function update(id: number, dataRequest: UpdateClient ){
    return prisma.onibus.update({
        where: {
            id
        },
        data: {
            ...dataRequest
        }
    })
}

async function remove(id: number){
    return prisma.onibus.delete({
        where:{
            id
        }
    })
}

export const onibusRepository = {
    getAll, getById, create, update, remove
}