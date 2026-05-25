"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hotelRepository = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
async function getAll(filtros) {
    return prisma_1.default.hotel.findMany({
        orderBy: {
            nome: "asc"
        }
    });
}
async function create(dataRequest) {
    return prisma_1.default.hotel.create({
        data: {
            ...dataRequest
        }
    });
}
async function update(id, dataRequest) {
    return prisma_1.default.hotel.update({
        where: {
            id
        },
        data: {
            ...dataRequest
        }
    });
}
async function getById(id) {
    return prisma_1.default.hotel.findFirst({
        where: {
            id
        }
    });
}
async function remove(id) {
    return prisma_1.default.hotel.delete({
        where: {
            id
        }
    });
}
exports.hotelRepository = {
    getAll, getById, create, update, remove
};
