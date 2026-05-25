import { Request, Response } from "express";
import { hotelService } from "../services/hotelService";

async function getAll(req: Request, res: Response){
    try{
        const filtros = req.query;

        const hoteis = await hotelService.getAll(filtros);
        return res.json(hoteis);
    }catch(error){
        return res.status(500).json({error: "Não foi possivel obter hoteis"})
    }

}
async function getById(req: Request, res: Response){
    try{
        const {id} = req.params;

        const hotel = await hotelService.getById(Number(id));
        return res.json(hotel);
    }catch(error){
        return res.status(500).json({error: "Não foi possivel obter hotel"})
    }
}

async function create(req: Request, res: Response){
    try{
        const hotel = await hotelService.create(req.body);
        return res.status(201).json(hotel);
    }catch(e){
        console.error(e);
        return res.status(500).json({e: "Erro ao cadastrar hotel!"})
    }
}

async function update(req: Request, res: Response){
    try{
        const {id} = req.params;
        const hotel = await hotelService.update(Number(id), req.body);
        return res.status(201).json(hotel);
    }catch(e){
        console.error(e);
        return res.status(500).json({e: "Erro ao atualizar hotel!"})
    }
}

async function remove(req: Request, res: Response){
    try{
        const {id} = req.params;
        const hotel = await hotelService.remove(Number(id));
        return res.status(204).json(hotel);
    }catch(e){
        console.error(e);
        return res.status(500).json({e: "Erro ao remover hotel!"})
    }
}

export const hotelController = {
    getAll, create, getById, update, remove
}