import { useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import HotelIcon from "@mui/icons-material/Hotel";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import AddIcon from "@mui/icons-material/Add";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import BedroomParentIcon from "@mui/icons-material/BedroomParent";
import PaymentsIcon from "@mui/icons-material/Payments";
import HowToRegIcon from "@mui/icons-material/HowToReg";

import { useNavigate, useParams } from "react-router-dom";
import {
  useGetByIdViagem,
  useGetHoteisViagem,
  useGetOnibusViagem,
  useViagem,
} from "../../../features/hooks/useViagem";
import { useGetHoteis } from "../../../features/hooks/useHotel";
import { useGetOnibus } from "../../../features/hooks/useOnibus";
import { AdminPage, PageHeader, SectionCard } from "../../../shared/components/AdminPage";
import { ViagemOperacionalForm } from "./ViagemOperacionalForm";

export function ViagemDetalhesPage() {
  const navigate = useNavigate();
  const { viagemId } = useParams();
  const idViagem = Number(viagemId);
  const viagemMutation = useViagem();

  const [hotelSelecionadoId, setHotelSelecionadoId] = useState("");
  const [onibusSelecionadoId, setOnibusSelecionadoId] = useState("");

  const { data: viagem, isLoading: loadingViagem, isError: errorViagem } =
    useGetByIdViagem(idViagem);
  const {
    data: viagemHotel,
    isLoading: loadingViagemHotel,
    isError: errorViagemHotel,
  } = useGetHoteisViagem(idViagem);
  const {
    data: viagemOnibus,
    isLoading: loadingViagemOnibus,
    isError: errorViagemOnibus,
  } = useGetOnibusViagem(idViagem);
  const { data: hoteis, isLoading: loadingHoteis } = useGetHoteis({});
  const { data: onibus, isLoading: loadingOnibus } = useGetOnibus({});

  function formatarData(data?: string) {
    if (!data) return "-";
    return new Date(data).toLocaleDateString("pt-BR");
  }

  async function adicionarHotel() {
    if (!hotelSelecionadoId) return;

    await viagemMutation.mutationCreateHotelViagem.mutateAsync({
      viagemId: idViagem,
      hotelId: Number(hotelSelecionadoId),
    });

    setHotelSelecionadoId("");
  }

  async function adicionarOnibus() {
    if (!onibusSelecionadoId) return;

    await viagemMutation.mutationCreateOnibusViagem.mutateAsync({
      viagemId: idViagem,
      onibusId: Number(onibusSelecionadoId),
    });

    setOnibusSelecionadoId("");
  }

  return (
    <AdminPage>
      <PageHeader
        title="Detalhes da viagem"
        description="Confira os dados principais e vincule hotéis e ônibus à viagem."
        icon={<TravelExploreIcon />}
        action={
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
          <Button
            variant="contained"
            color="success"
            startIcon={<HowToRegIcon />}
            fullWidth
            onClick={() => navigate(`/viagens/${idViagem}/operacao`)}
          >
            Operação
          </Button>
          <Button
            variant="contained"
            startIcon={<PaymentsIcon />}
            fullWidth
            onClick={() => navigate(`/viagens/${idViagem}/financeiro`)}
          >
            Financeiro
          </Button>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/viagens")}
            sx={{ borderRadius: 2, minHeight: 48 }}
          >
            Voltar para viagens
          </Button>
          </Stack>
        }
      />

      <SectionCard title="Resumo">
        {loadingViagem && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {errorViagem && (
          <Typography color="error" sx={{ fontWeight: 700 }}>
            Erro ao carregar detalhes da viagem.
          </Typography>
        )}

        {viagem && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr 1fr 1fr" },
              gap: 2,
            }}
          >
            <Box>
              <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Viagem</Typography>
              <Typography sx={{ fontWeight: 800 }}>{viagem.nome}</Typography>
              <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
                Viagem #{viagem.id}
              </Typography>
            </Box>
            <Box>
              <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Destino</Typography>
              <Typography sx={{ fontWeight: 700 }}>{viagem.destino || "-"}</Typography>
            </Box>
            <Box>
              <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Saída</Typography>
              <Typography sx={{ fontWeight: 700 }}>{formatarData(viagem.dataSaida)}</Typography>
            </Box>
            <Box>
              <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Retorno</Typography>
              <Typography sx={{ fontWeight: 700 }}>{formatarData(viagem.dataRetorno)}</Typography>
            </Box>
          </Box>
        )}
      </SectionCard>

      {viagem && <ViagemOperacionalForm key={viagem.id} viagem={viagem} />}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
          gap: 2,
        }}
      >
        <SectionCard
          title="Hotéis da viagem"
          description="Vincule um hotel já cadastrado para facilitar a conferência do roteiro."
        >
          <Stack spacing={2}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr auto" },
                gap: 2,
              }}
            >
              <FormControl fullWidth>
                <InputLabel>Hotel</InputLabel>
                <Select
                  label="Hotel"
                  value={hotelSelecionadoId}
                  onChange={(e) => setHotelSelecionadoId(e.target.value)}
                  disabled={loadingHoteis}
                >
                  {hoteis?.map((hotel: any) => (
                    <MenuItem key={hotel.id} value={String(hotel.id)}>
                      {hotel.nome}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={adicionarHotel}
                disabled={!hotelSelecionadoId}
                sx={{ borderRadius: 2, minHeight: 54 }}
              >
                Adicionar
              </Button>
            </Box>

            {loadingViagemHotel && (
              <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
                <CircularProgress size={24} />
              </Box>
            )}

            {errorViagemHotel && (
              <Typography color="error" sx={{ fontWeight: 700 }}>
                Erro ao carregar hotéis da viagem.
              </Typography>
            )}

            {!loadingViagemHotel && !errorViagemHotel && !viagemHotel?.length && (
              <Typography color="text.secondary">Nenhum hotel vinculado ainda.</Typography>
            )}

            {!loadingViagemHotel && !errorViagemHotel && !!viagemHotel?.length && (
              <TableContainer sx={{ overflowX: "auto", border: "1px solid #d8e2ec", borderRadius: 2 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: "#f4f7fb" }}>
                      <TableCell sx={{ fontWeight: 800 }}>Hotel</TableCell>
                      <TableCell sx={{ fontWeight: 800 }}>Identificação</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 800 }}>Quartos</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {viagemHotel.map((item: any) => (
                      <TableRow key={item.hotelId} hover>
                        <TableCell>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <HotelIcon color="primary" fontSize="small" />
                            <Typography sx={{ fontWeight: 700 }}>
                              {item.hotel?.nome || `Hotel #${item.hotelId}`}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>Hotel #{item.hotelId}</TableCell>
                        <TableCell align="right">
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<BedroomParentIcon />}
                            onClick={() =>
                              navigate(`/viagens/${idViagem}/hoteis/${item.hotelId}/hospedagem`)
                            }
                            sx={{ borderRadius: 2 }}
                          >
                            Organizar
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Stack>
        </SectionCard>

        <SectionCard
          title="Ônibus da viagem"
          description="Vincule os veículos que levarão os passageiros nesta viagem."
        >
          <Stack spacing={2}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr auto" },
                gap: 2,
              }}
            >
              <FormControl fullWidth>
                <InputLabel>Ônibus</InputLabel>
                <Select
                  label="Ônibus"
                  value={onibusSelecionadoId}
                  onChange={(e) => setOnibusSelecionadoId(e.target.value)}
                  disabled={loadingOnibus}
                >
                  {onibus?.map((item: any) => (
                    <MenuItem key={item?.id} value={String(item?.id)}>
                      {item?.modelo || `Ônibus #${item?.id}`} - {item?.capacidade} lugares
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={adicionarOnibus}
                disabled={!onibusSelecionadoId}
                sx={{ borderRadius: 2, minHeight: 54 }}
              >
                Adicionar
              </Button>
            </Box>

            {loadingViagemOnibus && (
              <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
                <CircularProgress size={24} />
              </Box>
            )}

            {errorViagemOnibus && (
              <Typography color="error" sx={{ fontWeight: 700 }}>
                Erro ao carregar ônibus da viagem.
              </Typography>
            )}

            {!loadingViagemOnibus && !errorViagemOnibus && !viagemOnibus?.length && (
              <Typography color="text.secondary">Nenhum ônibus vinculado ainda.</Typography>
            )}

            {!loadingViagemOnibus && !errorViagemOnibus && !!viagemOnibus?.length && (
              <TableContainer sx={{ overflowX: "auto", border: "1px solid #d8e2ec", borderRadius: 2 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: "#f4f7fb" }}>
                      <TableCell sx={{ fontWeight: 800 }}>Ônibus</TableCell>
                      <TableCell sx={{ fontWeight: 800 }}>Capacidade</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {viagemOnibus.map((item: any) => (
                      <TableRow key={item.onibusId} hover>
                        <TableCell>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <DirectionsBusIcon color="primary" fontSize="small" />
                            <Typography sx={{ fontWeight: 700 }}>
                              {item.onibus?.modelo || `Ônibus #${item.onibusId}`}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{item.onibus?.capacidade || "-"} lugares</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Stack>
        </SectionCard>
      </Box>
    </AdminPage>
  );
}
