"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hotelController = void 0;
const hotelService_1 = require("../services/hotelService");
async function getAll(req, res) {
    try {
        const filtros = req.query;
        const hoteis = await hotelService_1.hotelService.getAll(filtros);
        return res.json(hoteis);
    }
    catch (error) {
        return res.status(500).json({ error: "Não foi possivel obter hoteis" });
    }
}
async function getById(req, res) {
    try {
        const { id } = req.params;
        const hotel = await hotelService_1.hotelService.getById(Number(id));
        return res.json(hotel);
    }
    catch (error) {
        return res.status(500).json({ error: "Não foi possivel obter hotel" });
    }
}
async function create(req, res) {
    try {
        const hotel = await hotelService_1.hotelService.create(req.body);
        return res.status(201).json(hotel);
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ e: "Erro ao cadastrar hotel!" });
    }
}
async function update(req, res) {
    try {
        const { id } = req.params;
        const hotel = await hotelService_1.hotelService.update(Number(id), req.body);
        return res.status(201).json(hotel);
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ e: "Erro ao atualizar hotel!" });
    }
}
async function remove(req, res) {
    try {
        const { id } = req.params;
        const hotel = await hotelService_1.hotelService.remove(Number(id));
        return res.status(204).json(hotel);
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ e: "Erro ao remover hotel!" });
    }
}
exports.hotelController = {
    getAll, create, getById, update, remove
};
