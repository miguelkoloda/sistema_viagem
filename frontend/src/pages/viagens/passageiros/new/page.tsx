import { useState } from "react";
import {
    Box,
    Button,
    Checkbox,
    CircularProgress,
    FormControl,
    FormControlLabel,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    TextField,
    Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SaveIcon from "@mui/icons-material/Save";

import { useNavigate, useParams } from "react-router-dom";
import { useGetByIdViagem, useGetOnibusViagem, useViagem } from "../../../../features/hooks/useViagem";
import { useGetCliente } from "../../../../features/hooks/useCliente";



export function CreatePassageiroViagemPage() {
    const navigate = useNavigate();
    const { viagemId } = useParams();

    const idViagem = Number(viagemId);

    const [clienteId, setClienteId] = useState("");
    const [onibusId, setOnibusId] = useState("");
    const [numeroPoltrona, setNumeroPoltrona] = useState("");
    const [usaPoltrona, setUsaPoltrona] = useState(true);

    const {
        data: viagem,
        isLoading: loadingViagem,
        isError: errorViagem,
    } = useGetByIdViagem(idViagem);

    const {
        data: clientes,
        isLoading: loadingClientes,
        isError: errorClientes,
    } = useGetCliente({});

    const {
        data: onibusViagem,
        isLoading: loadingOnibusViagem,
        isError: errorOnibusViagem,
    } = useGetOnibusViagem(idViagem);

    const passageiroMutation = useViagem();

    async function salvarPassageiro() {
        if (!clienteId) return;
        if (!onibusId) return;

        const poltronaFormatada = numeroPoltrona.trim();

        if (usaPoltrona && !poltronaFormatada) {
            console.log("Informe a poltrona.");
            return;
        }

        try {
            await passageiroMutation.mutationCreatePassageiroViagem.mutateAsync({
                viagemId: idViagem,
                clienteId: Number(clienteId),
                onibusId: Number(onibusId),
                usaPoltrona,
                numeroPoltrona: usaPoltrona ? Number(poltronaFormatada) : null,
            });

            navigate(`/viagens/${idViagem}/passageiros`);
        } catch (error) {
            console.error("Erro ao adicionar passageiro na viagem:", error);
        }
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
                pt: 5,
                px: 3,
                pb: 5,
            }}
        >
            <Paper
                elevation={8}
                sx={{
                    width: "100%",
                    maxWidth: 800,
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
                        "@media (max-width: 700px)": {
                            flexDirection: "column",
                            alignItems: "stretch",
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
                            <PersonAddIcon sx={{ fontSize: 36 }} />
                        </Box>

                        <Box>
                            <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                                Adicionar passageiro
                            </Typography>

                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                Vincule um cliente já cadastrado a esta viagem.
                            </Typography>
                        </Box>
                    </Box>

                    <Button
                        variant="outlined"
                        startIcon={<ArrowBackIcon />}
                        sx={{ borderRadius: 3, fontWeight: 700 }}
                        onClick={() => navigate(`/viagens/${idViagem}/passageiros`)}
                    >
                        Voltar
                    </Button>
                </Box>
            </Paper> 

            <Paper
                elevation={8}
                sx={{
                    width: "100%",
                    maxWidth: 800,
                    mt: 4,
                    p: 4,
                    borderRadius: 4,
                    backgroundColor: "rgba(255, 255, 255, 0.92)",
                }}
            >
                {loadingViagem && (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
                        <CircularProgress />
                    </Box>
                )}

                {errorViagem && (
                    <Typography color="error" sx={{ fontWeight: 600 }}>
                        Erro ao carregar viagem.
                    </Typography>
                )}

                {viagem && (
                    <Box
                        sx={{
                            mb: 4,
                            p: 2,
                            borderRadius: 3,
                            border: "1px solid",
                            borderColor: "divider",
                            backgroundColor: "rgba(255,255,255,0.7)",
                        }}
                    >
                        <Typography variant="caption" color="text.secondary">
                            Viagem
                        </Typography>

                        <Typography sx={{ fontWeight: 700 }}>
                            {viagem.nome}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            {viagem.destino || "Destino não informado"}
                        </Typography>
                    </Box>
                )}

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr",
                        gap: 3,
                    }}
                >
                    <FormControl fullWidth>
                        <InputLabel>Cliente</InputLabel>
                        <Select
                            label="Cliente"
                            value={clienteId}
                            onChange={(e) => setClienteId(e.target.value)}
                            disabled={loadingClientes}
                        >
                            {clientes?.map((cliente: any) => (
                                <MenuItem key={cliente.id} value={String(cliente.id)}>
                                    {cliente.nome}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {errorClientes && (
                        <Typography color="error" sx={{ fontWeight: 600 }}>
                            Erro ao carregar clientes.
                        </Typography>
                    )}

                    <FormControl fullWidth>
                        <InputLabel>Ônibus</InputLabel>
                        <Select
                            label="Ônibus"
                            value={onibusId}
                            onChange={(e) => setOnibusId(e.target.value)}
                            disabled={loadingOnibusViagem}
                        >
                            {onibusViagem?.map((item: any) => (
                                <MenuItem key={item.onibusId} value={String(item.onibusId)}>
                                    {item.onibus?.modelo || `Ônibus #${item.onibusId}`}
                                    {item.onibus?.capacidade
                                        ? ` - ${item.onibus.capacidade} lugares`
                                        : ""}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {errorOnibusViagem && (
                        <Typography color="error" sx={{ fontWeight: 600 }}>
                            Erro ao carregar ônibus da viagem.
                        </Typography>
                    )}

                    {!loadingOnibusViagem &&
                        !errorOnibusViagem &&
                        onibusViagem?.length === 0 && (
                            <Typography color="text.secondary">
                                Nenhum ônibus foi vinculado a esta viagem ainda.
                            </Typography>
                        )}

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={usaPoltrona}
                                onChange={(e) => {
                                    setUsaPoltrona(e.target.checked);

                                    if (!e.target.checked) {
                                        setNumeroPoltrona("");
                                    }
                                }}
                            />
                        }
                        label="Passageiro usa poltrona"
                    />

                    {usaPoltrona && (
                        <TextField
                            label="Número da poltrona"
                            type="number"
                            value={numeroPoltrona}
                            onChange={(e) => setNumeroPoltrona(e.target.value)}
                            fullWidth
                        />
                    )}

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: 2,
                            mt: 2,
                        }}
                    >
                        <Button
                            variant="outlined"
                            sx={{ borderRadius: 3, fontWeight: 700 }}
                            onClick={() => navigate(`/viagens/${idViagem}/passageiros`)}
                        >
                            Cancelar
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={
                                passageiroMutation.mutationCreatePassageiroViagem.isPending ? (
                                    <CircularProgress size={18} color="inherit" />
                                ) : (
                                    <SaveIcon />
                                )
                            }
                            sx={{ borderRadius: 3, fontWeight: 700 }}
                            onClick={salvarPassageiro}
                            disabled={
                                passageiroMutation.mutationCreatePassageiroViagem.isPending ||
                                !clienteId ||
                                !onibusId ||
                                (usaPoltrona && !numeroPoltrona)
                            }
                        >
                            Salvar passageiro
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
}

