import { useMemo, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";

import HotelIcon from "@mui/icons-material/Hotel";
import AddIcon from "@mui/icons-material/Add";

import { useNavigate } from "react-router-dom";
import type { Hotel } from "../../features/types/hotel";
import { useDeleteHotel, useGetHoteis } from "../../features/hooks/useHotel";
import { ConfirmDialog } from "../../shared/components/ConfirmDialog";
import { AdminPage, PageHeader, SectionCard } from "../../shared/components/AdminPage";
import HotelCard from "../../shared/components/HotelCard";

export function HoteisPage() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [hotelSelecionado, setHotelSelecionado] = useState<Hotel | null>(null);

  const { data: hoteis, isLoading, isError } = useGetHoteis();
  const deleteHotel = useDeleteHotel();

  const hoteisFiltrados = useMemo(() => {
    return (hoteis ?? []).filter((hotel) => {
      const nomeMatch = hotel.nome.toLowerCase().includes(nome.trim().toLowerCase());
      const cidadeMatch = hotel.cidade
        ?.toLowerCase()
        .includes(cidade.trim().toLowerCase());

      return (!nome || nomeMatch) && (!cidade || cidadeMatch);
    });
  }, [hoteis, nome, cidade]);

  function abrirConfirmacao(hotel: Hotel) {
    setHotelSelecionado(hotel);
  }

  function fecharConfirmacao() {
    setHotelSelecionado(null);
  }

  async function confirmarDelete() {
    if (!hotelSelecionado) return;
    await deleteHotel.mutateAsync(hotelSelecionado.id);
    fecharConfirmacao();
  }

  return (
    <>
      <AdminPage>
        <PageHeader
          title="Hotéis"
          description="Consulte e organize os hotéis usados nas viagens."
          icon={<HotelIcon />}
          action={
            <Button
              fullWidth
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate("/hotel/new")}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              Novo hotel
            </Button>
          }
        />

        <SectionCard title="Filtros" description="Busque pelo nome do hotel ou pela cidade.">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 2,
            }}
          >
            <TextField
              label="Buscar por nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              fullWidth
            />

            <TextField
              label="Buscar por cidade"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              fullWidth
            />
          </Box>
        </SectionCard>

        <SectionCard
          title="Hotéis cadastrados"
          description={`${hoteisFiltrados.length} registro(s) encontrado(s).`}
        >
          {isLoading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          )}

          {isError && (
            <Typography color="error" sx={{ fontWeight: 700 }}>
              Erro ao carregar hotéis.
            </Typography>
          )}

          {!isLoading && !isError && hoteisFiltrados.length === 0 && (
            <Typography color="text.secondary">Nenhum hotel encontrado.</Typography>
          )}

          <Box sx={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: 2 }}>
            {!isLoading && !isError && !!hoteisFiltrados?.length &&
              hoteisFiltrados.map((e) => (
                <Box
                  key={e.id}
                  sx={{
                    width: { xs: "100%", sm: "calc(50% - 16px)", md: "calc(25% - 16px)" }
                  }}
                >
                  <HotelCard
                    id={e.id}
                    nome={e.nome}
                    cidade={e.cidade ?? ""}
                    endereco={e.endereco ?? ""}
                    imagem={e.imagem}
                    onDeleteClick={abrirConfirmacao}
                  />
                </Box>
              ))
            }
          </Box>
        </SectionCard>
      </AdminPage>

      <ConfirmDialog
        open={!!hotelSelecionado}
        title="Excluir hotel"
        description={
          hotelSelecionado
            ? `Tem certeza que deseja excluir "${hotelSelecionado.nome}"? Essa ação não pode ser desfeita.`
            : ""
        }
        confirmText="Excluir"
        cancelText="Cancelar"
        loading={deleteHotel.isPending}
        onClose={fecharConfirmacao}
        onConfirm={confirmarDelete}
      />
    </>
  );

}
