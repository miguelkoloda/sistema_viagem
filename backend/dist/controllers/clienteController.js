"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clienteController = void 0;
const clienteService_1 = require("../services/clienteService");
async function getAll(req, res) {
    try {
        const filtros = req.query;
        const clientes = await clienteService_1.clienteService.getAll(filtros);
        return res.json(clientes);
    }
    catch (error) {
        return res.status(500).json({ error: "Não foi possivel obter clientes" });
    }
}
async function getById(req, res) {
    try {
        const { id } = req.params;
        const cliente = await clienteService_1.clienteService.getById(Number(id));
        return res.json(cliente);
    }
    catch (error) {
        return res.status(500).json({ error: "Não foi possivel obter clientes" });
    }
}
async function create(req, res) {
    try {
        const cliente = await clienteService_1.clienteService.create(req.body);
        return res.status(201).json(cliente);
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ e: "Erro ao cadastrar cliente!" });
    }
}
async function update(req, res) {
    try {
        const { id } = req.params;
        const cliente = await clienteService_1.clienteService.update(Number(id), req.body);
        return res.status(201).json(cliente);
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ e: "Erro ao atualizar cliente!" });
    }
}
async function remove(req, res) {
    try {
        const { id } = req.params;
        const cliente = await clienteService_1.clienteService.remove(Number(id));
        return res.status(204).json(cliente);
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ e: "Erro ao remover cliente!" });
    }
}
exports.clienteController = {
    getAll, create, getById, update, remove
};
