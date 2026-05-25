import { Box, Paper, Typography } from "@mui/material";
import { IconShortcut } from "../../shared/components/IconShortcut";

import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import ArticleIcon from "@mui/icons-material/Article";
import PersonIcon from "@mui/icons-material/Person";
import HotelIcon from '@mui/icons-material/Hotel';
import FlightClassIcon from '@mui/icons-material/FlightClass';

export function DashboardPage() {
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
        <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
          Gestão de Passageiros
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Controle de viagens, poltronas e passageiros.
        </Typography>
      </Paper>

      <Box
        sx={{
          width: "100%",
          maxWidth: 900,
          mt: 4,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 3,

          "@media (max-width: 700px)": {
            gridTemplateColumns: "repeat(2, 1fr)",
          },

          "@media (max-width: 400px)": {
            gridTemplateColumns: "1fr",
          },
        }}
      >
        <IconShortcut
          to="/viagens"
          label="Viagens"
          icon={<TravelExploreIcon sx={{ fontSize: 52 }} />}
        />

        <IconShortcut
          to="/passageiros"
          label="Passageiros"
          icon={<FlightClassIcon sx={{ fontSize: 52 }} />}
        />

        <IconShortcut
          to="/onibus"
          label="Onibus"
          icon={<DirectionsBusIcon sx={{ fontSize: 52 }} />}
        />

        <IconShortcut
          to="/relatorios"
          label="Relatórios"
          icon={<ArticleIcon sx={{ fontSize: 52 }} />}
        />

        <IconShortcut
          to="/clientes"
          label="Clientes"
          icon={<PersonIcon sx={{ fontSize: 52 }} />}
        />
        
        <IconShortcut
          to="/hotel"
          label="Hoteis"
          icon={<HotelIcon sx={{ fontSize: 52 }} />}
        />
      </Box>
    </Box>
  );
}