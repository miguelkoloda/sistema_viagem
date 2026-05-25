"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../config/prisma"));
async function getAll(filters) {
    return prisma_1.default.onibus.findMany({
        orderBy: {
            id: "asc"
        }
    });
}
async function create(dataRequest) {
    return prisma_1.default.onibus.create({
        data: {
            ...dataRequest
        }
    });
}
