import { useState } from "react";
import { Box, Button, MenuItem, TextField } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import type { StatusViagem, Viagem } from "../../../features/types/viagem";
import { useViagem } from "../../../features/hooks/useViagem";
import { SectionCard } from "../../../shared/components/AdminPage";

function paraDataHoraLocal(value?: Date | string) {
  if (!value) return "";
  const data = new Date(value);
  const local = new Date(data.getTime() - data.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export function ViagemOperacionalForm({ viagem }: { viagem: Viagem }) {
  const { mutationUpdateViagem } = useViagem();
  const [status, setStatus] = useState<StatusViagem>(viagem.status || "PLANEJAMENTO");
  const [localEmbarque, setLocalEmbarque] = useState(viagem.localEmbarque || "");
  const [horarioEmbarque, setHorarioEmbarque] = useState(paraDataHoraLocal(viagem.horarioEmbarque));
  const [coordenadorNome, setCoordenadorNome] = useState(viagem.coordenadorNome || "");
  const [coordenadorTelefone, setCoordenadorTelefone] = useState(viagem.coordenadorTelefone || "");
  const [pontosParada, setPontosParada] = useState(viagem.pontosParada || "");
  const [observacoes, setObservacoes] = useState(viagem.observacoes || "");

  async function salvar() {
    await mutationUpdateViagem.mutateAsync({ id: viagem.id, dataRequest: { status, localEmbarque, horarioEmbarque: horarioEmbarque ? new Date(horarioEmbarque) : undefined, coordenadorNome, coordenadorTelefone, pontosParada, observacoes } });
  }

  return <SectionCard title="Informações operacionais" description="Defina como e por quem o embarque será conduzido." action={<Button variant="contained" startIcon={<SaveIcon />} onClick={salvar} disabled={mutationUpdateViagem.isPending}>{mutationUpdateViagem.isPending ? "Salvando..." : "Salvar operação"}</Button>}>
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2 }}>
      <TextField select label="Status da viagem" value={status} onChange={(event) => setStatus(event.target.value as StatusViagem)}><MenuItem value="PLANEJAMENTO">Planejamento</MenuItem><MenuItem value="CONFIRMADA">Confirmada</MenuItem><MenuItem value="EM_ANDAMENTO">Em andamento</MenuItem><MenuItem value="CONCLUIDA">Concluída</MenuItem><MenuItem value="CANCELADA">Cancelada</MenuItem></TextField>
      <TextField label="Data e horário do embarque" type="datetime-local" value={horarioEmbarque} onChange={(event) => setHorarioEmbarque(event.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
      <TextField label="Local de embarque" value={localEmbarque} onChange={(event) => setLocalEmbarque(event.target.value)} />
      <TextField label="Pontos de parada" value={pontosParada} onChange={(event) => setPontosParada(event.target.value)} placeholder="Um ponto por linha ou separados por vírgula" />
      <TextField label="Coordenador" value={coordenadorNome} onChange={(event) => setCoordenadorNome(event.target.value)} />
      <TextField label="Telefone do coordenador" value={coordenadorTelefone} onChange={(event) => setCoordenadorTelefone(event.target.value)} />
      <TextField label="Observações e instruções" value={observacoes} onChange={(event) => setObservacoes(event.target.value)} multiline minRows={3} sx={{ gridColumn: { md: "1 / -1" } }} />
    </Box>
  </SectionCard>;
}
