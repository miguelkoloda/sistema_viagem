import { useState, type FormEvent } from "react";
import { Alert, Box, Button, Paper, TextField, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { AuthService } from "../../features/auth/AuthService";
import { setAccessToken } from "../../features/auth/authStorage";
import "./login.css";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar(event: FormEvent) {
    event.preventDefault();
    setErro(""); setCarregando(true);
    try {
      const response = await AuthService.login({ email, senha });
      setAccessToken(response.accessToken);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setErro((error as any)?.response?.data?.message || "E-mail ou senha inválidos.");
    } finally { setCarregando(false); }
  }

  return <Box className="auth-page">
    <Paper component="main" className="auth-card" elevation={0}>
      <Typography component="h1">Entrar</Typography>
      <Box component="form" onSubmit={entrar} className="auth-form">
        <TextField label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required fullWidth />
        <TextField label="Senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="current-password" required fullWidth />
        {erro && <Alert severity="error">{erro}</Alert>}
        <Button type="submit" variant="contained" disabled={carregando} fullWidth>{carregando ? "Entrando..." : "Entrar"}</Button>
      </Box>
      <Typography className="auth-switch">Não tem uma conta? <Link to="/cadastro">Criar conta</Link></Typography>
    </Paper>
  </Box>;
}
