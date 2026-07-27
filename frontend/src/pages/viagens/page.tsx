import { useMemo, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import PeopleIcon from "@mui/icons-material/People";
import InfoIcon from "@mui/icons-material/Info";
import { useNavigate } from "react-router-dom";
import type { Viagem } from "../../features/types/viagem";
import { useGetViagem, useViagem } from "../../features/hooks/useViagem";
import { ConfirmDialog } from "../../shared/components/ConfirmDialog";
import { AdminPage, PageHeader, SectionCard } from "../../shared/components/AdminPage";

export function ViagensPage() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [destino, setDestino] = useState("");
  const [viagemSelecionada, setViagemSelecionada] = useState<Viagem | null>(null);

  const { data: viagens, isLoading, isError } = useGetViagem();
  const deleteViagem = useViagem().mutationRemoveViagem;

  const viagensFiltradas = useMemo(() => {
    return (viagens ?? []).filter((viagem: Viagem) => {
      const nomeMatch = viagem.nome
        ?.toLowerCase()
        .includes(nome.trim().toLowerCase());
      const destinoMatch = viagem.destino
        ?.toLowerCase()
        .includes(destino.trim().toLowerCase());

      return (!nome || nomeMatch) && (!destino || destinoMatch);
    });
  }, [viagens, nome, destino]);

  function abrirConfirmacao(viagem: Viagem) {
    setViagemSelecionada(viagem);
  }

  function fecharConfirmacao() {
    setViagemSelecionada(null);
  }

  async function confirmarDelete() {
    if (!viagemSelecionada) return;
    await deleteViagem.mutateAsync(viagemSelecionada.id);
    fecharConfirmacao();
  }

  function formatarData(data?: Date | string) {
    if (!data) return "-";
    return new Date(data).toLocaleDateString("pt-BR");
  }

  return (
    <>
      <AdminPage>
        <PageHeader
          title="Viagens"
          description="Consulte, cadastre e acompanhe as viagens em uma lista simples de ler."
          icon={<TravelExploreIcon />}
          action={
            <Button
              fullWidth
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate("/viagens/new")}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              Nova viagem
            </Button>
          }
        />

        <SectionCard
          title="Filtros"
          description="Digite parte do nome ou destino para encontrar uma viagem rapidamente."
        >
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
              label="Buscar por destino"
              value={destino}
              onChange={(e) => setDestino(e.target.value)}
              fullWidth
            />
          </Box>
        </SectionCard>

        <SectionCard
          title="Viagens cadastradas"
          description={`${viagensFiltradas.length} registro(s) encontrado(s).`}
        >
          {isLoading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          )}

          {isError && (
            <Typography color="error" sx={{ fontWeight: 700 }}>
              Erro ao carregar viagens.
            </Typography>
          )}

          {!isLoading && !isError && viagensFiltradas.length === 0 && (
            <Typography color="text.secondary">Nenhuma viagem encontrada.</Typography>
          )}

          {!isLoading && !isError && viagensFiltradas.length > 0 && (
            <TableContainer sx={{ overflowX: "auto", border: "1px solid #d8e2ec", borderRadius: 2 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#f4f7fb" }}>
                    <TableCell sx={{ fontWeight: 800 }}>Viagem</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Destino</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Saída</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Retorno</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>Ações</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {viagensFiltradas.map((viagem: Viagem) => (
                    <TableRow key={viagem.id} hover>
                      <TableCell>
                        <Typography sx={{ fontWeight: 800 }}>{viagem.nome}</Typography>
                        <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
                          Viagem #{viagem.id}
                        </Typography>
                      </TableCell>
                      <TableCell>{viagem.destino || "-"}</TableCell>
                      <TableCell>{formatarData(viagem.dataSaida)}</TableCell>
                      <TableCell>{formatarData(viagem.dataRetorno)}</TableCell>
                      <TableCell align="right">
                        <Tooltip title="Detalhes da viagem">
                          <IconButton
                            color="secondary"
                            onClick={() => navigate(`/viagens/${viagem.id}/detalhes`)}
                          >
                            <InfoIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Ver passageiros">
                          <IconButton
                            color="info"
                            onClick={() => navigate(`/viagens/${viagem.id}/passageiros`)}
                          >
                            <PeopleIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Excluir viagem">
                          <IconButton color="error" onClick={() => abrirConfirmacao(viagem)}>
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </SectionCard>
      </AdminPage>

      <ConfirmDialog
        open={!!viagemSelecionada}
        title="Excluir viagem"
        description={
          viagemSelecionada
            ? `Tem certeza que deseja excluir "${viagemSelecionada.nome}"? Essa ação não pode ser desfeita.`
            : ""
        }
        confirmText="Excluir"
        cancelText="Cancelar"
        loading={deleteViagem.isPending}
        onClose={fecharConfirmacao}
        onConfirm={confirmarDelete}
      />
    </>
  );
}
