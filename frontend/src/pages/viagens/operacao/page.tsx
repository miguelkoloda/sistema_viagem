import { useMemo, useState } from "react";
import { Box, Button, Chip, CircularProgress, LinearProgress, MenuItem, Stack, TextField, Typography } from "@mui/material";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate, useParams } from "react-router-dom";
import { useGetByIdViagem, useGetPassageirosViagem, useViagem } from "../../../features/hooks/useViagem";
import { AdminPage, PageHeader, SectionCard } from "../../../shared/components/AdminPage";

type StatusEmbarque = "PENDENTE" | "CONFIRMADO" | "EMBARCADO" | "AUSENTE" | "CANCELADO";
type PassageiroOperacao = {
  clienteId: number;
  onibusId: number;
  numeroPoltrona?: number | null;
  usaPoltrona: boolean;
  statusEmbarque: StatusEmbarque;
  horarioEmbarque?: string | null;
  cliente: { nome: string; telefone?: string };
  viagemonibus?: { onibus?: { nome?: string; modelo?: string } };
};

const statusOpcoes: Array<{ value: StatusEmbarque; label: string; color: "default" | "info" | "success" | "warning" | "error" }> = [
  { value: "PENDENTE", label: "Pendente", color: "default" },
  { value: "CONFIRMADO", label: "Confirmado", color: "info" },
  { value: "EMBARCADO", label: "Embarcado", color: "success" },
  { value: "AUSENTE", label: "Ausente", color: "warning" },
  { value: "CANCELADO", label: "Cancelado", color: "error" },
];

export function OperacaoViagemPage() {
  const navigate = useNavigate();
  const { viagemId } = useParams();
  const id = Number(viagemId);
  const { data: viagem } = useGetByIdViagem(id);
  const { data: passageiros = [], isLoading } = useGetPassageirosViagem(id);
  const { mutationUpdateEmbarque } = useViagem();
  const [busca, setBusca] = useState("");
  const [onibusId, setOnibusId] = useState("");

  const lista = passageiros as PassageiroOperacao[];
  const onibus = useMemo(() => Array.from(new Map(lista.map((item) => [item.onibusId, item.viagemonibus?.onibus?.nome || `Ônibus #${item.onibusId}`])).entries()), [lista]);
  const filtrados = useMemo(() => lista.filter((item) => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    return (!termo || item.cliente.nome.toLocaleLowerCase("pt-BR").includes(termo)) && (!onibusId || item.onibusId === Number(onibusId));
  }), [lista, busca, onibusId]);
  const embarcados = lista.filter((item) => item.statusEmbarque === "EMBARCADO").length;
  const totalAtivos = lista.filter((item) => item.statusEmbarque !== "CANCELADO").length;
  const percentual = totalAtivos ? Math.round((embarcados / totalAtivos) * 100) : 0;

  async function atualizar(clienteId: number, status: StatusEmbarque) {
    await mutationUpdateEmbarque.mutateAsync({ viagemId: id, clienteId, status });
  }

  return (
    <AdminPage>
      <PageHeader title={`Operação · ${viagem?.nome || "Viagem"}`} description="Faça a conferência e registre o embarque dos passageiros." icon={<HowToRegIcon />} action={<Button fullWidth variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate(`/viagens/${id}/detalhes`)}>Voltar aos detalhes</Button>} />

      <SectionCard title="Progresso do embarque" description={`${embarcados} de ${totalAtivos} passageiros embarcados`}>
        <Stack spacing={1}><Typography sx={{ fontSize: 28, fontWeight: 800 }}>{percentual}%</Typography><LinearProgress variant="determinate" value={percentual} sx={{ height: 10, borderRadius: 5 }} /></Stack>
      </SectionCard>

      <SectionCard title="Lista de embarque" description="Filtre por nome ou ônibus e altere o status com um toque.">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 240px" }, gap: 2, mb: 2 }}>
          <TextField label="Buscar passageiro" value={busca} onChange={(event) => setBusca(event.target.value)} />
          <TextField select label="Ônibus" value={onibusId} onChange={(event) => setOnibusId(event.target.value)}><MenuItem value="">Todos</MenuItem>{onibus.map(([value, label]) => <MenuItem key={value} value={String(value)}>{label}</MenuItem>)}</TextField>
        </Box>
        {isLoading ? <Box sx={{ py: 4, textAlign: "center" }}><CircularProgress /></Box> : filtrados.length === 0 ? <Typography color="text.secondary">Nenhum passageiro encontrado.</Typography> : (
          <Stack spacing={1.25}>{filtrados.map((item) => {
            const status = statusOpcoes.find((opcao) => opcao.value === item.statusEmbarque) || statusOpcoes[0];
            return <Box key={item.clienteId} sx={{ border: "1px solid #dce3ea", borderRadius: 2, p: 2, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.4fr .8fr auto" }, gap: 2, alignItems: "center" }}>
              <Box><Typography sx={{ fontWeight: 800 }}>{item.cliente.nome}</Typography><Typography sx={{ color: "text.secondary", fontSize: 13 }}>{item.cliente.telefone || "Sem telefone"}</Typography></Box>
              <Box><Typography sx={{ fontWeight: 700, fontSize: 13 }}><DirectionsBusIcon sx={{ fontSize: 16, verticalAlign: "middle", mr: .5 }} />{item.viagemonibus?.onibus?.nome || `Ônibus #${item.onibusId}`}</Typography><Typography sx={{ color: "text.secondary", fontSize: 13 }}>{item.usaPoltrona ? `Poltrona ${item.numeroPoltrona || "não definida"}` : "Sem uso de poltrona"}</Typography></Box>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ alignItems: { sm: "center" } }}><Chip label={status.label} color={status.color} variant="outlined" /><TextField select size="small" label="Alterar status" value={item.statusEmbarque} onChange={(event) => atualizar(item.clienteId, event.target.value as StatusEmbarque)} disabled={mutationUpdateEmbarque.isPending} sx={{ minWidth: 160 }}>{statusOpcoes.map((opcao) => <MenuItem key={opcao.value} value={opcao.value}>{opcao.label}</MenuItem>)}</TextField></Stack>
            </Box>;
          })}</Stack>
        )}
      </SectionCard>
    </AdminPage>
  );
}
