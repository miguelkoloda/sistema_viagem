import { api } from "../../shared/utils/axios";
import type { CreateViagem, DashboardPendencias, UpdateViagem } from "../types/viagem";

const URL = "viagem";

async function getAll() {
    const response = await api.get(URL);
    return response.data;
}

async function getById(id: number) {
    const response = await api.get(`${URL}/${id}`);
    return response.data;
}

async function getPendencias(): Promise<DashboardPendencias> {
    const response = await api.get(`${URL}/dashboard/pendencias`);
    return response.data;
}

async function create(dataRequest: CreateViagem) {
    const response = await api.post(URL, dataRequest);
    return response.data;
}

async function update(id: number, dataRequest: UpdateViagem) {
    const response = await api.put(`${URL}/${id}`, dataRequest);
    return response.data;
}

async function remove(id: number) {
    const response = await api.delete(`${URL}/${id}`);
    return response.data;
}

/* ---------------- VIAGEM HOTEL ---------------- */

async function getHoteis(viagemId: number) {
    const response = await api.get(`${URL}/${viagemId}/hoteis`);
    return response.data;
}

async function createHotel(viagemId: number, hotelId: number) {
    const response = await api.post(`${URL}/${viagemId}/hoteis`, {
        viagemId,
        hotelId,
    });

    return response.data;
}

async function removeHotel(viagemId: number, hotelId: number) {
    const response = await api.delete(`${URL}/${viagemId}/hoteis/${hotelId}`);
    return response.data;
}

/* ---------------- VIAGEM ÔNIBUS ---------------- */

async function getOnibus(viagemId: number) {
    const response = await api.get(`${URL}/${viagemId}/onibus`);
    return response.data;
}

async function createOnibus(viagemId: number, onibusId: number) {
    const response = await api.post(`${URL}/${viagemId}/onibus`, {
        viagemId,
        onibusId,
    });

    return response.data;
}

async function removeOnibus(viagemId: number, onibusId: number) {
    const response = await api.delete(`${URL}/${viagemId}/onibus/${onibusId}`);
    return response.data;
}

/* ----------------- Passageiro ------------------------- */
async function getByPassageiroViagem(viagemId: number){
    const response = await api.get(`${URL}/${viagemId}/passageiro`)
    return response.data;
}

async function createPassageiro(
    viagemId: number,
    clienteId: number,
    onibusId: number,
    usaPoltrona: boolean,
    numeroPoltrona: number | null,
) {
    const response = await api.post(`${URL}/${viagemId}/passageiros`, {
        clienteId,
        onibusId,
        usaPoltrona,
        numeroPoltrona,
    });

    return response.data;
}

async function updateEmbarque(viagemId: number, clienteId: number, status: string) {
    const response = await api.put(`${URL}/${viagemId}/passageiros/${clienteId}/embarque`, { status });
    return response.data;
}

export type PassageiroLoteRequest = {
    clienteId: number;
    onibusId: number;
    usaPoltrona: boolean;
    numeroPoltrona: number | null;
};

async function createPassageirosEmLote(viagemId: number, passageiros: PassageiroLoteRequest[]) {
    const response = await api.post(`${URL}/${viagemId}/passageiros/lote`, { passageiros });
    return response.data;
}

async function getHospedagemHotel(viagemId: number, hotelId: number) {
    const response = await api.get(`${URL}/${viagemId}/hoteis/${hotelId}/hospedagens`);
    return response.data;
}

async function saveHospedagemHotel(
    viagemId: number,
    hotelId: number,
    quartos: Array<{
        numero: string;
        capacidade: number;
        clienteIds: number[];
    }>,
) {
    const response = await api.post(`${URL}/${viagemId}/hoteis/${hotelId}/hospedagens`, {
        quartos,
    });

    return response.data;
}

export const viagemService = {
    getAll,
    getById,
    getPendencias,
    create,
    update,
    remove,

    getHoteis,
    createHotel,
    removeHotel,

    getOnibus,
    createOnibus,
    removeOnibus,

    getByPassageiroViagem,
    createPassageiro,
    updateEmbarque,
    createPassageirosEmLote,

    getHospedagemHotel,
    saveHospedagemHotel,
};
