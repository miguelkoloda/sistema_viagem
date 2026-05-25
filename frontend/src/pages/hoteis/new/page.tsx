import { useState } from "react";
import {
    Box,
    Button,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import HotelIcon from "@mui/icons-material/Hotel";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { useNavigate } from "react-router-dom";
import { useCreateHotel } from "../../../features/hooks/useHotel";

type HotelForm = {
    nome: string;
    endereco: string;
    cidade: string;
};

export function NovoHotelPage() {
    const navigate = useNavigate();

    const createHotel = useCreateHotel();

    const [dados, setDados] = useState<HotelForm>({
        nome: "",
        endereco: "",
        cidade: "",
    });

    function handleChange(campo: keyof HotelForm, valor: string) {
        setDados((prev) => ({
            ...prev,
            [campo]: valor,
        }));
    }

    async function onSubmit() {
        if (!dados.nome.trim()) {
            return window.alert("Nome do hotel é obrigatório!");
        }

        await createHotel.mutateAsync({
            nome: dados.nome,
            endereco: dados.endereco || undefined,
            cidade: dados.cidade || undefined,
        });

        navigate("/hotel");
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
                        <HotelIcon sx={{ fontSize: 36 }} />
                    </Box>

                    <Box>
                        <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                            Novo hotel
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            Cadastre um hotel para ser usado nas viagens.
                        </Typography>
                    </Box>
                </Box>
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
                    Dados do hotel
                </Typography>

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
                            gridTemplateColumns: "1fr 1fr",
                            gap: 2,

                            "@media (max-width: 700px)": {
                                gridTemplateColumns: "1fr",
                            },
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

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mt: 1,

                            "@media (max-width: 700px)": {
                                flexDirection: "column-reverse",
                                alignItems: "stretch",
                                gap: 2,
                            },
                        }}
                    >
                        <Button
                            variant="outlined"
                            startIcon={<ArrowBackIcon />}
                            sx={{
                                borderRadius: 3,
                                px: 3,
                                py: 1,
                                fontWeight: 700,
                            }}
                            onClick={() => navigate("/hotel")}
                        >
                            Voltar
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={<SaveIcon />}
                            disabled={createHotel.isPending}
                            sx={{
                                borderRadius: 3,
                                px: 3,
                                py: 1,
                                fontWeight: 700,
                            }}
                            onClick={onSubmit}
                        >
                            {createHotel.isPending ? "Salvando..." : "Cadastrar hotel"}
                        </Button>
                    </Box>
                </Stack>
            </Paper>
        </Box>
    );
}