import type { ReactNode } from "react";
import { Box, Button, CircularProgress, Paper, Typography } from "@mui/material";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import PersonIcon from "@mui/icons-material/Person";
import HotelIcon from "@mui/icons-material/Hotel";
import AddIcon from "@mui/icons-material/Add";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { useGetCliente } from "../../features/hooks/useCliente";
import { useGetHoteis } from "../../features/hooks/useHotel";
import { useGetOnibus } from "../../features/hooks/useOnibus";
import { useGetViagem } from "../../features/hooks/useViagem";
import "./dashboard.css";

const quickActions = [
  { title: "Cadastrar cliente", path: "/clientes", icon: <PersonIcon /> },
  { title: "Cadastrar hotel", path: "/hotel/new", icon: <HotelIcon /> },
  { title: "Cadastrar ônibus", path: "/onibus", icon: <DirectionsBusIcon /> },
];

function Metric({ title, value, icon, path }: { title: string; value: number; icon: ReactNode; path: string }) {
  const navigate = useNavigate();
  return (
    <button className="dashboard-metric" onClick={() => navigate(path)}>
      <span className="metric-icon">{icon}</span>
      <span><strong>{value}</strong><small>{title}</small></span>
      <ArrowForwardIcon className="metric-arrow" />
    </button>
  );
}

function formatDate(value?: string) {
  if (!value) return "Data não informada";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(parsed);
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { data: viagens = [], isLoading: carregandoViagens } = useGetViagem();
  const { data: clientes = [] } = useGetCliente({});
  const { data: hoteis = [] } = useGetHoteis({});
  const { data: onibus = [] } = useGetOnibus({});
  const viagensRecentes = viagens.slice(0, 5);

  return (
    <Box className="dashboard-page">
      <header className="dashboard-heading">
        <Box>
          <Typography component="h1">Visão geral</Typography>
          <Typography>Resumo dos cadastros e das viagens.</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/viagens/new")}>Nova viagem</Button>
      </header>

      <section className="metrics-grid" aria-label="Resumo dos cadastros">
        <Metric title="Viagens" value={viagens.length} icon={<TravelExploreIcon />} path="/viagens" />
        <Metric title="Clientes" value={clientes.length} icon={<PersonIcon />} path="/clientes" />
        <Metric title="Hotéis" value={hoteis.length} icon={<HotelIcon />} path="/hotel" />
        <Metric title="Ônibus" value={onibus.length} icon={<DirectionsBusIcon />} path="/onibus" />
      </section>

      <Box className="dashboard-content">
        <Paper className="dashboard-section trips-section" elevation={0}>
          <Box className="section-heading">
            <Box><Typography component="h2">Viagens recentes</Typography><Typography>Últimos roteiros cadastrados</Typography></Box>
            <Button endIcon={<ArrowForwardIcon />} onClick={() => navigate("/viagens")}>Ver todas</Button>
          </Box>

          {carregandoViagens ? <Box className="dashboard-loading"><CircularProgress size={28} /></Box> : viagensRecentes.length === 0 ? (
            <Box className="dashboard-empty"><TravelExploreIcon /><Typography component="h3">Nenhuma viagem cadastrada</Typography><Typography>Crie a primeira viagem para começar a organizar o roteiro.</Typography><Button variant="outlined" onClick={() => navigate("/viagens/new")}>Criar viagem</Button></Box>
          ) : (
            <Box className="trip-list">
              {viagensRecentes.map((viagem: any) => (
                <button key={viagem.id} className="trip-row" onClick={() => navigate(`/viagens/${viagem.id}/detalhes`)}>
                  <span className="trip-date"><strong>{formatDate(viagem.dataInicio || viagem.data)}</strong><small>{viagem.dataFim ? `até ${formatDate(viagem.dataFim)}` : ""}</small></span>
                  <span className="trip-main"><strong>{viagem.nome || `Viagem #${viagem.id}`}</strong><small>{viagem.destino || "Destino não informado"}</small></span>
                  <span className="trip-open">Abrir <ArrowForwardIcon /></span>
                </button>
              ))}
            </Box>
          )}
        </Paper>

        <aside className="dashboard-side">
          <Paper className="dashboard-section" elevation={0}>
            <Box className="section-heading compact"><Box><Typography component="h2">Atalhos</Typography><Typography>Cadastros frequentes</Typography></Box></Box>
            <Box className="shortcut-list">
              {quickActions.map((action) => <button key={action.path} onClick={() => navigate(action.path)}><span>{action.icon}</span><strong>{action.title}</strong><ArrowForwardIcon /></button>)}
            </Box>
          </Paper>

          <Paper className="dashboard-section support-card" elevation={0}>
            <Typography component="h2">Precisa emitir uma lista?</Typography>
            <Typography>Acesse os relatórios para consultar e exportar os dados das viagens.</Typography>
            <Button variant="text" endIcon={<ArrowForwardIcon />} onClick={() => navigate("/relatorios")}>Ir para relatórios</Button>
          </Paper>
        </aside>
      </Box>
    </Box>
  );
}
