import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import BedroomParentIcon from "@mui/icons-material/BedroomParent";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";

import {
  useGetByIdViagem,
  useGetHoteisViagem,
  useGetHospedagemHotelViagem,
  useGetPassageirosViagem,
  useViagem,
} from "../../../features/hooks/useViagem";
import { AdminPage, PageHeader, SectionCard } from "../../../shared/components/AdminPage";

type QuartoForm = {
  id: string;
  numero: string;
  capacidade: number;
  clienteIds: number[];
};

const capacidades = [2, 3, 4, 5];

function criarQuarto(index: number): QuartoForm {
  return {
    id: `${Date.now()}-${index}`,
    numero: String(index + 1).padStart(2, "0"),
    capacidade: 2,
    clienteIds: [],
  };
}

export function HospedagemHotelPage() {
  const navigate = useNavigate();
  const { viagemId, hotelId } = useParams();
  const idViagem = Number(viagemId);
  const idHotel = Number(hotelId);

  const [quartos, setQuartos] = useState<QuartoForm[]>([]);

  const { data: viagem } = useGetByIdViagem(idViagem);
  const { data: hoteisViagem } = useGetHoteisViagem(idViagem);
  const {
    data: passageiros,
    isLoading: loadingPassageiros,
    isError: errorPassageiros,
  } = useGetPassageirosViagem(idViagem);
  const {
    data: hospedagem,
    isLoading: loadingHospedagem,
  } = useGetHospedagemHotelViagem(idViagem, idHotel);
  const { mutationSaveHospedagemHotel } = useViagem();

  const hotel = hoteisViagem?.find((item: any) => item.hotelId === idHotel)?.hotel;

  useEffect(() => {
    if (!hospedagem) return;

    const quartosCarregados = hospedagem.map((apartamento: any, index: number) => ({
      id: String(apartamento.id),
      numero: apartamento.numero || String(index + 1).padStart(2, "0"),
      capacidade: apartamento.capacidade || 2,
      clienteIds: apartamento.hospedagens?.map((item: any) => item.clienteId) ?? [],
    }));

    setQuartos(quartosCarregados);
  }, [hospedagem]);

  const clienteIdsSelecionados = useMemo(
    () => quartos.flatMap((quarto) => quarto.clienteIds),
    [quartos],
  );

  const passageirosDisponiveis = useMemo(() => {
    return (passageiros ?? []).filter(
      (item: any) => !clienteIdsSelecionados.includes(item.clienteId),
    );
  }, [passageiros, clienteIdsSelecionados]);

  function getNomeCliente(clienteId: number) {
    const passageiro = passageiros?.find((item: any) => item.clienteId === clienteId);
    return passageiro?.cliente?.nome || `Cliente #${clienteId}`;
  }

  function adicionarQuarto() {
    setQuartos((prev) => [...prev, criarQuarto(prev.length)]);
  }

  function removerQuarto(id: string) {
    setQuartos((prev) => prev.filter((quarto) => quarto.id !== id));
  }

  function alterarQuarto(id: string, data: Partial<QuartoForm>) {
    setQuartos((prev) =>
      prev.map((quarto) => {
        if (quarto.id !== id) return quarto;

        const proximo = { ...quarto, ...data };

        if (data.capacidade && proximo.clienteIds.length > data.capacidade) {
          proximo.clienteIds = proximo.clienteIds.slice(0, data.capacidade);
        }

        return proximo;
      }),
    );
  }

  function adicionarPassageiro(quartoId: string, clienteId: number) {
    setQuartos((prev) =>
      prev.map((quarto) => {
        if (quarto.id !== quartoId) return quarto;
        if (quarto.clienteIds.length >= quarto.capacidade) return quarto;

        return {
          ...quarto,
          clienteIds: [...quarto.clienteIds, clienteId],
        };
      }),
    );
  }

  function removerPassageiro(quartoId: string, clienteId: number) {
    setQuartos((prev) =>
      prev.map((quarto) =>
        quarto.id === quartoId
          ? {
              ...quarto,
              clienteIds: quarto.clienteIds.filter((id) => id !== clienteId),
            }
          : quarto,
      ),
    );
  }

  async function salvarHospedagem() {
    const quartosValidos = quartos.filter((quarto) => quarto.numero.trim());

    await mutationSaveHospedagemHotel.mutateAsync({
      viagemId: idViagem,
      hotelId: idHotel,
      quartos: quartosValidos.map((quarto) => ({
        numero: quarto.numero,
        capacidade: quarto.capacidade,
        clienteIds: quarto.clienteIds,
      })),
    });
  }

  return (
    <AdminPage>
      <PageHeader
        title="Passageiros no hotel"
        description="Organize os passageiros desta viagem em quartos de 2, 3, 4 ou 5 pessoas."
        icon={<BedroomParentIcon />}
        action={
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(`/viagens/${idViagem}/detalhes`)}
            sx={{ borderRadius: 2, minHeight: 48 }}
          >
            Voltar
          </Button>
        }
      />

      <SectionCard title="Viagem e hotel selecionados">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
            gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Viagem</Typography>
            <Typography sx={{ fontWeight: 800 }}>{viagem?.nome || `Viagem #${idViagem}`}</Typography>
          </Box>
          <Box>
            <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Hotel</Typography>
            <Typography sx={{ fontWeight: 800 }}>{hotel?.nome || `Hotel #${idHotel}`}</Typography>
          </Box>
          <Box>
            <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Sem quarto</Typography>
            <Typography sx={{ fontWeight: 800 }}>{passageirosDisponiveis.length} passageiro(s)</Typography>
          </Box>
        </Box>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "0.8fr 1.2fr" },
          gap: 2,
        }}
      >
        <SectionCard
          title="Passageiros disponíveis"
          description="Apenas passageiros já adicionados nesta viagem aparecem aqui."
        >
          {loadingPassageiros && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <CircularProgress size={24} />
              <Typography sx={{ fontWeight: 700 }}>Carregando passageiros...</Typography>
            </Box>
          )}

          {errorPassageiros && (
            <Typography color="error" sx={{ fontWeight: 700 }}>
              Erro ao carregar passageiros da viagem.
            </Typography>
          )}

          {!loadingPassageiros && !errorPassageiros && passageirosDisponiveis.length === 0 && (
            <Typography color="text.secondary">
              Todos os passageiros já foram colocados em quartos.
            </Typography>
          )}

          <Stack spacing={1}>
            {passageirosDisponiveis.map((item: any) => (
              <Paper
                key={item.clienteId}
                elevation={0}
                sx={{
                  p: 1.5,
                  border: "1px solid #d8e2ec",
                  borderRadius: 2,
                  bgcolor: "#fbfdff",
                }}
              >
                <Typography sx={{ fontWeight: 800 }}>{item.cliente?.nome}</Typography>
                <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
                  {item.cliente?.telefone || "Telefone não informado"}
                </Typography>
              </Paper>
            ))}
          </Stack>
        </SectionCard>

        <SectionCard
          title="Quartos"
          description="Adicione quartos e selecione os passageiros de cada um."
          action={
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={adicionarQuarto}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              Adicionar quarto
            </Button>
          }
        >
          {loadingHospedagem && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
              <CircularProgress size={24} />
              <Typography sx={{ fontWeight: 700 }}>Carregando quartos...</Typography>
            </Box>
          )}

          {quartos.length === 0 && !loadingHospedagem && (
            <Typography color="text.secondary">
              Nenhum quarto criado ainda. Clique em "Adicionar quarto" para começar.
            </Typography>
          )}

          <Stack spacing={2}>
            {quartos.map((quarto, index) => {
              const quartoCheio = quarto.clienteIds.length >= quarto.capacidade;

              return (
                <Paper
                  key={quarto.id}
                  elevation={0}
                  sx={{
                    p: 2,
                    border: "1px solid #d8e2ec",
                    borderRadius: 2,
                    bgcolor: "#fbfdff",
                  }}
                >
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", md: "1fr 170px auto" },
                      gap: 2,
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <TextField
                      label="Número ou nome do quarto"
                      value={quarto.numero}
                      onChange={(e) => alterarQuarto(quarto.id, { numero: e.target.value })}
                      fullWidth
                    />

                    <TextField
                      select
                      label="Capacidade"
                      value={quarto.capacidade}
                      onChange={(e) =>
                        alterarQuarto(quarto.id, { capacidade: Number(e.target.value) })
                      }
                      fullWidth
                    >
                      {capacidades.map((capacidade) => (
                        <MenuItem key={capacidade} value={capacidade}>
                          {capacidade} pessoas
                        </MenuItem>
                      ))}
                    </TextField>

                    <IconButton color="error" onClick={() => removerQuarto(quarto.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                    <Typography sx={{ fontWeight: 800 }}>Quarto {index + 1}</Typography>
                    <Chip
                      size="small"
                      color={quartoCheio ? "success" : "primary"}
                      variant="outlined"
                      label={`${quarto.clienteIds.length}/${quarto.capacidade} pessoa(s)`}
                    />
                  </Box>

                  <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    sx={{ mb: 2, flexWrap: "wrap" }}
                  >
                    {quarto.clienteIds.length === 0 && (
                      <Typography color="text.secondary">Nenhum passageiro neste quarto.</Typography>
                    )}

                    {quarto.clienteIds.map((clienteId) => (
                      <Chip
                        key={clienteId}
                        label={getNomeCliente(clienteId)}
                        onDelete={() => removerPassageiro(quarto.id, clienteId)}
                        deleteIcon={<PersonRemoveIcon />}
                        color="primary"
                        variant="outlined"
                      />
                    ))}
                  </Stack>

                  <Select
                    value=""
                    displayEmpty
                    fullWidth
                    disabled={quartoCheio || passageirosDisponiveis.length === 0}
                    onChange={(e) => adicionarPassageiro(quarto.id, Number(e.target.value))}
                  >
                    <MenuItem value="">
                      {quartoCheio ? "Quarto cheio" : "Adicionar passageiro ao quarto"}
                    </MenuItem>
                    {passageirosDisponiveis.map((item: any) => (
                      <MenuItem key={item.clienteId} value={item.clienteId}>
                        {item.cliente?.nome || `Cliente #${item.clienteId}`}
                      </MenuItem>
                    ))}
                  </Select>
                </Paper>
              );
            })}
          </Stack>

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
            <Button
              variant="contained"
              startIcon={
                mutationSaveHospedagemHotel.isPending ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  <SaveIcon />
                )
              }
              disabled={mutationSaveHospedagemHotel.isPending}
              onClick={salvarHospedagem}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              {mutationSaveHospedagemHotel.isPending ? "Salvando..." : "Salvar quartos"}
            </Button>
          </Box>
        </SectionCard>
      </Box>
    </AdminPage>
  );
}
