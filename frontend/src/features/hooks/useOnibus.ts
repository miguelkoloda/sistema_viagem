import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateOnibus } from "../types/onibus";
import { onibusService } from "../services/OnibusService";

export function useGetOnibus(filters?: any) {
    return useQuery({
        queryKey: ["onibus", filters],
        queryFn: () => onibusService.getAll(filters),
    });
}

export function useOnibus() {
    const queryClient = useQueryClient();

    const mutationCreateOnibus = useMutation({
        mutationFn: (data: CreateOnibus) => onibusService.create(data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["onibus"],
            });
        },
    });

    const mutationRemoveOnibus = useMutation({
        mutationFn: (id: number) => onibusService.remove(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["onibus"],
            });
        },
    });

    return {
        mutationCreateOnibus,
        mutationRemoveOnibus,
    };
}