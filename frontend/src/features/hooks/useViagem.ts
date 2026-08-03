import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { viagemService } from "../services/ViagemService";
import type { CreateViagem, UpdateViagem } from "../types/viagem";

export function useGetViagem(filters?: any) {
    return useQuery({
        queryKey: ["viagem", filters],
        queryFn: () => viagemService.getAll(),
    });
}

export function useGetByIdViagem(id: number) {
    return useQuery({
        queryKey: ["viagem", id],
        queryFn: () => viagemService.getById(id),
        enabled: !!id,
    });
}

export function useGetPendenciasDashboard() {
    return useQuery({ queryKey: ["dashboard-pendencias"], queryFn: viagemService.getPendencias });
}

export function useGetHoteisViagem(viagemId: number) {
    return useQuery({
        queryKey: ["viagem-hoteis", viagemId],
        queryFn: () => viagemService.getHoteis(viagemId),
        enabled: !!viagemId,
    });
}

export function useGetOnibusViagem(viagemId: number) {
    return useQuery({
        queryKey: ["viagem-onibus", viagemId],
        queryFn: () => viagemService.getOnibus(viagemId),
        enabled: !!viagemId,
    });
}

export function useGetPassageirosViagem(viagemId: number) {
    return useQuery({
        queryKey: ["viagem-passageiros", viagemId],
        queryFn: () => viagemService.getByPassageiroViagem(viagemId),
        enabled: !!viagemId,
    });
}

export function useGetHospedagemHotelViagem(viagemId: number, hotelId: number) {
    return useQuery({
        queryKey: ["viagem-hotel-hospedagem", viagemId, hotelId],
        queryFn: () => viagemService.getHospedagemHotel(viagemId, hotelId),
        enabled: !!viagemId && !!hotelId,
    });
}

export function useViagem() {
    const queryClient = useQueryClient();

    const mutationCreateViagem = useMutation({
        mutationFn: (data: CreateViagem) => viagemService.create(data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["viagem"],
            });
        },
    });


    const mutationUpdateViagem = useMutation({
        mutationFn: ({
            id,
            dataRequest,
        }: {
            id: number;
            dataRequest: UpdateViagem;
        }) => viagemService.update(id, dataRequest),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["viagem"],
            });
        },
    });

    const mutationRemoveViagem = useMutation({
        mutationFn: (id: number) => viagemService.remove(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["viagem"],
            });
        },
    });

    const mutationCreateHotelViagem = useMutation({
        mutationFn: ({
            viagemId,
            hotelId,
        }: {
            viagemId: number;
            hotelId: number;
        }) => viagemService.createHotel(viagemId, hotelId),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["viagem"],
            });

            queryClient.invalidateQueries({
                queryKey: ["viagem", variables.viagemId],
            });

            queryClient.invalidateQueries({
                queryKey: ["viagem-hoteis", variables.viagemId],
            });
        },
    });

    const mutationRemoveHotelViagem = useMutation({
        mutationFn: ({
            viagemId,
            hotelId,
        }: {
            viagemId: number;
            hotelId: number;
        }) => viagemService.removeHotel(viagemId, hotelId),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["viagem"],
            });

            queryClient.invalidateQueries({
                queryKey: ["viagem", variables.viagemId],
            });

            queryClient.invalidateQueries({
                queryKey: ["viagem-hoteis", variables.viagemId],
            });
        },
    });

    const mutationCreateOnibusViagem = useMutation({
        mutationFn: ({
            viagemId,
            onibusId,
        }: {
            viagemId: number;
            onibusId: number;
        }) => viagemService.createOnibus(viagemId, onibusId),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["viagem"],
            });

            queryClient.invalidateQueries({
                queryKey: ["viagem", variables.viagemId],
            });

            queryClient.invalidateQueries({
                queryKey: ["viagem-onibus", variables.viagemId],
            });
        },
    });

    const mutationRemoveOnibusViagem = useMutation({
        mutationFn: ({
            viagemId,
            onibusId,
        }: {
            viagemId: number;
            onibusId: number;
        }) => viagemService.removeOnibus(viagemId, onibusId),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["viagem"],
            });

            queryClient.invalidateQueries({
                queryKey: ["viagem", variables.viagemId],
            });

            queryClient.invalidateQueries({
                queryKey: ["viagem-onibus", variables.viagemId],
            });
        },
    });

    const mutationCreatePassageiroViagem = useMutation({
    mutationFn: ({
        viagemId,
        clienteId,
        onibusId,
        usaPoltrona,
        numeroPoltrona,
    }: {
        viagemId: number;
        clienteId: number;
        onibusId: number;
        usaPoltrona: boolean;
        numeroPoltrona: number | null;
    }) =>
        viagemService.createPassageiro(
            viagemId,
            clienteId,
            onibusId,
            usaPoltrona,
            numeroPoltrona,
        ),

    onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
            queryKey: ["viagem-passageiros", variables.viagemId],
        });
    },
});
    const mutationSaveHospedagemHotel = useMutation({
        mutationFn: ({
            viagemId,
            hotelId,
            quartos,
        }: {
            viagemId: number;
            hotelId: number;
            quartos: Array<{
                numero: string;
                capacidade: number;
                clienteIds: number[];
            }>;
        }) => viagemService.saveHospedagemHotel(viagemId, hotelId, quartos),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["viagem-hotel-hospedagem", variables.viagemId, variables.hotelId],
            });

            queryClient.invalidateQueries({
                queryKey: ["viagem-hoteis", variables.viagemId],
            });
        },
    });
    const mutationUpdateEmbarque = useMutation({
        mutationFn: ({ viagemId, clienteId, status }: { viagemId: number; clienteId: number; status: string }) =>
            viagemService.updateEmbarque(viagemId, clienteId, status),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ["viagem-passageiros", variables.viagemId] });
            queryClient.invalidateQueries({ queryKey: ["dashboard-pendencias"] });
        },
    });
    const mutationCreatePassageirosEmLote = useMutation({
        mutationFn: ({ viagemId, passageiros }: { viagemId: number; passageiros: Array<{ clienteId: number; onibusId: number; usaPoltrona: boolean; numeroPoltrona: number | null }> }) =>
            viagemService.createPassageirosEmLote(viagemId, passageiros),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ["viagem-passageiros", variables.viagemId] });
            queryClient.invalidateQueries({ queryKey: ["dashboard-pendencias"] });
        },
    });
    return {
        mutationCreateViagem,
        mutationUpdateViagem,
        mutationRemoveViagem,

        mutationCreateHotelViagem,
        mutationRemoveHotelViagem,

        mutationCreateOnibusViagem,
        mutationRemoveOnibusViagem,

        mutationCreatePassageiroViagem,
        mutationSaveHospedagemHotel,
        mutationUpdateEmbarque,
        mutationCreatePassageirosEmLote,
    };
}
