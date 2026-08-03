import { useMemo, useState } from "react";
import {
  Alert, Box, Button, Checkbox, Chip, CircularProgress, FormControlLabel, MenuItem,
  Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import SaveIcon from "@mui/icons-material/Save";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate, useParams } from "react-router-dom";
import { useGetByIdViagem, useGetOnibusViagem, useGetPassageirosViagem, useViagem } from "../../../../features/hooks/useViagem";
import { useGetCliente } from "../../../../features/hooks/useCliente";
import type { Client } from "../../../../features/types/cliente";
import { AdminPage, PageHeader, SectionCard } from "../../../../shared/components/AdminPage";

type ConfigPassageiro = { onibusId: string; usaPoltrona: boolean; numeroPoltrona: string };
type OnibusViagem = { onibusId: number; onibus?: { nome?: string; modelo?: string; capacidade: number } };
type PassageiroExistente = { clienteId: number };

export function CreatePassageiroViagemPage() {
  const navigate = useNavigate();
  const { viagemId } = useParams();
  const idViagem = Number(viagemId);
  const [busca, setBusca] = useState("");
  const [selecionados, setSelecionados] = useState<Record<number, ConfigPassageiro>>({});
  const [erro, setErro] = useState("");

  const { data: viagem } = useGetByIdViagem(idViagem);
  const { data: clientes = [], isLoading: loadingClientes, isError: errorClientes } = useGetCliente({});
  const { data: onibusViagem = [], isLoading: loadingOnibus, isError: errorOnibus } = useGetOnibusViagem(idViagem);
  const { data: passageirosExistentes = [] } = useGetPassageirosViagem(idViagem);
  const { mutationCreatePassageirosEmLote } = useViagem();

  const onibus = onibusViagem as OnibusViagem[];
  const idsExistentes = useMemo(() => new Set((passageirosExistentes as PassageiroExistente[]).map((item) => item.clienteId)), [passageirosExistentes]);
  const clientesDisponiveis = useMemo(() => (clientes as Client[]).filter((cliente) => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    const corresponde = !termo || [cliente.nome, cliente.numeroDocumento, cliente.telefone].some((valor) => valor?.toLocaleLowerCase("pt-BR").includes(termo));
    return !idsExistentes.has(cliente.id) && corresponde;
  }), [clientes, idsExistentes, busca]);
  const quantidade = Object.keys(selecionados).length;

  function alternarCliente(clienteId: number, marcado: boolean) {
    setSelecionados((atual) => {
      const proximo = { ...atual };
      if (!marcado) delete proximo[clienteId];
      else proximo[clienteId] = { onibusId: onibus.length === 1 ? String(onibus[0].onibusId) : "", usaPoltrona: true, numeroPoltrona: "" };
      return proximo;
    });
  }

  function atualizar(clienteId: number, dados: Partial<ConfigPassageiro>) {
    setSelecionados((atual) => ({ ...atual, [clienteId]: { ...atual[clienteId], ...dados } }));
  }

  function selecionarVisiveis(marcado: boolean) {
    setSelecionados((atual) => {
      const proximo = { ...atual };
      for (const cliente of clientesDisponiveis) {
        if (!marcado) delete proximo[cliente.id];
        else if (!proximo[cliente.id]) proximo[cliente.id] = { onibusId: onibus.length === 1 ? String(onibus[0].onibusId) : "", usaPoltrona: true, numeroPoltrona: "" };
      }
      return proximo;
    });
  }

  async function salvar() {
    setErro("");
    const entradas = Object.entries(selecionados);
    const incompleto = entradas.find(([, config]) => !config.onibusId || (config.usaPoltrona && !config.numeroPoltrona));
    if (incompleto) {
      setErro("Informe o ônibus e a poltrona de todos os passageiros selecionados.");
      return;
    }
    const assentos = entradas.filter(([, config]) => config.usaPoltrona).map(([, config]) => `${config.onibusId}:${config.numeroPoltrona}`);
    if (new Set(assentos).size !== assentos.length) {
      setErro("A mesma poltrona foi escolhida para mais de um passageiro.");
      return;
    }
    try {
      await mutationCreatePassageirosEmLote.mutateAsync({
        viagemId: idViagem,
        passageiros: entradas.map(([clienteId, config]) => ({ clienteId: Number(clienteId), onibusId: Number(config.onibusId), usaPoltrona: config.usaPoltrona, numeroPoltrona: config.usaPoltrona ? Number(config.numeroPoltrona) : null })),
      });
      navigate(`/viagens/${idViagem}/passageiros`);
    } catch (errorRequest: unknown) {
      const mensagem = (errorRequest as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setErro(mensagem || "Não foi possível adicionar os passageiros.");
    }
  }

  const todosVisiveisSelecionados = clientesDisponiveis.length > 0 && clientesDisponiveis.every((cliente) => !!selecionados[cliente.id]);

  return <AdminPage>
    <PageHeader title="Adicionar passageiros" description="Selecione vários clientes e configure ônibus e poltrona antes de salvar." icon={<GroupAddIcon />} action={<Button fullWidth variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate(`/viagens/${idViagem}/passageiros`)}>Voltar</Button>} />
    <SectionCard title={viagem?.nome || "Viagem selecionada"} description={viagem?.destino || "Escolha os passageiros que participarão desta viagem."} action={<Chip color="primary" variant="outlined" label={`${quantidade} selecionado(s)`} />}>
      {errorClientes || errorOnibus ? <Alert severity="error">Erro ao carregar clientes ou ônibus da viagem.</Alert> : onibus.length === 0 && !loadingOnibus ? <Alert severity="warning">Vincule pelo menos um ônibus à viagem antes de adicionar passageiros.</Alert> : <>
        <TextField fullWidth label="Buscar cliente" placeholder="Nome, documento ou telefone" value={busca} onChange={(event) => setBusca(event.target.value)} slotProps={{ input: { startAdornment: <SearchIcon sx={{ mr: 1, color: "text.secondary" }} /> } }} sx={{ mb: 2 }} />
        {erro && <Alert severity="error" onClose={() => setErro("")} sx={{ mb: 2 }}>{erro}</Alert>}
        {loadingClientes || loadingOnibus ? <Box sx={{ py: 5, textAlign: "center" }}><CircularProgress /></Box> : <TableContainer sx={{ border: "1px solid #dce3ea", borderRadius: 2, maxHeight: 560 }}>
          <Table stickyHeader size="small">
            <TableHead><TableRow><TableCell padding="checkbox"><Checkbox checked={todosVisiveisSelecionados} indeterminate={!todosVisiveisSelecionados && clientesDisponiveis.some((cliente) => !!selecionados[cliente.id])} onChange={(event) => selecionarVisiveis(event.target.checked)} /></TableCell><TableCell>Cliente</TableCell><TableCell sx={{ minWidth: 210 }}>Ônibus</TableCell><TableCell sx={{ minWidth: 165 }}>Usa poltrona</TableCell><TableCell sx={{ minWidth: 145 }}>Poltrona</TableCell></TableRow></TableHead>
            <TableBody>{clientesDisponiveis.map((cliente) => {
              const config = selecionados[cliente.id];
              return <TableRow key={cliente.id} hover selected={!!config}>
                <TableCell padding="checkbox"><Checkbox checked={!!config} onChange={(event) => alternarCliente(cliente.id, event.target.checked)} /></TableCell>
                <TableCell><Typography sx={{ fontWeight: 700 }}>{cliente.nome}</Typography><Typography sx={{ color: "text.secondary", fontSize: 12 }}>{cliente.numeroDocumento || cliente.telefone || "Sem documento ou telefone"}</Typography></TableCell>
                <TableCell><TextField select fullWidth size="small" value={config?.onibusId || ""} onChange={(event) => atualizar(cliente.id, { onibusId: event.target.value })} disabled={!config}><MenuItem value="">Selecione</MenuItem>{onibus.map((item) => <MenuItem key={item.onibusId} value={String(item.onibusId)}>{item.onibus?.nome || item.onibus?.modelo || `Ônibus #${item.onibusId}`} · {item.onibus?.capacidade} lugares</MenuItem>)}</TextField></TableCell>
                <TableCell><FormControlLabel control={<Checkbox checked={config?.usaPoltrona ?? true} onChange={(event) => atualizar(cliente.id, { usaPoltrona: event.target.checked, numeroPoltrona: event.target.checked ? config?.numeroPoltrona || "" : "" })} disabled={!config} />} label="Sim" /></TableCell>
                <TableCell><TextField size="small" type="number" value={config?.numeroPoltrona || ""} onChange={(event) => atualizar(cliente.id, { numeroPoltrona: event.target.value })} disabled={!config || !config.usaPoltrona} slotProps={{ htmlInput: { min: 1 } }} /></TableCell>
              </TableRow>;
            })}{clientesDisponiveis.length === 0 && <TableRow><TableCell colSpan={5}><Typography sx={{ py: 3, textAlign: "center", color: "text.secondary" }}>Nenhum cliente disponível. Os clientes já vinculados não aparecem nesta lista.</Typography></TableCell></TableRow>}</TableBody>
          </Table>
        </TableContainer>}
      </>}
    </SectionCard>
    <Stack direction={{ xs: "column-reverse", sm: "row" }} spacing={2} sx={{ justifyContent: "flex-end" }}>
      <Button variant="outlined" onClick={() => navigate(`/viagens/${idViagem}/passageiros`)}>Cancelar</Button>
      <Button variant="contained" startIcon={mutationCreatePassageirosEmLote.isPending ? <CircularProgress size={18} color="inherit" /> : <SaveIcon />} disabled={!quantidade || !onibus.length || mutationCreatePassageirosEmLote.isPending} onClick={salvar}>{mutationCreatePassageirosEmLote.isPending ? "Adicionando..." : `Adicionar ${quantidade} passageiro(s)`}</Button>
    </Stack>
  </AdminPage>;
}
