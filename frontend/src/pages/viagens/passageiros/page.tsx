import {
    Box,
    Button,
    Chip,
    CircularProgress,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChairIcon from "@mui/icons-material/Chair";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";

import { useNavigate, useParams } from "react-router-dom";

import { useGetByIdViagem, useGetPassageirosViagem } from "../../../features/hooks/useViagem";

export function ViagemPassageirosPage() {
    const navigate = useNavigate();
    const { viagemId } = useParams();

    const idViagem = Number(viagemId);

    const {
        data: viagem,
        isLoading: loadingViagem,
        isError: errorViagem,
    } = useGetByIdViagem(idViagem);

    const {
        data: passageiros,
        isLoading: loadingPassageiros,
        isError: errorPassageiros,
    } = useGetPassageirosViagem(idViagem);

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
                    maxWidth: 1100,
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
                            <PeopleIcon sx={{ fontSize: 36 }} />
                        </Box>

                        <Box>
                            <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                                Passageiros da viagem
                            </Typography>

                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                Visualize os passageiros vinculados à viagem.
                            </Typography>
                        </Box>
                    </Box>

                    <Button
                        variant="outlined"
                        startIcon={<ArrowBackIcon />}
                        sx={{ borderRadius: 3, fontWeight: 700 }}
                        onClick={() => navigate(`/viagens`)}
                    >
                        Voltar
                    </Button>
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
                {loadingViagem && (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
                        <CircularProgress />
                    </Box>
                )}

                {errorViagem && (
                    <Typography color="error" sx={{ fontWeight: 600 }}>
                        Erro ao carregar dados da viagem.
                    </Typography>
                )}

                {viagem && (
                    <>
                        <Typography variant="h5" sx={{ fontWeight: 700 }}>
                            {viagem.nome}
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            {viagem.destino || "Destino não informado"}
                        </Typography>
                    </>
                )}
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
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 3,
                        gap: 2,
                        "@media (max-width: 700px)": {
                            flexDirection: "column",
                            alignItems: "stretch",
                        },
                    }}
                >
                    <Box>
                        <Typography component="h2" variant="h6" sx={{ fontWeight: 700 }}>
                            Lista de passageiros
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            {passageiros?.length
                                ? `${passageiros.length} passageiro(s) vinculado(s).`
                                : "Nenhum passageiro vinculado até agora."}
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        sx={{ borderRadius: 3, fontWeight: 700 }}
                        onClick={() => navigate(`/viagens/${idViagem}/passageiros/new`)}
                    >
                        Adicionar passageiro
                    </Button>
                </Box>

                {loadingPassageiros && (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                        <CircularProgress />
                    </Box>
                )}

                {errorPassageiros && (
                    <Typography color="error" sx={{ fontWeight: 600 }}>
                        Erro ao carregar passageiros da viagem.
                    </Typography>
                )}

                {!loadingPassageiros && !errorPassageiros && passageiros?.length ? (
                    <TableContainer
                        component={Paper}
                        elevation={0}
                        sx={{
                            borderRadius: 3,
                            border: "1px solid",
                            borderColor: "divider",
                            overflowX: "auto",
                        }}
                    >
                        <Table>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "rgba(15, 23, 42, 0.06)" }}>
                                    <TableCell sx={{ fontWeight: 700 }}>Passageiro</TableCell>
                                    <TableCell sx={{ fontWeight: 700 }}>Documento</TableCell>
                                    <TableCell sx={{ fontWeight: 700 }}>Telefone</TableCell>
                                    <TableCell sx={{ fontWeight: 700 }}>Ônibus</TableCell>
                                    <TableCell sx={{ fontWeight: 700 }}>Poltrona</TableCell>
                                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {passageiros.map((item: any) => {
                                    const cliente = item.cliente;
                                    const onibus = item.onibus;

                                    return (
                                        <TableRow key={`${item.viagemId}-${item.clienteId}`}>
                                            <TableCell>
                                                <Typography sx={{ fontWeight: 700 }}>
                                                    {cliente?.nome || `Cliente #${item.clienteId}`}
                                                </Typography>

                                                <Typography variant="body2" color="text.secondary">
                                                    ID: {item.clienteId}
                                                </Typography>
                                            </TableCell>

                                            <TableCell>
                                                {cliente?.numeroDocumento || "-"}
                                            </TableCell>

                                            <TableCell>
                                                {cliente?.telefone || "-"}
                                            </TableCell>

                                            <TableCell>
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                    <DirectionsBusIcon fontSize="small" color="primary" />
                                                    <Typography>
                                                        {onibus?.modelo || `Ônibus #${item.onibusId}`}
                                                    </Typography>
                                                </Box>
                                            </TableCell>

                                            <TableCell>
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                    <ChairIcon fontSize="small" color="primary" />
                                                    <Typography>
                                                        {item.numeroPoltrona || "-"}
                                                    </Typography>
                                                </Box>
                                            </TableCell>

                                            <TableCell>
                                                {item.usaPoltrona ? (
                                                    <Chip
                                                        label="Com poltrona"
                                                        color="success"
                                                        size="small"
                                                        variant="outlined"
                                                    />
                                                ) : (
                                                    <Chip
                                                        label="Sem poltrona"
                                                        color="warning"
                                                        size="small"
                                                        variant="outlined"
                                                    />
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                ) : (
                    !loadingPassageiros &&
                    !errorPassageiros && (
                        <Typography color="text.secondary">
                            Nenhum passageiro vinculado a esta viagem.
                        </Typography>
                    )
                )}
            </Paper>
        </Box>
    );
}