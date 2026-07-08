import { useState } from "react";
import {
    Box,
    Button,
    CircularProgress,
    Divider,
    FormControl,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Stack,
    Typography,
} from "@mui/material";

import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import HotelIcon from "@mui/icons-material/Hotel";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import AddIcon from "@mui/icons-material/Add";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { useNavigate, useParams } from "react-router-dom";

import { useGetByIdViagem, useGetHoteisViagem, useGetOnibusViagem, useViagem } from "../../../features/hooks/useViagem";
import { useGetHoteis } from "../../../features/hooks/useHotel";
import { useGetOnibus } from "../../../features/hooks/useOnibus";

export function ViagemDetalhesPage() {
    const navigate = useNavigate();
    const { viagemId } = useParams();
    const viagemMutation = useViagem();
    console.log(viagemId)
    const idViagem = Number(viagemId);
    const [hotelSelecionadoId, setHotelSelecionadoId] = useState("");
    const [onibusSelecionadoId, setOnibusSelecionadoId] = useState("");

    const {
        data: viagem,
        isLoading: loadingViagem,
        isError: errorViagem,
    } = useGetByIdViagem(idViagem);

    const {
        data: viagemHotel,
        isLoading: loadingViagemHotel,
        isError: errorViagemHotel,
    } = useGetHoteisViagem(idViagem);

    const {
        data: viagemOnibus,
        isLoading: loadingViagemOnibus,
        isError: errorViagemOnibus,
    } = useGetOnibusViagem(idViagem);

    console.log(viagemOnibus)

    const {
        data: hoteis,
        isLoading: loadingHoteis,
    } = useGetHoteis({});

    const {
        data: onibus,
        isLoading: loadingOnibus,
    } = useGetOnibus({});

    function formatarData(data?: string) {
        if (!data) return "-";
        return new Date(data).toLocaleDateString("pt-BR");
    }

    function adicionarHotel() {
        if (!hotelSelecionadoId) return;

        viagemMutation.mutationCreateHotelViagem.mutateAsync({
            viagemId: idViagem,
            hotelId: Number(hotelSelecionadoId),
        });

        console.log("Adicionar hotel na viagem:", {
            viagemId: idViagem,
            hotelId: Number(hotelSelecionadoId),
        });
    }

    function adicionarOnibus() {

        if (!onibusSelecionadoId) return;

        console.log("Onibus", onibusSelecionadoId)


        viagemMutation.mutationCreateOnibusViagem.mutateAsync({
            viagemId: idViagem,
            onibusId: Number(onibusSelecionadoId),
        });

        console.log("Adicionar ônibus na viagem:", {
            idViagem,
            onibusId: Number(onibusSelecionadoId),
        });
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
                    maxWidth: 1000,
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
                            <TravelExploreIcon sx={{ fontSize: 36 }} />
                        </Box>

                        <Box>
                            <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                                Detalhes da viagem
                            </Typography>

                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                Gerencie os hotéis e ônibus vinculados a esta viagem.
                            </Typography>
                        </Box>
                    </Box>

                    <Button
                        variant="outlined"
                        startIcon={<ArrowBackIcon />}
                        sx={{ borderRadius: 3, fontWeight: 700 }}
                        onClick={() => navigate("/viagens")}
                    >
                        Voltar
                    </Button>
                </Box>
            </Paper>

            <Paper
                elevation={8}
                sx={{
                    width: "100%",
                    maxWidth: 1000,
                    mt: 4,
                    p: 4,
                    borderRadius: 4,
                    backgroundColor: "rgba(255, 255, 255, 0.92)",
                }}
            >
                {loadingViagem && (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                        <CircularProgress />
                    </Box>
                )}

                {errorViagem && (
                    <Typography color="error" sx={{ fontWeight: 600 }}>
                        Erro ao carregar detalhes da viagem.
                    </Typography>
                )}

                {viagem && (
                    <>
                        <Typography variant="h5" sx={{ fontWeight: 700 }}>
                            {viagem.nome}
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            Viagem #{viagem.id}
                        </Typography>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3, 1fr)",
                                gap: 2,
                                mt: 3,
                                "@media (max-width: 700px)": {
                                    gridTemplateColumns: "1fr",
                                },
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
                                    {formatarData(viagem.dataSaida)}
                                </Typography>
                            </Box>

                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Data de retorno
                                </Typography>
                                <Typography sx={{ fontWeight: 600 }}>
                                    {formatarData(viagem.dataRetorno)}
                                </Typography>
                            </Box>
                        </Box>
                    </>
                )}
            </Paper>

            <Box
                sx={{
                    width: "100%",
                    maxWidth: 1000,
                    mt: 4,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 4,
                    "@media (max-width: 900px)": {
                        gridTemplateColumns: "1fr",
                    },
                }}
            >
                <Paper
                    elevation={8}
                    sx={{
                        p: 4,
                        borderRadius: 4,
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
                        <HotelIcon color="primary" />
                        <Typography component="h2" variant="h6" sx={{ fontWeight: 700 }}>
                            Hotéis da viagem
                        </Typography>
                    </Box>

                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Escolha um hotel já cadastrado para vincular a esta viagem.
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                        <FormControl fullWidth>
                            <InputLabel>Hotel</InputLabel>
                            <Select
                                label="Hotel"
                                value={hotelSelecionadoId}
                                onChange={(e) => setHotelSelecionadoId(e.target.value)}
                                disabled={loadingHoteis}
                            >
                                {hoteis?.map((hotel: any) => (
                                    <MenuItem key={hotel.id} value={String(hotel.id)}>
                                        {hotel.nome}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            sx={{ borderRadius: 3, fontWeight: 700, minWidth: 130 }}
                            onClick={adicionarHotel}
                            disabled={!hotelSelecionadoId}
                        >
                            Adicionar
                        </Button>
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                        Hotéis vinculados
                    </Typography>

                    <Stack spacing={2}>
                        {loadingViagemHotel && (
                            <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
                                <CircularProgress size={24} />
                            </Box>
                        )}

                        {errorViagemHotel && (
                            <Typography color="error" sx={{ fontWeight: 600 }}>
                                Erro ao carregar hotéis da viagem.
                            </Typography>
                        )}

                        {!loadingViagemHotel && !errorViagemHotel && viagemHotel?.length ? (
                            viagemHotel.map((item: any) => (
                                <Paper
                                    key={item.hotelId}
                                    elevation={0}
                                    sx={{
                                        p: 2,
                                        borderRadius: 3,
                                        border: "1px solid",
                                        borderColor: "divider",
                                    }}
                                >
                                    <Typography sx={{ fontWeight: 700 }}>
                                        {item.hotel?.nome || `Hotel #${item.hotelId}`}
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary">
                                        ID do hotel: {item.hotelId}
                                    </Typography>
                                </Paper>
                            ))
                        ) : (
                            !loadingViagemHotel &&
                            !errorViagemHotel && (
                                <Typography color="text.secondary">
                                    Nenhum hotel vinculado ainda.
                                </Typography>
                            )
                        )}
                    </Stack>
                </Paper>

                <Paper
                    elevation={8}
                    sx={{
                        p: 4,
                        borderRadius: 4,
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
                        <DirectionsBusIcon color="primary" />
                        <Typography component="h2" variant="h6" sx={{ fontWeight: 700 }}>
                            Ônibus da viagem
                        </Typography>
                    </Box>

                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Escolha um ônibus já cadastrado para vincular a esta viagem.
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                        <FormControl fullWidth>
                            <InputLabel>Ônibus</InputLabel>
                            <Select
                                label="Ônibus"
                                value={onibusSelecionadoId}
                                onChange={(e) => setOnibusSelecionadoId(e.target.value)}
                                disabled={loadingOnibus}
                            >
                                {onibus?.map((item: any) => (
                                    <MenuItem key={item?.id} value={String(item?.id)}>
                                        {item?.modelo || `Ônibus #${item?.id}`} - {item?.capacidade} lugares
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            sx={{ borderRadius: 3, fontWeight: 700, minWidth: 130 }}
                            onClick={adicionarOnibus}
                            disabled={!onibusSelecionadoId}
                        >
                            Adicionar
                        </Button>
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                        Ônibus vinculados
                    </Typography>

                    <Stack spacing={2}>
                        {loadingViagemOnibus && (
                            <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
                                <CircularProgress size={24} />
                            </Box>
                        )}

                        {errorViagemOnibus && (
                            <Typography color="error" sx={{ fontWeight: 600 }}>
                                Erro ao carregar ônibus da viagem.
                            </Typography>
                        )}

                        {!loadingViagemOnibus && !errorViagemOnibus && viagemOnibus?.length ? (
                            viagemOnibus.map((item: any) => (
                                <Paper
                                    key={item.onibusId}
                                    elevation={0}
                                    sx={{
                                        p: 2,
                                        borderRadius: 3,
                                        border: "1px solid",
                                        borderColor: "divider",
                                    }}
                                >
                                    <Typography sx={{ fontWeight: 700 }}>
                                        {item.onibus?.modelo || `Ônibus #${item.onibusId}`}
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary">
                                        Capacidade: {item.onibus?.capacidade || "-"} lugares
                                    </Typography>
                                </Paper>
                            ))
                        ) : (
                            !loadingViagemOnibus &&
                            !errorViagemOnibus && (
                                <Typography color="text.secondary">
                                    Nenhum ônibus vinculado ainda.
                                </Typography>
                            )
                        )}
                    </Stack>
                </Paper>
            </Box>
        </Box>
    );
}