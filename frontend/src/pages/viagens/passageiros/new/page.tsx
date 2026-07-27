import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SaveIcon from "@mui/icons-material/Save";

import { useNavigate, useParams } from "react-router-dom";
import {
  useGetByIdViagem,
  useGetOnibusViagem,
  useViagem,
} from "../../../../features/hooks/useViagem";
import { useGetCliente } from "../../../../features/hooks/useCliente";
import { AdminPage, PageHeader, SectionCard } from "../../../../shared/components/AdminPage";

export function CreatePassageiroViagemPage() {
  const navigate = useNavigate();
  const { viagemId } = useParams();
  const idViagem = Number(viagemId);

  const [clienteId, setClienteId] = useState("");
  const [onibusId, setOnibusId] = useState("");
  const [numeroPoltrona, setNumeroPoltrona] = useState("");
  const [usaPoltrona, setUsaPoltrona] = useState(true);

  const { data: viagem, isLoading: loadingViagem, isError: errorViagem } =
    useGetByIdViagem(idViagem);
  const {
    data: clientes,
    isLoading: loadingClientes,
    isError: errorClientes,
  } = useGetCliente({});
  const {
    data: onibusViagem,
    isLoading: loadingOnibusViagem,
    isError: errorOnibusViagem,
  } = useGetOnibusViagem(idViagem);

  const passageiroMutation = useViagem();

  async function salvarPassageiro() {
    if (!clienteId || !onibusId) return;

    const poltronaFormatada = numeroPoltrona.trim();

    if (usaPoltrona && !poltronaFormatada) {
      window.alert("Informe o número da poltrona.");
      return;
    }

    await passageiroMutation.mutationCreatePassageiroViagem.mutateAsync({
      viagemId: idViagem,
      clienteId: Number(clienteId),
      onibusId: Number(onibusId),
      usaPoltrona,
      numeroPoltrona: usaPoltrona ? Number(poltronaFormatada) : null,
    });

    navigate(`/viagens/${idViagem}/passageiros`);
  }

  return (
    <AdminPage maxWidth={900}>
      <PageHeader
        title="Adicionar passageiro"
        description="Escolha um cliente cadastrado, o ônibus da viagem e a poltrona quando houver."
        icon={<PersonAddIcon />}
        action={
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(`/viagens/${idViagem}/passageiros`)}
            sx={{ borderRadius: 2, minHeight: 48 }}
          >
            Voltar
          </Button>
        }
      />

      <SectionCard title="Viagem selecionada">
        {loadingViagem && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <CircularProgress size={24} />
            <Typography sx={{ fontWeight: 700 }}>Carregando viagem...</Typography>
          </Box>
        )}

        {errorViagem && (
          <Typography color="error" sx={{ fontWeight: 700 }}>
            Erro ao carregar viagem.
          </Typography>
        )}

        {viagem && (
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 22 }}>{viagem.nome}</Typography>
            <Typography sx={{ color: "text.secondary" }}>
              {viagem.destino || "Destino não informado"}
            </Typography>
          </Box>
        )}
      </SectionCard>

      <SectionCard
        title="Dados do passageiro"
        description="Campos obrigatórios: cliente, ônibus e poltrona quando marcada."
      >
        <Stack spacing={2.5}>
          <FormControl fullWidth>
            <InputLabel>Cliente</InputLabel>
            <Select
              label="Cliente"
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
              disabled={loadingClientes}
            >
              {clientes?.map((cliente: any) => (
                <MenuItem key={cliente.id} value={String(cliente.id)}>
                  {cliente.nome}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {errorClientes && (
            <Typography color="error" sx={{ fontWeight: 700 }}>
              Erro ao carregar clientes.
            </Typography>
          )}

          <FormControl fullWidth>
            <InputLabel>Ônibus</InputLabel>
            <Select
              label="Ônibus"
              value={onibusId}
              onChange={(e) => setOnibusId(e.target.value)}
              disabled={loadingOnibusViagem}
            >
              {onibusViagem?.map((item: any) => (
                <MenuItem key={item.onibusId} value={String(item.onibusId)}>
                  {item.onibus?.modelo || `Ônibus #${item.onibusId}`}
                  {item.onibus?.capacidade ? ` - ${item.onibus.capacidade} lugares` : ""}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {errorOnibusViagem && (
            <Typography color="error" sx={{ fontWeight: 700 }}>
              Erro ao carregar ônibus da viagem.
            </Typography>
          )}

          {!loadingOnibusViagem && !errorOnibusViagem && onibusViagem?.length === 0 && (
            <Typography color="text.secondary">
              Nenhum ônibus foi vinculado a esta viagem ainda.
            </Typography>
          )}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
              alignItems: "center",
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={usaPoltrona}
                  onChange={(e) => {
                    setUsaPoltrona(e.target.checked);

                    if (!e.target.checked) {
                      setNumeroPoltrona("");
                    }
                  }}
                />
              }
              label="Passageiro usa poltrona"
            />

            <TextField
              label="Número da poltrona"
              type="number"
              value={numeroPoltrona}
              onChange={(e) => setNumeroPoltrona(e.target.value)}
              fullWidth
              disabled={!usaPoltrona}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              flexDirection: { xs: "column-reverse", sm: "row" },
            }}
          >
            <Button
              variant="outlined"
              onClick={() => navigate(`/viagens/${idViagem}/passageiros`)}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              Cancelar
            </Button>

            <Button
              variant="contained"
              startIcon={
                passageiroMutation.mutationCreatePassageiroViagem.isPending ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  <SaveIcon />
                )
              }
              onClick={salvarPassageiro}
              disabled={
                passageiroMutation.mutationCreatePassageiroViagem.isPending ||
                !clienteId ||
                !onibusId ||
                (usaPoltrona && !numeroPoltrona)
              }
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              Salvar passageiro
            </Button>
          </Box>
        </Stack>
      </SectionCard>
    </AdminPage>
  );
}
