import { useState } from "react";
import {
    Box,
    Button,
    CircularProgress,
    IconButton,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import HotelIcon from "@mui/icons-material/Hotel";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useNavigate } from "react-router-dom";
import type { Hotel } from "../../features/types/hotel";
import { useDeleteHotel, useGetHoteis } from "../../features/hooks/useHotel";
import { ConfirmDialog } from "../../shared/components/ConfirmDialog";

export function HoteisPage() {
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [cidade, setCidade] = useState("");
    const [hotelSelecionado, setHotelSelecionado] = useState<Hotel | null>(null);

    const {
        data: hoteis,
        isLoading,
        isError,
    } = useGetHoteis({
        nome: nome || undefined,
        cidade: cidade || undefined,
    });

    const deleteHotel = useDeleteHotel();

    function abrirConfirmacao(hotel: Hotel) {
        setHotelSelecionado(hotel);
    }

    function fecharConfirmacao() {
        setHotelSelecionado(null);
    }

    async function confirmarDelete() {
        if (!hotelSelecionado) return;

        await deleteHotel.mutateAsync(hotelSelecionado.id);

        fecharConfirmacao();
    }

    return (
        <>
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
                                Hotéis
                            </Typography>

                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                Cadastre e gerencie os hotéis usados nas viagens.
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
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 2,
                            mb: 3,

                            "@media (max-width: 700px)": {
                                flexDirection: "column",
                                alignItems: "stretch",
                            },
                        }}
                    >
                        <Box>
                            <Typography component="h2" variant="h6" sx={{ fontWeight: 700 }}>
                                Filtros
                            </Typography>

                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                Busque hotéis por nome ou cidade.
                            </Typography>
                        </Box>

                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            sx={{
                                borderRadius: 3,
                                px: 3,
                                py: 1,
                                fontWeight: 700,
                            }}
                            onClick={() => navigate("/hotel/new")}
                        >
                            Novo hotel
                        </Button>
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
                            label="Buscar por nome"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            fullWidth
                        />

                        <TextField
                            label="Buscar por cidade"
                            value={cidade}
                            onChange={(e) => setCidade(e.target.value)}
                            fullWidth
                        />
                    </Box>
                </Paper>

                <Paper
                    elevation={8}
                    sx={{
                        width: "100%",
                        maxWidth: 1100,
                        mt: 4,
                        p: 4,
                        borderRadius: 4,
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                    }}
                >
                    <Typography component="h2" variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                        Hotéis cadastrados
                    </Typography>

                    {isLoading && (
                        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                            <CircularProgress />
                        </Box>
                    )}

                    {isError && (
                        <Typography color="error" sx={{ fontWeight: 600 }}>
                            Erro ao carregar hotéis.
                        </Typography>
                    )}

                    {!isLoading && hoteis?.length === 0 && (
                        <Typography color="text.secondary">
                            Nenhum hotel encontrado.
                        </Typography>
                    )}

                    <Stack spacing={2}>
                        {hoteis?.map((hotel) => (
                            <Paper
                                key={hotel.id}
                                elevation={0}
                                sx={{
                                    p: 2.5,
                                    borderRadius: 3,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: "rgba(255,255,255,0.85)",
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "flex-start",
                                        gap: 2,

                                        "@media (max-width: 700px)": {
                                            flexDirection: "column",
                                        },
                                    }}
                                >
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                            {hotel.nome}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary">
                                            Hotel #{hotel.id}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <IconButton
                                            color="primary"
                                            onClick={() => navigate(`/hoteis/editar/${hotel.id}`)}
                                        >
                                            <EditIcon />
                                        </IconButton>

                                        <IconButton
                                            color="error"
                                            onClick={() => abrirConfirmacao(hotel)}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </Box>
                                </Box>

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(2, 1fr)",
                                        gap: 2,
                                        mt: 2,

                                        "@media (max-width: 700px)": {
                                            gridTemplateColumns: "1fr",
                                        },
                                    }}
                                >
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Cidade
                                        </Typography>

                                        <Typography sx={{ fontWeight: 600 }}>
                                            {hotel.cidade || "-"}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Endereço
                                        </Typography>

                                        <Typography sx={{ fontWeight: 600 }}>
                                            {hotel.endereco || "-"}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        ))}
                    </Stack>
                </Paper>
            </Box>

            <ConfirmDialog
                open={!!hotelSelecionado}
                title="Excluir hotel"
                description={
                    hotelSelecionado
                        ? `Tem certeza que deseja excluir "${hotelSelecionado.nome}"? Essa ação não pode ser desfeita.`
                        : ""
                }
                confirmText="Excluir"
                cancelText="Cancelar"
                loading={deleteHotel.isPending}
                onClose={fecharConfirmacao}
                onConfirm={confirmarDelete}
            />
        </>
    );
}