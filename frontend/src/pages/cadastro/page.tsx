import { useState, type FormEvent } from "react";
import { Alert, Box, Button, Paper, TextField, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { AuthService } from "../../features/auth/AuthService";
import { setAccessToken } from "../../features/auth/authStorage";
import "../login/login.css";

export function CadastroPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function cadastrar(event: FormEvent) {
    event.preventDefault();
    setErro("");
    if (senha !== confirmacao) return setErro("As senhas não coincidem.");
    setCarregando(true);
    try {
      const response = await AuthService.cadastro({ email, senha });
      setAccessToken(response.accessToken);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      const mensagem = (error as any)?.response?.data?.message;
      setErro(Array.isArray(mensagem) ? mensagem.join(" ") : mensagem || "Não foi possível criar a conta.");
    } finally { setCarregando(false); }
  }

  return <Box className="auth-page">
    <Paper component="main" className="auth-card" elevation={0}>
      <Typography component="h1">Criar conta</Typography>
      <Box component="form" onSubmit={cadastrar} className="auth-form">
        <TextField label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required fullWidth />
        <TextField label="Senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="new-password" slotProps={{ htmlInput: { minLength: 8 } }} required fullWidth />
        <TextField label="Confirmar senha" type="password" value={confirmacao} onChange={(e) => setConfirmacao(e.target.value)} autoComplete="new-password" slotProps={{ htmlInput: { minLength: 8 } }} required fullWidth />
        {erro && <Alert severity="error">{erro}</Alert>}
        <Button type="submit" variant="contained" disabled={carregando} fullWidth>{carregando ? "Criando..." : "Criar conta"}</Button>
      </Box>
      <Typography className="auth-switch">Já possui uma conta? <Link to="/login">Entrar</Link></Typography>
    </Paper>
  </Box>;
}
