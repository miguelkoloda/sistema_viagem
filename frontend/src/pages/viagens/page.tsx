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
    Tooltip,
} from "@mui/material";

import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PeopleIcon from "@mui/icons-material/People";
import InfoIcon from "@mui/icons-material/Info";
import { useNavigate } from "react-router-dom";
import type { Viagem } from "../../features/types/viagem";
import { useGetViagem, useViagem } from "../../features/hooks/useViagem";
import { ConfirmDialog } from "../../shared/components/ConfirmDialog";

export function ViagensPage() {
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [destino, setDestino] = useState("");
    const [viagemSelecionada, setViagemSelecionada] = useState<Viagem | null>(null);

    const {
        data: viagens,
        isLoading,
        isError,
    } = useGetViagem({
        nome: nome || undefined,
        destino: destino || undefined,
    });

    const deleteViagem = useViagem().mutationRemoveViagem;

    function abrirConfirmacao(viagem: Viagem) {
        setViagemSelecionada(viagem);
    }

    function fecharConfirmacao() {
        setViagemSelecionada(null);
    }

    async function confirmarDelete() {
        if (!viagemSelecionada) return;
        await deleteViagem.mutateAsync(viagemSelecionada.id);
        fecharConfirmacao();
    }

    function formatarData(data: string) {
        return new Date(data).toLocaleDateString("pt-BR");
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
                                Viagens
                            </Typography>

                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                Cadastre e gerencie as viagens disponíveis.
                            </Typography>
                        </Box>
                    </Box>
                </Paper>

                {/* Filtros + botão nova viagem */}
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
                                Busque viagens por nome ou destino.
                            </Typography>
                        </Box>

                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            sx={{ borderRadius: 3, px: 3, py: 1, fontWeight: 700 }}
                            onClick={() => navigate("/viagens/new")}
                        >
                            Nova viagem
                        </Button>
                    </Box>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 2,
                            "@media (max-width: 700px)": { gridTemplateColumns: "1fr" },
                        }}
                    >
                        <TextField
                            label="Buscar por nome"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            fullWidth
                        />

                        <TextField
                            label="Buscar por destino"
                            value={destino}
                            onChange={(e) => setDestino(e.target.value)}
                            fullWidth
                        />
                    </Box>
                </Paper>

                {/* Lista de viagens */}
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
                        Viagens cadastradas
                    </Typography>

                    {isLoading && (
                        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                            <CircularProgress />
                        </Box>
                    )}

                    {isError && (
                        <Typography color="error" sx={{ fontWeight: 600 }}>
                            Erro ao carregar viagens.
                        </Typography>
                    )}

                    {!isLoading && viagens?.length === 0 && (
                        <Typography color="text.secondary">
                            Nenhuma viagem encontrada.
                        </Typography>
                    )}

                    <Stack spacing={2}>
                        {viagens?.map((viagem: any) => (
                            <Paper
                                key={viagem.id}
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
                                        "@media (max-width: 700px)": { flexDirection: "column" },
                                    }}
                                >
                                    {/* Info principal */}
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                            {viagem.nome}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary">
                                            Viagem #{viagem.id}
                                        </Typography>
                                    </Box>

                                    {/* Ações */}
                                    <Box sx={{ display: "flex", gap: 0.5 }}>
                                        <Tooltip title="Detalhes da viagem">
                                            <IconButton
                                                color="secondary"
                                                onClick={() => navigate(`/viagens/${viagem.id}/detalhes`)}
                                            >
                                                <InfoIcon />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Ver passageiros">
                                            <IconButton
                                                color="info"
                                                onClick={() => navigate(`/viagens/${viagem.id}/passageiros`)}
                                            >
                                                <PeopleIcon />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Editar viagem">
                                            <IconButton
                                                color="primary"
                                                onClick={() => navigate(`/viagem/editar/${viagem.id}`)}
                                            >
                                                <EditIcon />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Excluir viagem">
                                            <IconButton
                                                color="error"
                                                onClick={() => abrirConfirmacao(viagem)}
                                            >
                                                <DeleteIcon />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </Box>

                                {/* Detalhes */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(3, 1fr)",
                                        gap: 2,
                                        mt: 2,
                                        "@media (max-width: 700px)": { gridTemplateColumns: "1fr" },
                                    }}
                                >
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Destino
                                        </Typography>
                                        <Typography sx={{ fontWeight: 600 }}>
                                            {viagem.destino || "-"}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Data de saída
                                        </Typography>
                                        <Typography sx={{ fontWeight: 600 }}>
                                            {viagem.dataSaida ? formatarData(viagem.dataSaida) : "-"}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Data de retorno
                                        </Typography>
                                        <Typography sx={{ fontWeight: 600 }}>
                                            {viagem.dataRetorno ? formatarData(viagem.dataRetorno) : "-"}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        ))}
                    </Stack>
                </Paper>
            </Box>

            <ConfirmDialog
                open={!!viagemSelecionada}
                title="Excluir viagem"
                description={
                    viagemSelecionada
                        ? `Tem certeza que deseja excluir "${viagemSelecionada.nome}"? Essa ação não pode ser desfeita.`
                        : ""
                }
                confirmText="Excluir"
                cancelText="Cancelar"
                loading={deleteViagem.isPending}
                onClose={fecharConfirmacao}
                onConfirm={confirmarDelete}
            />
        </>
    );
}