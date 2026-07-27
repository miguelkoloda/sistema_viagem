import { type FormEvent, useState } from "react";
import { Box, Button, CircularProgress, Stack, TextField, Typography } from "@mui/material";

import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SaveIcon from "@mui/icons-material/Save";

import { useNavigate } from "react-router-dom";
import { useViagem } from "../../../features/hooks/useViagem";
import { AdminPage, PageHeader, SectionCard } from "../../../shared/components/AdminPage";

export function NovaViagemPage() {
  const navigate = useNavigate();
  const { mutationCreateViagem } = useViagem();

  const [nome, setNome] = useState("");
  const [destino, setDestino] = useState("");
  const [dataSaida, setDataSaida] = useState("");
  const [dataRetorno, setDataRetorno] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    await mutationCreateViagem.mutateAsync({
      nome,
      destino,
      dataSaida: new Date(dataSaida),
      dataRetorno: new Date(dataRetorno),
    });

    navigate("/viagens");
  }

  return (
    <AdminPage maxWidth={900}>
      <PageHeader
        title="Nova viagem"
        description="Cadastre o roteiro com nome, destino e datas para depois incluir ônibus, hotéis e passageiros."
        icon={<TravelExploreIcon />}
        action={
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/viagens")}
            sx={{ borderRadius: 2, minHeight: 48 }}
          >
            Voltar
          </Button>
        }
      />

      <SectionCard title="Dados da viagem" description="Use nomes claros, como Excursão Aparecida - Julho.">
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Nome da viagem"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              fullWidth
              required
            />

            <TextField
              label="Destino"
              value={destino}
              onChange={(e) => setDestino(e.target.value)}
              fullWidth
              required
            />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                label="Data de saída"
                type="date"
                value={dataSaida}
                onChange={(e) => setDataSaida(e.target.value)}
                required
                slotProps={{ inputLabel: { shrink: true } }}
              />

              <TextField
                label="Data de retorno"
                type="date"
                value={dataRetorno}
                onChange={(e) => setDataRetorno(e.target.value)}
                required
                slotProps={{ inputLabel: { shrink: true } }}
              />
            </Box>

            {mutationCreateViagem.isError && (
              <Typography color="error" sx={{ fontWeight: 700 }}>
                Erro ao cadastrar viagem. Tente novamente.
              </Typography>
            )}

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
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/viagens")}
                disabled={mutationCreateViagem.isPending}
                sx={{ borderRadius: 2, minHeight: 48 }}
              >
                Cancelar
              </Button>

              <Button
                type="submit"
                variant="contained"
                disabled={mutationCreateViagem.isPending}
                startIcon={
                  mutationCreateViagem.isPending ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : (
                    <SaveIcon />
                  )
                }
                sx={{ borderRadius: 2, minHeight: 48 }}
              >
                {mutationCreateViagem.isPending ? "Cadastrando..." : "Cadastrar viagem"}
              </Button>
            </Box>
          </Stack>
        </Box>
      </SectionCard>
    </AdminPage>
  );
}
