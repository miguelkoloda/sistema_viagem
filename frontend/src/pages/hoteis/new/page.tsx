import { useState } from "react";
import { Box, Button, Stack, TextField } from "@mui/material";

import HotelIcon from "@mui/icons-material/Hotel";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { useNavigate } from "react-router-dom";
import { useCreateHotel } from "../../../features/hooks/useHotel";
import { AdminPage, PageHeader, SectionCard } from "../../../shared/components/AdminPage";

type HotelForm = {
  nome: string;
  endereco: string;
  cidade: string;
  imagem?: string;
};

export function NovoHotelPage() {
  const navigate = useNavigate();
  const createHotel = useCreateHotel();

  const [dados, setDados] = useState<HotelForm>({
    nome: "",
    endereco: "",
    cidade: "",
    imagem: ""
  });

  function handleChange(campo: keyof HotelForm, valor: string) {
    setDados((prev) => ({ ...prev, [campo]: valor }));
  }

  async function onSubmit() {
    if (!dados.nome.trim()) {
      return window.alert("Nome do hotel é obrigatório!");
    }

    await createHotel.mutateAsync({
      nome: dados.nome,
      endereco: dados.endereco || undefined,
      cidade: dados.cidade || undefined,
      imagem: dados.imagem || undefined
    });

    navigate("/hotel");
  }

  return (
    <AdminPage maxWidth={900}>
      <PageHeader
        title="Novo hotel"
        description="Cadastre uma hospedagem para vincular às viagens."
        icon={<HotelIcon />}
        action={
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/hotel")}
            sx={{ borderRadius: 2, minHeight: 48 }}
          >
            Voltar
          </Button>
        }
      />

      <SectionCard title="Dados do hotel" description="Nome é obrigatório. Cidade e endereço ajudam na conferência.">
        <Stack spacing={2}>
          <TextField
            label="Nome do hotel"
            value={dados.nome}
            fullWidth
            required
            onChange={(e) => handleChange("nome", e.target.value)}
          />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 2,
            }}
          >
            <TextField
              label="Cidade"
              value={dados.cidade}
              fullWidth
              onChange={(e) => handleChange("cidade", e.target.value)}
            />

            <TextField
              label="Endereço"
              value={dados.endereco}
              fullWidth
              onChange={(e) => handleChange("endereco", e.target.value)}
            />
          </Box>
            <TextField
              label="Imagem"
              value={dados.imagem}
              fullWidth
              onChange={(e) => handleChange("imagem", e.target.value)}
            />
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
              onClick={() => navigate("/hotel")}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              Cancelar
            </Button>

            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              disabled={createHotel.isPending}
              onClick={onSubmit}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              {createHotel.isPending ? "Salvando..." : "Cadastrar hotel"}
            </Button>
          </Box>
        </Stack>
      </SectionCard>
    </AdminPage>
  );
}
