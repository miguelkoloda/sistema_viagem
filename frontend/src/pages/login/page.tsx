import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import LoginIcon from "@mui/icons-material/Login";

import { AuthService } from "../../features/auth/AuthService";
import { setAccessToken } from "../../features/auth/authStorage";

export function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregamento, setCarregamento] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    setCarregamento(true);
    setErro("");

    try {
      const response = await AuthService.login({ email, senha });
      setAccessToken(response.accessToken);
      navigate("/dashboard", { replace: true });
    } catch {
      setErro("E-mail ou senha inválidos.");
    } finally {
      setCarregamento(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f4f7fb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 430,
          p: { xs: 3, sm: 4 },
          borderRadius: 2,
          border: "1px solid #d8e2ec",
          bgcolor: "#ffffff",
        }}
      >
        <Stack spacing={3}>
          <Box sx={{ textAlign: "center" }}>
            <Box
              sx={{
                width: 58,
                height: 58,
                mx: "auto",
                mb: 2,
                borderRadius: 2,
                bgcolor: "#e6f2f7",
                color: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <DirectionsBusIcon fontSize="large" />
            </Box>

            <Typography component="h1" variant="h4" sx={{ fontWeight: 800 }}>
              Lista de Passageiros
            </Typography>
            <Typography sx={{ color: "text.secondary", mt: 1 }}>
              Entre para gerenciar viagens, clientes, hotéis e ônibus.
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="E-mail"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Senha"
                type="password"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                fullWidth
                required
                slotProps={{ htmlInput: { minLength: 8 } }}
              />

              {erro && <Alert severity="error">{erro}</Alert>}

              <Button
                type="submit"
                variant="contained"
                startIcon={<LoginIcon />}
                disabled={carregamento}
                sx={{ borderRadius: 2, minHeight: 50, fontSize: 16 }}
              >
                {carregamento ? "Entrando..." : "Entrar"}
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}
