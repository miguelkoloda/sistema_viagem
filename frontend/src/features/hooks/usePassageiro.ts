import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { passageiroService } from "../services/PassageiroService";
import type { FilterGetAll } from "../types/filters/passageiroFilter";
import type { Passageiro, PassageiroForm } from "../types/passageiro";

export function usePassageiroGetAll(filtros: FilterGetAll) {
  return useQuery<Passageiro[]>({
    queryKey: ["passageiros", filtros],
    queryFn: () => passageiroService.getAll(filtros),
    enabled: !!filtros.viagemId,
    staleTime: 1000 * 60,
  });
}

export const usePassageiro = ()=>{
 const queryClient = useQueryClient();

  const mutationCreatePassageiro = useMutation({
    mutationFn: (dataRequest: PassageiroForm) =>
      passageiroService.create(dataRequest),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["passageiros"],
      });
    },

    onError: (error) => {
      console.error("Erro ao criar passageiro", error);
    },
  });

  return {
    mutationCreatePassageiro,
  };
}