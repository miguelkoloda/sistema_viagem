import { useMemo, useState } from "react";
import {
  Autocomplete,
  Avatar, Box, Button, Chip, CircularProgress, IconButton, InputAdornment,
  MenuItem, Pagination, Paper, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Tooltip, Typography,
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/Person";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import DeleteOutlineIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import CleaningServicesOutlinedIcon from "@mui/icons-material/CleaningServicesOutlined";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircle";
import { useNavigate } from "react-router-dom";
import { useCliente, useGetCliente } from "../../features/hooks/useCliente";
import type { Client } from "../../features/types/cliente";
import { ConfirmDialog } from "../../shared/components/ConfirmDialog";
import "./clientes.css";
import { useDebounce } from "../../features/hooks/useDebounce";
import { useGetCidade } from "../../features/hooks/useCidade";
import { ImportarPlanilha } from "../../shared/components/ImportarPlanilha";

type TipoDocumento = "CPF" | "CERTIDAO_NASCIMENTO" | "RG" | "";
type ClienteForm = { nome: string; telefone: string; email: string; dataNascimento: string; cidadeId: number | null; tipoDocumento: TipoDocumento; numeroDocumento: string; responsavelId: number | null };
const initialForm: ClienteForm = { nome: "", telefone: "", email: "", dataNascimento: "",cidadeId: 0, tipoDocumento: "", numeroDocumento: "", responsavelId: null };
const avatarColors = ["#2563eb", "#7c3aed", "#0891b2", "#16a34a", "#ea580c"];

function idade(data?: string | null) {
  if (!data) return null;
  const nascimento = new Date(`${data.split("T")[0]}T12:00:00`);
  if (Number.isNaN(nascimento.getTime())) return null;
  const hoje = new Date();
  let valor = hoje.getFullYear() - nascimento.getFullYear();
  if (hoje.getMonth() < nascimento.getMonth() || (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate())) valor--;
  return valor;
}

function formatarData(data?: string | null) {
  if (!data) return "—";
  const [ano, mes, dia] = data.split("T")[0].split("-");
  return `${dia}/${mes}/${ano}`;
}

function iniciais(nome: string) {
  return nome.trim().split(/\s+/).slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();
}

export function ClientesPage() {
  const navigate = useNavigate();
  const { mutationCreateCliente, mutationRemoveCliente } = useCliente();
  const { data: clientes = [], isLoading, isError } = useGetCliente({});
  const [dados, setDados] = useState<ClienteForm>(initialForm);
  const [clienteSelecionado, setClienteSelecionado] = useState<Client | null>(null);
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const [ordem, setOrdem] = useState("nome-asc");
  const [pagina, setPagina] = useState(1);
  const [porPagina, setPorPagina] = useState(10);
  const [buscaCidade, setBuscaCidade] = useState("");

  const buscaDebounced = useDebounce(buscaCidade, 400);

  const { data: cidades = [] } = useGetCidade({ nome: buscaDebounced })

  const responsaveisIds = useMemo(() => new Set(clientes.map((c) => c.responsavelId).filter(Boolean)), [clientes]);
  const responsaveis = clientes.filter((c) => (idade(c.dataNascimento) ?? 18) >= 18);
  const menores = clientes.filter((c) => (idade(c.dataNascimento) ?? 18) < 18).length;

  const clientesFiltrados = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    return [...clientes].filter((cliente) => {
      const corresponde = !termo || [cliente.nome, cliente.email, cliente.telefone, cliente.numeroDocumento].some((v) => v?.toLocaleLowerCase("pt-BR").includes(termo));
      const ehMenor = (idade(cliente.dataNascimento) ?? 18) < 18;
      const tipoOk = filtro === "todos" || (filtro === "menores" && ehMenor) || (filtro === "responsaveis" && responsaveisIds.has(cliente.id));
      return corresponde && tipoOk;
    }).sort((a, b) => ordem === "nome-desc" ? b.nome.localeCompare(a.nome) : a.nome.localeCompare(b.nome));
  }, [busca, clientes, filtro, ordem, responsaveisIds]);

  const totalPaginas = Math.max(1, Math.ceil(clientesFiltrados.length / porPagina));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const exibidos = clientesFiltrados.slice((paginaAtual - 1) * porPagina, paginaAtual * porPagina);

  async function onSubmit() {
    if (!dados.nome.trim()) return window.alert("Informe o nome completo.");
    await mutationCreateCliente.mutateAsync({ ...dados, tipoDocumento: dados.tipoDocumento || undefined, responsavelId: dados.responsavelId || null });
    setDados(initialForm);
  }

  async function confirmarDelete() {
    if (!clienteSelecionado) return;
    await mutationRemoveCliente.mutateAsync(clienteSelecionado.id);
    setClienteSelecionado(null);
  }

  console.log(clientesFiltrados)

  const fieldSx = { "& .MuiOutlinedInput-root": { borderRadius: "8px", bgcolor: "#fff", height: 42 }, "& .MuiInputBase-input": { fontSize: 13.5 } };

  return (
    <Box className="clients-page">
      <Paper className="client-panel client-form-panel" elevation={0}>
        <Box className="client-section-title">
      <Box className="client-title-content">
        <Box className="title-icon purple">
          <PersonOutlineIcon />
        </Box>

        <Box>
          <Typography component="h1">
            Novo cliente
          </Typography>

          <Typography>
            Preencha os dados do passageiro. Os campos com * são obrigatórios.
          </Typography>
        </Box>
      </Box>

      <ImportarPlanilha />
    </Box>

        <Box className="client-form-grid">
          <Box className="field name-field"><label>Nome completo *</label><TextField placeholder="Digite o nome completo" value={dados.nome} onChange={(e) => setDados({ ...dados, nome: e.target.value })} fullWidth sx={fieldSx} /></Box>
          <Box className="field"><label>Telefone</label><TextField placeholder="(00) 00000-0000" value={dados.telefone} onChange={(e) => setDados({ ...dados, telefone: e.target.value })} fullWidth sx={fieldSx} /></Box>
          <Box className="field"><label>E-mail</label><TextField placeholder="exemplo@email.com" value={dados.email} onChange={(e) => setDados({ ...dados, email: e.target.value })} fullWidth sx={fieldSx} /></Box>
          <Box className="field"><label>Data de nascimento</label><TextField type="date" value={dados.dataNascimento} onChange={(e) => setDados({ ...dados, dataNascimento: e.target.value })} fullWidth sx={fieldSx} /></Box>
          <Box className="field"><label>Tipo de documento</label><TextField select value={dados.tipoDocumento} onChange={(e) => setDados({ ...dados, tipoDocumento: e.target.value as TipoDocumento })} fullWidth sx={fieldSx}><MenuItem value="">Selecione</MenuItem><MenuItem value="CPF">CPF</MenuItem><MenuItem value="RG">RG</MenuItem><MenuItem value="CERTIDAO_NASCIMENTO">Certidão de nascimento</MenuItem></TextField></Box>
          <Box className="field document-field"><label>Número do documento</label><TextField placeholder="Digite o número do documento" value={dados.numeroDocumento} onChange={(e) => setDados({ ...dados, numeroDocumento: e.target.value })} fullWidth sx={fieldSx} /></Box>
          <Box className="field document-field"><label>Cidade</label><Autocomplete disablePortal options={cidades} filterOptions={(options) => options} getOptionLabel={(cidade) => `${cidade.nome} - ${cidade.uf}`} isOptionEqualToValue={(option, value) => option.id === value.id}
            onInputChange={(_, novoValor, motivo) => {
              if (motivo === "input") {
                setBuscaCidade(novoValor);
              }
            }}
            onChange={(_, cidade) => {
              setDados({...dados, cidadeId: cidade?.id ?? null });
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Cidade"/>)}
                fullWidth sx={fieldSx}/></Box>
          <Box className="field responsible-field"><label>Responsável (opcional)</label><TextField select value={dados.responsavelId ?? ""} onChange={(e) => setDados({ ...dados, responsavelId: e.target.value === "" ? null : Number(e.target.value) })} fullWidth sx={fieldSx}><MenuItem value="">Selecione o responsável</MenuItem>{responsaveis.map((r) => <MenuItem key={r.id} value={r.id}>{r.nome}</MenuItem>)}</TextField></Box>
          <Box className="form-actions"><Button variant="outlined" startIcon={<CleaningServicesOutlinedIcon />} onClick={() => setDados(initialForm)}>Limpar</Button><Button variant="contained" startIcon={<PersonAddAlt1Icon />} disabled={mutationCreateCliente.isPending} onClick={onSubmit}>{mutationCreateCliente.isPending ? "Cadastrando..." : "Cadastrar cliente"}</Button></Box>
        </Box>
      </Paper>

      <Paper className="client-panel list-panel" elevation={0}>
        <Box className="client-toolbar">
          <Box className="stats-row">
            <Stat icon={<PersonOutlineIcon />} value={clientes.length} label="Total de clientes" tone="blue" />
            <Stat icon={<ChildCareIcon />} value={menores} label="Menores" tone="green" />
            <Stat icon={<VerifiedUserOutlinedIcon />} value={responsaveisIds.size} label="Responsáveis" tone="purple" />
            <Stat icon={<CheckCircleOutlineIcon />} value={clientes.length} label="Ativos" tone="cyan" />
          </Box>
          <Box className="filters-row">
            <TextField value={busca} onChange={(e) => { setBusca(e.target.value); setPagina(1); }} placeholder="Buscar por nome, documento ou e-mail..." size="small" slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> } }} />
            <TextField select value={filtro} onChange={(e) => { setFiltro(e.target.value); setPagina(1); }} size="small" className="filter-select" slotProps={{ input: { startAdornment: <InputAdornment position="start"><FilterAltOutlinedIcon /></InputAdornment> } }}><MenuItem value="todos">Todos</MenuItem><MenuItem value="menores">Menores</MenuItem><MenuItem value="responsaveis">Responsáveis</MenuItem></TextField>
            <TextField select value={ordem} onChange={(e) => setOrdem(e.target.value)} size="small" className="order-select"><MenuItem value="nome-asc">Nome (A-Z)</MenuItem><MenuItem value="nome-desc">Nome (Z-A)</MenuItem></TextField>
          </Box>
        </Box>

        <Box className="table-heading"><PersonAddAlt1Icon /><Typography>Clientes cadastrados</Typography></Box>
        {isLoading ? <Box className="loading"><CircularProgress /></Box> : isError ? <Typography color="error" sx={{ p: 3 }}>Erro ao carregar clientes.</Typography> : (
          <TableContainer className="clients-table-wrap">
            <Table size="small">
              <TableHead><TableRow><TableCell>Cliente</TableCell><TableCell>Contato</TableCell><TableCell>Documento</TableCell><TableCell>Nascimento</TableCell><TableCell>Cidade</TableCell><TableCell>Responsável</TableCell><TableCell>Status</TableCell><TableCell align="center">Ações</TableCell></TableRow></TableHead>
              <TableBody>{exibidos.map((cliente) => {
                const clientAge = idade(cliente.dataNascimento);
                const responsavel = clientes.find((c) => c.id === cliente.responsavelId);
                const ehMenor = clientAge !== null && clientAge < 18;
                const ehResponsavel = responsaveisIds.has(cliente.id);
                const cidade = cliente.cidade?.nome || "Não informado";
                return <TableRow key={cliente.id} hover>
                  <TableCell><Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}><Avatar sx={{ bgcolor: `${avatarColors[cliente.id % avatarColors.length]}18`, color: avatarColors[cliente.id % avatarColors.length] }}>{iniciais(cliente.nome)}</Avatar><Box><Typography className="client-name">{cliente.nome}</Typography><Typography className="client-id">ID: {String(cliente.id).padStart(3, "0")}</Typography></Box></Stack></TableCell>
                  <TableCell><Typography className="primary-cell">{cliente.telefone || "—"}</Typography><Typography className="secondary-cell">{cliente.email || "—"}</Typography></TableCell>
                  <TableCell>{cliente.tipoDocumento ? `${cliente.tipoDocumento.replace("CERTIDAO_NASCIMENTO", "Certidão")} ${cliente.numeroDocumento || ""}` : cliente.numeroDocumento || "—"}</TableCell>
                  <TableCell><Typography className="primary-cell">{formatarData(cliente.dataNascimento)}</Typography>{clientAge !== null && <Typography className="secondary-cell">{clientAge} anos</Typography>}</TableCell>
                  <TableCell>{cidade}</TableCell>
                  <TableCell>{responsavel?.nome || "—"}</TableCell>
                  <TableCell><Chip size="small" label={ehMenor ? "Menor" : ehResponsavel ? "Responsável" : "Ativo"} className={ehMenor ? "status minor" : ehResponsavel ? "status responsible" : "status active"} /></TableCell>
                  <TableCell align="center"><Tooltip title="Editar"><IconButton className="edit-action" onClick={() => navigate(`${cliente.id}`)}><EditIcon /></IconButton></Tooltip><Tooltip title="Excluir"><IconButton className="delete-action" onClick={() => setClienteSelecionado(cliente)}><DeleteOutlineIcon /></IconButton></Tooltip></TableCell>
                </TableRow>;
              })}{!exibidos.length && <TableRow><TableCell colSpan={7} align="center" sx={{ py: 5, color: "text.secondary" }}>Nenhum cliente encontrado.</TableCell></TableRow>}</TableBody>
            </Table>
          </TableContainer>
        )}
        <Box className="pagination-bar"><Typography>Mostrando {clientesFiltrados.length ? (paginaAtual - 1) * porPagina + 1 : 0} a {Math.min(paginaAtual * porPagina, clientesFiltrados.length)} de {clientesFiltrados.length} clientes</Typography><Box className="pagination-actions"><TextField select size="small" value={porPagina} onChange={(e) => { setPorPagina(Number(e.target.value)); setPagina(1); }}><MenuItem value={5}>5 por página</MenuItem><MenuItem value={10}>10 por página</MenuItem><MenuItem value={20}>20 por página</MenuItem></TextField><Pagination count={totalPaginas} page={paginaAtual} onChange={(_, value) => setPagina(value)} color="primary" shape="rounded" /></Box></Box>
      </Paper>

      <ConfirmDialog open={!!clienteSelecionado} title="Excluir cliente" description={clienteSelecionado ? `Tem certeza que deseja excluir “${clienteSelecionado.nome}”? Esta ação não pode ser desfeita.` : ""} confirmText="Excluir" cancelText="Cancelar" loading={mutationRemoveCliente.isPending} onClose={() => setClienteSelecionado(null)} onConfirm={confirmarDelete} />
    </Box>
  );
}

function Stat({ icon, value, label, tone }: { icon: React.ReactNode; value: number; label: string; tone: string }) {
  return <Box className={`stat-card ${tone}`}><Box className="stat-icon">{icon}</Box><Box><Typography className="stat-value">{value}</Typography><Typography className="stat-label">{label}</Typography></Box></Box>;
}
