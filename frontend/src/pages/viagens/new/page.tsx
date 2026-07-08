import { type FormEvent, useState } from "react";
import {
    Box,
    Button,
    CircularProgress,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { useNavigate } from "react-router-dom";
import { useViagem } from "../../../features/hooks/useViagem";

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
            {/* Header */}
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
                        <TravelExploreIcon sx={{ fontSize: 36 }} />
                    </Box>

                    <Box>
                        <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                            Nova Viagem
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            Preencha os dados para cadastrar uma nova viagem.
                        </Typography>
                    </Box>
                </Box>
            </Paper>

            {/* Formulário */}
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
                    Dados da viagem
                </Typography>

                <form onSubmit={handleSubmit}>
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
                                gridTemplateColumns: "1fr 1fr",
                                gap: 2,
                                "@media (max-width: 700px)": {
                                    gridTemplateColumns: "1fr",
                                },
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
                            <Typography color="error" variant="body2" sx={{ fontWeight: 600 }}>
                                Erro ao cadastrar viagem. Tente novamente.
                            </Typography>
                        )}

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mt: 1,
                                gap: 2,
                                "@media (max-width: 700px)": {
                                    flexDirection: "column",
                                },
                            }}
                        >
                            <Button
                                variant="outlined"
                                startIcon={<ArrowBackIcon />}
                                sx={{ borderRadius: 3, px: 3, py: 1, fontWeight: 700 }}
                                onClick={() => navigate("/viagem")}
                                disabled={mutationCreateViagem.isPending}
                            >
                                Voltar
                            </Button>

                            <Button
                                type="submit"
                                variant="contained"
                                sx={{ borderRadius: 3, px: 3, py: 1, fontWeight: 700 }}
                                disabled={mutationCreateViagem.isPending}
                                startIcon={
                                    mutationCreateViagem.isPending ? (
                                        <CircularProgress size={18} color="inherit" />
                                    ) : undefined
                                }
                            >
                                {mutationCreateViagem.isPending ? "Cadastrando..." : "Cadastrar viagem"}
                            </Button>
                        </Box>
                    </Stack>
                </form>
            </Paper>
        </Box>
    );
}