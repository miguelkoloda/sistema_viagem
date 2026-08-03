import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Client, CreateClient, UpdateClienteMutation } from "../types/cliente";
import ClienteService from "../services/ClienteService";


export function useGetCliente(filters: any){
    return useQuery<Client[]>({
        queryKey: ["clientes", filters],
        queryFn: () => ClienteService.getAll(filters),
        staleTime: 1000 * 60
    })
}

export function useGetByIdCliente(id: number){
    return useQuery<Client>({
        queryKey: ["clientes", id],
        queryFn: ()=> ClienteService.getById(id),
        enabled: !!id,
        staleTime: 1000 * 60
    })
}

export const useCliente = ()=>{
    const queryClient = useQueryClient();

    const mutationCreateCliente = useMutation({
        mutationFn: (dataRequest: CreateClient) => 
            ClienteService.create(dataRequest),

        onSuccess: ()=> {
            queryClient.invalidateQueries({
                queryKey: ["clientes"],
            })
        },

        onError: (error) => {
            console.error(error, " Erro ao adicionar cliente!")
        }
    })

    const mutationUpdateCliente = useMutation<Client, Error, UpdateClienteMutation>({
        mutationFn: ({ id, data }) => ClienteService.update(id, data),

        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:["clientes"],
            })
        },

        onError: (error)=> {
            console.error(error, " Erro ao atualizar cliente!")
        }
    })

    const mutationRemoveCliente = useMutation({
        mutationFn: ( id: number ) => ClienteService.remove(id),

        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:["clientes"],
            })
        },

        onError: (error)=> {
            console.error(error, " Erro ao remover cliente!")
        }
    })

    const mutationCargaCliente = useMutation({
        mutationFn: ( file: File ) => ClienteService.cargaClientes(file),

        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:["clientes"],
            })
        },

        onError: (error)=> {
            console.error(error, " Erro ao realizar carga de cliente(s)!")
        }
    })

    return {
        mutationCreateCliente,
        mutationUpdateCliente,
        mutationRemoveCliente,
        mutationCargaCliente
    }
}
