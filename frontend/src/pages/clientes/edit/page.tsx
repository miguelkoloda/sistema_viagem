"use client";

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  Stack,
  CircularProgress,
  MenuItem,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import type { UpdateClient } from "../../../features/types/cliente";
import ClienteService from "../../../features/services/ClienteService";
import { useCliente } from "../../../features/hooks/useCliente";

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
          dataNascimento: cliente.dataNascimento
            ? cliente.dataNascimento.substring(0, 10)
            : "",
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

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setSalvando(true);

      const data: UpdateClient = {
        ...form,
        dataNascimento: form.dataNascimento || undefined,
        numeroDocumento: form.numeroDocumento || undefined,
        telefone: form.telefone || undefined,
        email: form.email || undefined,
        responsavelId: form.responsavelId ?? null,
      };

      await mutationUpdateCliente.mutateAsync({
        id, 
        data
      });

      alert("Cliente atualizado com sucesso");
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
      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",
          background:
            "linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e3a8a 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Paper
          elevation={8}
          sx={{
            p: 4,
            borderRadius: 4,
            backgroundColor: "rgba(255,255,255,0.92)",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <CircularProgress size={28} />

          <Typography sx={{ fontWeight: 600 }}>
            Carregando cliente...
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        background:
          "linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e3a8a 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        pt: 5,
        px: 3,
        pb: 5,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          width: "100%",
          maxWidth: 900,
          p: 4,
          borderRadius: 4,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
        }}
      >
        <Stack
          
          
          sx={{
            gap: 2,
            direction:"row",
            justifyContent:"space-between",
            alignItems:"center",
            "@media (max-width: 700px)": {
              flexDirection: "column",
              alignItems: "flex-start",
            },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: 3,
                backgroundColor: "primary.main",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <PersonIcon sx={{ fontSize: 36 }} />
            </Box>

            <Box>
              <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                Editar cliente
              </Typography>

              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Atualize as informações cadastrais do cliente #{id}.
              </Typography>
            </Box>
          </Box>

          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/clientes")}
            sx={{
              borderRadius: 3,
              px: 2.5,
              py: 1,
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            Voltar
          </Button>
        </Stack>
      </Paper>

      <Paper
        elevation={8}
        sx={{
          width: "100%",
          maxWidth: 900,
          mt: 4,
          p: 4,
          borderRadius: 4,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
        }}
      >
        <Typography component="h2" variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
          Dados do cliente
        </Typography>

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
                gridTemplateColumns: "1fr 1fr",
                gap: 2,

                "@media (max-width: 700px)": {
                  gridTemplateColumns: "1fr",
                },
              }}
            >
              <TextField
                label="Data de nascimento"
                type="date"
                name="dataNascimento"
                value={form.dataNascimento?.toString() ?? ""}
                onChange={handleChange}
                fullWidth
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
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
                <MenuItem value="CERTIDAO_NASCIMENTO">
                  Certidão de nascimento
                </MenuItem>
                <MenuItem value="RG">RG</MenuItem>
              </TextField>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 2,

                "@media (max-width: 700px)": {
                  gridTemplateColumns: "1fr",
                },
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
                gridTemplateColumns: "1fr 1fr",
                gap: 2,

                "@media (max-width: 700px)": {
                  gridTemplateColumns: "1fr",
                },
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
                mt: 2,

                "@media (max-width: 700px)": {
                  flexDirection: "column-reverse",
                },
              }}
            >
              <Button
                type="button"
                variant="outlined"
                onClick={() => navigate("/clientes")}
                sx={{
                  borderRadius: 3,
                  px: 3,
                  py: 1,
                  fontWeight: 700,
                }}
              >
                Cancelar
              </Button>

              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={salvando}
                sx={{
                  borderRadius: 3,
                  px: 3,
                  py: 1,
                  fontWeight: 700,
                }}
              >
                {salvando ? "Salvando..." : "Salvar alterações"}
              </Button>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}