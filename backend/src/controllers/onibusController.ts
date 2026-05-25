import { Request, Response } from "express";
import { onibusService } from "../services/onibusService";

async function getAll(req: Request, res: Response){
    try{
        const filtros = req.query;

        const onibus = await onibusService.getAll(filtros);
        return res.json(onibus);
    }catch(error){
        return res.status(500).json({error: "Não foi possivel obter onibus"})
    }

}
async function getById(req: Request, res: Response){
    try{
        const {id} = req.params;

        const onibus = await onibusService.getById(Number(id));
        return res.json(onibus);
    }catch(error){
        return res.status(500).json({error: "Não foi possivel obter onibus"})
    }
}

async function create(req: Request, res: Response){
    try{
        const onibus = await onibusService.create(req.body);
        return res.status(201).json(onibus);
    }catch(e){
        console.error(e);
        return res.status(500).json({e: "Erro ao cadastrar onibus!"})
    }
}

async function update(req: Request, res: Response){
    try{
        const {id} = req.params;
        const onibus = await onibusService.update(Number(id), req.body);
        return res.status(201).json(onibus);
    }catch(e){
        console.error(e);
        return res.status(500).json({e: "Erro ao atualizar onibus!"})
    }
}

async function remove(req: Request, res: Response){
    try{
        const {id} = req.params;
        const onibus = await onibusService.remove(Number(id));
        return res.status(204).json(onibus);
    }catch(e){
        console.error(e);
        return res.status(500).json({e: "Erro ao remover onibus!"})
    }
}

export const onibusController = {
    getAll, create, getById, update, remove
}