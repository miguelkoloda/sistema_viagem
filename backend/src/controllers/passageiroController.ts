import { Request, Response } from "express";
import * as passageiroService from "../services/passageiroService";

async function listar(req: Request, res: Response) {
  try {
    const filtros = req.query;

    const passageiros = await passageiroService.listar(filtros);
    return res.json(passageiros);
  } catch (_error) {
    return res.status(500).json({ error: "Erro ao buscar passageiros" });
  }
}

async function criar(req: Request, res: Response) {
  try {
    const passageiro = await passageiroService.criar(req.body);
    return res.status(201).json(passageiro);
  } catch (error) {
    return res.status(500).json({ error: "Nao foi possivel adicionar passageiro" });
  }
}



export { listar, criar };
