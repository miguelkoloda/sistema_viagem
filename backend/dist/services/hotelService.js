"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hotelService = void 0;
const hotelRepository_1 = require("../repositories/hotelRepository");
async function getAll(filters) {
    return hotelRepository_1.hotelRepository.getAll(filters);
}
async function getById(id) {
    return hotelRepository_1.hotelRepository.getById(id);
}
async function create(dataRequest) {
    return hotelRepository_1.hotelRepository.create(dataRequest);
}
async function update(id, dataRequest) {
    return hotelRepository_1.hotelRepository.update(id, dataRequest);
}
async function remove(id) {
    return hotelRepository_1.hotelRepository.remove(id);
}
exports.hotelService = {
    getAll, getById, create, update, remove
};
