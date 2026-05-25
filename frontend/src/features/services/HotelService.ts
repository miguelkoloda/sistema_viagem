import type { HotelFilters } from "../types/filters/hotelFilter";
import type { CreateHotel, Hotel } from "../types/hotel";
import { api } from "../../shared/utils/axios";


const URL = "hotel";

async function getAll(filters?: HotelFilters): Promise<Hotel[]> {
  const response = await api.get(URL, {
    params: filters,
  });

  return response.data;
}

async function getById(id: number): Promise<Hotel> {
  const response = await api.get(`${URL}/${id}`);
  return response.data;
}

async function create(data: CreateHotel) {
    const response = await api.post(URL, data);

    return response.data;
}


async function remove(id: number) {
  const response = await api.delete(`${URL}/${id}`);
  return response.data;
}

export const HotelService = {
  getAll,
  getById,
  create,
  remove,
};