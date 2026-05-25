"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.clienteRepository = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
async function getAll(filtros) {
    return prisma_1.default.cliente.findMany({
        orderBy: {
            nome: "asc"
        }
    });
}
async function getById(id) {
    return prisma_1.default.cliente.findFirst({
        where: {
            id
        }
    });
}
async function create({ nome, numeroDocumento, tipoDocumento, telefone, email, dataNascimento, responsavelId }) {
    return prisma_1.default.cliente.create({
        data: {
            nome,
            numeroDocumento,
            tipoDocumento,
            telefone,
            email,
            dataNascimento: dataNascimento ? new Date(`${dataNascimento}T00:00:00.000Z`) : undefined,
            responsavelId
        }
    });
}
async function update(id, data) {
    const { dataNascimento, ...rest } = data;
    return prisma_1.default.cliente.update({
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
async function remove(id) {
    return prisma_1.default.cliente.delete({
        where: {
            id
        }
    });
}
exports.clienteRepository = {
    getAll, create, getById, update, remove
};
