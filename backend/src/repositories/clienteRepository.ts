import prisma from "../config/prisma";
import type {CreateClient, UpdateClient} from '../types/Client';

async function getAll(filtros: any){
    return prisma.cliente.findMany({
        orderBy:{
            nome: "asc"
        }
    });
}

async function getById(id: number){
    return prisma.cliente.findFirst({
        where:{
            id
        }
    })
}

async function create({nome, numeroDocumento, tipoDocumento, telefone, email, dataNascimento, responsavelId} : CreateClient){
    return prisma.cliente.create({
        data: {
             nome,
             numeroDocumento,
             tipoDocumento,
             telefone,
             email,
             dataNascimento: dataNascimento ? new Date(`${dataNascimento}T00:00:00.000Z`) : undefined,
             responsavelId
        }
    }) 
}

async function update(id:number, data: UpdateClient){
     const { dataNascimento, ...rest } = data;

  return prisma.cliente.update({
    where: {
      id,
    },
    data: {
      ...rest,
      dataNascimento: dataNascimento
        ? new Date(`${dataNascimento}T00:00:00.000Z`)
        : undefined,
    },
  });
}

async function remove(id: number){
    return prisma.cliente.delete({
        where: {
            id
        }
    })
}

export const clienteRepository = {
    getAll, create, getById, update, remove
}