import { api } from "../../shared/utils/axios";
import type { CreateOnibus, Onibus } from "../types/onibus";


const URL = "onibus";

async function getAll(filters?: any): Promise<Onibus[]> {
  const response = await api.get(URL, {
    params: filters,
  });

  return response.data;
}

async function getById(id: number): Promise<Onibus> {
  const response = await api.get(`${URL}/${id}`);
  return response.data;
}

async function create(data: CreateOnibus) {
    const response = await api.post(URL, data);

    return response.data;
}


async function remove(id: number) {
  const response = await api.delete(`${URL}/${id}`);
  return response.data;
}

export const onibusService = {
  getAll,
  getById,
  create,
  remove,
};