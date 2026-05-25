import { Box, Paper, Typography, Button, TextField, Stack } from "@mui/material";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import AddIcon from "@mui/icons-material/Add";

export function ViagensPage() {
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
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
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
                    Nova viagem
                </Typography>

                <Stack spacing={2}>
                    <TextField label="Destino" fullWidth />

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
                        <TextField label="Data da viagem" type="date" slotProps={{
                            inputLabel: {
                                shrink: true,
                            },
                        }} />
                        <TextField label="Horário de saída" type="time" slotProps={{
                            inputLabel: {
                                shrink: true,
                            },
                        }} />
                    </Box>

                    <TextField label="Observação" fullWidth multiline rows={3} />

                    <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            sx={{
                                borderRadius: 3,
                                px: 3,
                                py: 1,
                                fontWeight: 700,
                            }}
                        >
                            Cadastrar viagem
                        </Button>
                    </Box>
                </Stack>
            </Paper>
        </Box>
    );
}