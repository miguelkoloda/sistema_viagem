import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { HotelService } from "../services/HotelService";
import type { HotelFilters } from "../types/filters/hotelFilter";
import type { CreateHotel } from "../types/hotel";

export function useGetHoteis(filters?: HotelFilters) {
  return useQuery({
    queryKey: ["hoteis", filters],
    queryFn: () => HotelService.getAll(filters),
  });
}


export function useCreateHotel() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateHotel) => HotelService.create(data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["hoteis"],
            });
        },
    });
}

export function useDeleteHotel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => HotelService.remove(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["hoteis"],
      });
    },
  });
}