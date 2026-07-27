import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import type { UpdateClient } from "../../../features/types/cliente";
import ClienteService from "../../../features/services/ClienteService";
import { useCliente } from "../../../features/hooks/useCliente";
import { AdminPage, PageHeader, SectionCard } from "../../../shared/components/AdminPage";

export default function EditarClientePage() {
  const params = useParams();
  const navigate = useNavigate();
  const { mutationUpdateCliente } = useCliente();
  const id = Number(params.id);

  const [form, setForm] = useState<UpdateClient>({
    nome: "",
    dataNascimento: "",
    tipoDocumento: "CPF",
    numeroDocumento: "",
    telefone: "",
    email: "",
    responsavelId: null,
  });

  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    async function carregarCliente() {
      try {
        const cliente = await ClienteService.getById(id);

        setForm({
          nome: cliente.nome ?? "",
          dataNascimento: cliente.dataNascimento ? cliente.dataNascimento.substring(0, 10) : "",
          tipoDocumento: cliente.tipoDocumento ?? "CPF",
          numeroDocumento: cliente.numeroDocumento ?? "",
          telefone: cliente.telefone ?? "",
          email: cliente.email ?? "",
          responsavelId: cliente.responsavelId ?? null,
        });
      } catch (error) {
        console.error("Erro ao buscar cliente", error);
        alert("Erro ao carregar cliente");
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      carregarCliente();
    }
  }, [id]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setSalvando(true);

      await mutationUpdateCliente.mutateAsync({
        id,
        data: {
          ...form,
          dataNascimento: form.dataNascimento || undefined,
          numeroDocumento: form.numeroDocumento || undefined,
          telefone: form.telefone || undefined,
          email: form.email || undefined,
          responsavelId: form.responsavelId ?? null,
        },
      });

      navigate("/clientes");
    } catch (error) {
      console.error("Erro ao atualizar cliente", error);
      alert("Erro ao atualizar cliente");
    } finally {
      setSalvando(false);
    }
  }

  if (loading) {
    return (
      <AdminPage maxWidth={900}>
        <SectionCard>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, py: 4 }}>
            <CircularProgress size={28} />
            <Typography sx={{ fontWeight: 700 }}>Carregando cliente...</Typography>
          </Box>
        </SectionCard>
      </AdminPage>
    );
  }

  return (
    <AdminPage maxWidth={900}>
      <PageHeader
        title="Editar cliente"
        description={`Atualize as informações cadastrais do cliente #${id}.`}
        icon={<PersonIcon />}
        action={
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/clientes")}
            sx={{ borderRadius: 2, minHeight: 48 }}
          >
            Voltar
          </Button>
        }
      />

      <SectionCard title="Dados do cliente" description="Mantenha os dados simples e fáceis de conferir.">
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Nome completo"
              name="nome"
              value={form.nome}
              onChange={handleChange}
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
                label="Data de nascimento"
                type="date"
                name="dataNascimento"
                value={form.dataNascimento?.toString() ?? ""}
                onChange={handleChange}
                fullWidth
                slotProps={{ inputLabel: { shrink: true } }}
              />

              <TextField
                label="Tipo de documento"
                name="tipoDocumento"
                value={form.tipoDocumento}
                onChange={handleChange}
                select
                fullWidth
              >
                <MenuItem value="CPF">CPF</MenuItem>
                <MenuItem value="CERTIDAO_NASCIMENTO">Certidão de nascimento</MenuItem>
                <MenuItem value="RG">RG</MenuItem>
              </TextField>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                label="Número do documento"
                name="numeroDocumento"
                value={form.numeroDocumento ?? ""}
                onChange={handleChange}
                fullWidth
              />

              <TextField
                label="Telefone"
                name="telefone"
                value={form.telefone ?? ""}
                onChange={handleChange}
                fullWidth
              />
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                label="E-mail"
                type="email"
                name="email"
                value={form.email ?? ""}
                onChange={handleChange}
                fullWidth
              />

              <TextField
                label="ID do responsável"
                type="number"
                name="responsavelId"
                value={form.responsavelId ?? ""}
                onChange={(event) => {
                  const value = event.target.value;
                  setForm((prev) => ({
                    ...prev,
                    responsavelId: value ? Number(value) : null,
                  }));
                }}
                fullWidth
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
                type="button"
                variant="outlined"
                onClick={() => navigate("/clientes")}
                sx={{ borderRadius: 2, minHeight: 48 }}
              >
                Cancelar
              </Button>

              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={salvando}
                sx={{ borderRadius: 2, minHeight: 48 }}
              >
                {salvando ? "Salvando..." : "Salvar alterações"}
              </Button>
            </Box>
          </Stack>
        </Box>
      </SectionCard>
    </AdminPage>
  );
}
