import { Request, Response } from "express";
import { clienteService } from "../services/clienteService";

async function getAll(req: Request, res: Response){
    try{
        const filtros = req.query;

        const clientes = await clienteService.getAll(filtros);
        return res.json(clientes);
    }catch(error){
        return res.status(500).json({error: "Não foi possivel obter clientes"})
    }

}
async function getById(req: Request, res: Response){
    try{
        const {id} = req.params;

        const cliente = await clienteService.getById(Number(id));
        return res.json(cliente);
    }catch(error){
        return res.status(500).json({error: "Não foi possivel obter clientes"})
    }
}

async function create(req: Request, res: Response){
    try{
        const cliente = await clienteService.create(req.body);
        return res.status(201).json(cliente);
    }catch(e){
        console.error(e);
        return res.status(500).json({e: "Erro ao cadastrar cliente!"})
    }
}

async function update(req: Request, res: Response){
    try{
        const {id} = req.params;
        const cliente = await clienteService.update(Number(id), req.body);
        return res.status(201).json(cliente);
    }catch(e){
        console.error(e);
        return res.status(500).json({e: "Erro ao atualizar cliente!"})
    }
}

async function remove(req: Request, res: Response){
    try{
        const {id} = req.params;
        const cliente = await clienteService.remove(Number(id));
        return res.status(204).json(cliente);
    }catch(e){
        console.error(e);
        return res.status(500).json({e: "Erro ao remover cliente!"})
    }
}

export const clienteController = {
    getAll, create, getById, update, remove
}