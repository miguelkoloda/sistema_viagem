import { useQuery } from "@tanstack/react-query"
import type { Cidade } from "../types/cidade"
import type { CidadeFilter } from "../types/filters/cidadeFilter"
import CidadeService from "../services/CidadeService"

export function useGetCidade(filters: CidadeFilter){
    return useQuery<Cidade[]>({
        queryKey: ["cidade", filters],
        queryFn: () => CidadeService.getAll(filters),
        staleTime: 1000 * 60
    })
}

export function useGetByIdCidade(id: number){
    return useQuery<Cidade>({
        queryKey: ["cidade", id],
        queryFn: ()=> CidadeService.getById(id),
        enabled: !!id,
        staleTime: 1000 * 60
    })
}