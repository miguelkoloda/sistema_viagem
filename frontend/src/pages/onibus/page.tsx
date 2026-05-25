import {
    Box,
    Paper,
    Typography,
    Button,
    TextField,
    Stack,
    IconButton,
} from "@mui/material";

import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { ConfirmDialog } from "../../shared/components/ConfirmDialog";
import { useOnibus, useGetOnibus } from "../../features/hooks/useOnibus";

type OnibusForm = {
    nome: string;
    modelo: string;
    capacidade: number;
};

type Onibus = {
    id: number;
    nome?: string | null;
    modelo?: string | null;
    capacidade: number;
};

export function OnibusPage() {
    const navigate = useNavigate();

    const { mutationCreateOnibus, mutationRemoveOnibus } = useOnibus();

    const [dados, setDados] = useState<OnibusForm>({
        nome: "",
        modelo: "",
        capacidade: 0,
    });

    const [onibusSelecionado, setOnibusSelecionado] = useState<Onibus | null>(
        null
    );

    const filters = useMemo(() => ({}), []);

    const { data: onibus } = useGetOnibus(filters);

    function abrirConfirmacao(onibus: Onibus) {
        setOnibusSelecionado(onibus);
    }

    function fecharConfirmacao() {
        setOnibusSelecionado(null);
    }

    async function confirmarDelete() {
        if (!onibusSelecionado) return;

        await mutationRemoveOnibus.mutateAsync(onibusSelecionado.id);

        fecharConfirmacao();
    }

    function limparFormulario() {
        setDados({
            nome: "",
            modelo: "",
            capacidade: 0,
        });
    }

    async function onSubmit() {
        if (dados.capacidade <= 0) {
            return window.alert("A capacidade precisa ser maior que zero!");
        }

        await mutationCreateOnibus.mutateAsync({
            nome: dados.nome || undefined,
            modelo: dados.modelo || undefined,
            capacidade: dados.capacidade,
        });

        limparFormulario();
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
                            <DirectionsBusIcon sx={{ fontSize: 36 }} />
                        </Box>

                        <Box>
                            <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                                Ônibus
                            </Typography>

                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                Cadastre e gerencie os ônibus disponíveis para as viagens.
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
                        Novo ônibus
                    </Typography>

                    <Stack spacing={2}>
                        <TextField
                            label="Nome do ônibus"
                            fullWidth
                            value={dados.nome}
                            placeholder="Ex: Ônibus 1, Ônibus azul, Micro-ônibus"
                            onChange={(e) =>
                                setDados((prev) => ({
                                    ...prev,
                                    nome: e.target.value,
                                }))
                            }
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
                                label="Modelo"
                                fullWidth
                                value={dados.modelo}
                                placeholder="Ex: Mercedes, Marcopolo, Volare"
                                onChange={(e) =>
                                    setDados((prev) => ({
                                        ...prev,
                                        modelo: e.target.value,
                                    }))
                                }
                            />

                            <TextField
                                label="Capacidade"
                                type="number"
                                fullWidth
                                required
                                value={dados.capacidade || ""}
                                onChange={(e) =>
                                    setDados((prev) => ({
                                        ...prev,
                                        capacidade: Number(e.target.value),
                                    }))
                                }
                            />
                        </Box>

                        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                disabled={mutationCreateOnibus.isPending}
                                sx={{
                                    borderRadius: 3,
                                    px: 3,
                                    py: 1,
                                    fontWeight: 700,
                                }}
                                onClick={onSubmit}
                            >
                                {mutationCreateOnibus.isPending
                                    ? "Cadastrando..."
                                    : "Cadastrar ônibus"}
                            </Button>
                        </Box>
                    </Stack>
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
                        Ônibus cadastrados
                    </Typography>

                    {!onibus?.length && (
                        <Typography color="text.secondary">
                            Nenhum ônibus cadastrado.
                        </Typography>
                    )}

                    <Stack spacing={2}>
                        {onibus?.map((item) => (
                            <Paper
                                key={item.id}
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
                                            {item.nome || "Ônibus sem nome"}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary">
                                            Ônibus #{item.id}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <IconButton
                                            color="primary"
                                            onClick={() => navigate(`${item.id}`)}
                                        >
                                            <EditIcon />
                                        </IconButton>

                                        <IconButton
                                            color="error"
                                            onClick={() => abrirConfirmacao(item)}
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
                                            Modelo
                                        </Typography>

                                        <Typography sx={{ fontWeight: 600 }}>
                                            {item.modelo || "-"}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Capacidade
                                        </Typography>

                                        <Typography sx={{ fontWeight: 600 }}>
                                            {item.capacidade} passageiros
                                        </Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        ))}
                    </Stack>
                </Paper>
            </Box>

            <ConfirmDialog
                open={!!onibusSelecionado}
                title="Excluir ônibus"
                description={
                    onibusSelecionado
                        ? `Tem certeza que deseja excluir "${onibusSelecionado.nome || `Ônibus #${onibusSelecionado.id}`}"? Essa ação não pode ser desfeita.`
                        : ""
                }
                confirmText="Excluir"
                cancelText="Cancelar"
                loading={mutationRemoveOnibus.isPending}
                onClose={fecharConfirmacao}
                onConfirm={confirmarDelete}
            />
        </>
    );
}