"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clienteService = void 0;
const clienteRepository_1 = require("../repositories/clienteRepository");
async function getAll(filtros) {
    return clienteRepository_1.clienteRepository.getAll(filtros);
}
async function getById(id) {
    return clienteRepository_1.clienteRepository.getById(id);
}
async function create(dataRequest) {
    return clienteRepository_1.clienteRepository.create(dataRequest);
}
async function update(id, dataRequest) {
    return clienteRepository_1.clienteRepository.update(id, dataRequest);
}
async function remove(id) {
    return clienteRepository_1.clienteRepository.remove(id);
}
exports.clienteService = {
    getAll, create, getById, update, remove
};
