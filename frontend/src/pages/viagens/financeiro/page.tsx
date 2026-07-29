import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import {
  AdminPage,
  PageHeader,
  SectionCard,
} from "../../../shared/components/AdminPage";
import { baixarReciboPassageiro } from "../../../features/services/DownloadRelatorio";
import {
  financeiroService,
  type CriarDespesa,
  type Despesa,
  type FormaPagamento,
  type PagamentoClienteRequest,
  type ResumoFinanceiroCliente,
  type StatusPagamento,
  type TipoPagamentoCliente,
} from "../../../features/services/FinanceiroService";
import "./financeiro.css";

const moeda = (valor?: number) =>
  (valor ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const data = (valor?: string | null) =>
  valor
    ? new Date(valor).toLocaleDateString("pt-BR", { timeZone: "UTC" })
    : "—";
const numero = (valor: string) =>
  Number(valor.replace(/\./g, "").replace(",", "."));
const formas = [
  "PIX",
  "DINHEIRO",
  "CARTAO_DEBITO",
  "CARTAO_CREDITO",
  "TRANSFERENCIA",
  "OUTRO",
];

export function FinanceiroViagemPage() {
  const { viagemId } = useParams();
  const id = Number(viagemId);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [aba, setAba] = useState(0);
  const [filtrosClientes, setFiltrosClientes] = useState({
    busca: "",
    situacao: "TODOS",
    forma: "",
  });
  const [filtrosDespesas, setFiltrosDespesas] = useState({
    busca: "",
    categoria: "",
    situacao: "TODAS",
  });
  const [cliente, setCliente] = useState<ResumoFinanceiroCliente | null>(null);
  const [despesa, setDespesa] = useState<Despesa | null>(null);
  const [novaDespesa, setNovaDespesa] = useState<CriarDespesa>({
    categoria: "HOSPEDAGEM",
    descricao: "",
    valorTotal: 0,
  });
  const [mensagem, setMensagem] = useState<{
    tipo: "success" | "error";
    texto: string;
  } | null>(null);

  const resumo = useQuery({
    queryKey: ["financeiro-resumo", id],
    queryFn: () => financeiroService.getResumoViagem(id),
    enabled: !!id,
  });
  const clientes = useQuery({
    queryKey: ["financeiro-clientes", id, filtrosClientes],
    queryFn: () => financeiroService.listarClientes(id, filtrosClientes),
    enabled: !!id,
  });
  const despesas = useQuery({
    queryKey: ["financeiro-despesas", id, filtrosDespesas],
    queryFn: () => financeiroService.listarDespesas(id, filtrosDespesas),
    enabled: !!id,
  });

  function atualizarTudo() {
    queryClient.invalidateQueries({ queryKey: ["financeiro-resumo", id] });
    queryClient.invalidateQueries({ queryKey: ["financeiro-clientes", id] });
    queryClient.invalidateQueries({ queryKey: ["financeiro-despesas", id] });
  }

  const descricaoClientes = [
    `${resumo.data?.clientes.quitados ?? 0} quitados`,
    `${resumo.data?.clientes.vencidos ?? 0} vencidos`,
    `${resumo.data?.clientes.semValor ?? 0} sem valor definido`,
  ].join(" · ");
  const criarDespesa = useMutation({
    mutationFn: () => financeiroService.criarDespesa(id, novaDespesa),
    onSuccess: () => {
      setNovaDespesa({ categoria: "HOSPEDAGEM", descricao: "", valorTotal: 0 });
      atualizarTudo();
      setMensagem({ tipo: "success", texto: "Despesa cadastrada." });
    },
    onError: () =>
      setMensagem({
        tipo: "error",
        texto: "Não foi possível cadastrar a despesa.",
      }),
  });
  const excluirDespesa = useMutation({
    mutationFn: (despesaId: number) =>
      financeiroService.removerDespesa(despesaId),
    onSuccess: atualizarTudo,
  });

  return (
    <AdminPage maxWidth={1280}>
      <PageHeader
        title="Financeiro da viagem"
        description="Recebimentos dos passageiros, despesas e resultado da viagem."
        icon={<AccountBalanceWalletIcon />}
        action={
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(`/viagens/${id}/detalhes`)}
          >
            Voltar
          </Button>
        }
      />
      {mensagem && (
        <Alert
          severity={mensagem.tipo}
          sx={{ mb: 2 }}
          onClose={() => setMensagem(null)}
        >
          {mensagem.texto}
        </Alert>
      )}

      <Box className="finance-summary">
        <Metric
          label="Receita prevista"
          value={moeda(resumo.data?.receitaPrevista)}
        />
        <Metric
          label="Recebido"
          value={moeda(resumo.data?.receitaRecebida)}
          tone="positive"
        />
        <Metric
          label="A receber"
          value={moeda(resumo.data?.aReceber)}
          tone={resumo.data?.aReceber ? "warning" : "default"}
        />
        <Metric
          label="Despesas"
          value={moeda(resumo.data?.despesasContratadas)}
        />
        <Metric
          label="Resultado estimado"
          value={moeda(resumo.data?.resultadoEstimado)}
          tone={
            (resumo.data?.resultadoEstimado ?? 0) < 0 ? "negative" : "positive"
          }
        />
        <Metric
          label="Caixa atual"
          value={moeda(resumo.data?.caixaAtual)}
          tone={(resumo.data?.caixaAtual ?? 0) < 0 ? "negative" : "default"}
        />
      </Box>

      <Paper variant="outlined" className="finance-tabs">
        <Tabs value={aba} onChange={(_, valor) => setAba(valor)}>
          <Tab label={`Clientes (${resumo.data?.clientes.total ?? 0})`} />
          <Tab label="Despesas da viagem" />
        </Tabs>
      </Paper>

      {aba === 0 ? (
        <SectionCard
          title="Recebimentos por cliente"
          description={descricaoClientes}
        >
          <Box className="finance-filters">
            <TextField
              placeholder="Buscar cliente"
              value={filtrosClientes.busca}
              onChange={(e) =>
                setFiltrosClientes({
                  ...filtrosClientes,
                  busca: e.target.value,
                })
              }
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <TextField
              select
              label="Situação"
              value={filtrosClientes.situacao}
              onChange={(e) =>
                setFiltrosClientes({
                  ...filtrosClientes,
                  situacao: e.target.value,
                })
              }
            >
              <MenuItem value="TODOS">Todos</MenuItem>
              <MenuItem value="QUITADO">Quitados</MenuItem>
              <MenuItem value="PENDENTE">Pendentes</MenuItem>
              <MenuItem value="VENCIDO">Vencidos</MenuItem>
              <MenuItem value="SEM_VALOR">Sem valor</MenuItem>
            </TextField>
            <TextField
              select
              label="Forma"
              value={filtrosClientes.forma}
              onChange={(e) =>
                setFiltrosClientes({
                  ...filtrosClientes,
                  forma: e.target.value,
                })
              }
            >
              <MenuItem value="">Todas</MenuItem>
              {formas.map((forma) => (
                <MenuItem key={forma} value={forma}>
                  {forma.replaceAll("_", " ")}
                </MenuItem>
              ))}
            </TextField>
          </Box>
          <TableContainer className="finance-table">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Cliente</TableCell>
                  <TableCell align="right">Valor total</TableCell>
                  <TableCell align="right">Pago</TableCell>
                  <TableCell align="right">Saldo</TableCell>
                  <TableCell>Próximo vencimento</TableCell>
                  <TableCell>Situação</TableCell>
                  <TableCell />
                </TableRow>
              </TableHead>
              <TableBody>
                {clientes.data?.map((item) => (
                  <TableRow hover key={item.clienteId}>
                    <TableCell>
                      <Typography className="table-primary">
                        {item.cliente.nome}
                      </Typography>
                      <Typography className="table-secondary">
                        {item.cliente.telefone ||
                          item.cliente.email ||
                          `Cliente #${item.clienteId}`}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      {moeda(item.valorTotal)}
                    </TableCell>
                    <TableCell align="right" className="money-positive">
                      {moeda(item.valorPago)}
                    </TableCell>
                    <TableCell align="right">{moeda(item.saldo)}</TableCell>
                    <TableCell>
                      {data(item.proximoPagamento?.dataVencimento)}
                    </TableCell>
                    <TableCell>
                      <Status value={item.situacao} />
                    </TableCell>
                    <TableCell align="right">
                      <Button size="small" onClick={() => setCliente(item)}>
                        Gerenciar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {!clientes.isLoading && !clientes.data?.length && (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                      Nenhum cliente encontrado.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </SectionCard>
      ) : (
        <>
          <SectionCard
            title="Nova despesa"
            description="Registre os custos previstos ou já contratados para esta viagem."
          >
            <Box className="expense-form">
              <TextField
                select
                label="Categoria"
                value={novaDespesa.categoria}
                onChange={(e) =>
                  setNovaDespesa({ ...novaDespesa, categoria: e.target.value })
                }
              >
                <MenuItem value="HOSPEDAGEM">Hospedagem</MenuItem>
                <MenuItem value="TRANSPORTE">Transporte</MenuItem>
                <MenuItem value="ALIMENTACAO">Alimentação</MenuItem>
                <MenuItem value="PASSEIO">Passeio</MenuItem>
                <MenuItem value="OUTRA">Outra</MenuItem>
              </TextField>
              <TextField
                label="Descrição"
                value={novaDespesa.descricao}
                onChange={(e) =>
                  setNovaDespesa({ ...novaDespesa, descricao: e.target.value })
                }
              />
              <TextField
                label="Valor total"
                placeholder="0,00"
                value={novaDespesa.valorTotal || ""}
                onChange={(e) =>
                  setNovaDespesa({
                    ...novaDespesa,
                    valorTotal: numero(e.target.value),
                  })
                }
              />
              <TextField
                label="Vencimento"
                type="date"
                value={novaDespesa.dataVencimento || ""}
                onChange={(e) =>
                  setNovaDespesa({
                    ...novaDespesa,
                    dataVencimento: e.target.value,
                  })
                }
                slotProps={{ inputLabel: { shrink: true } }}
              />
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                disabled={
                  !novaDespesa.descricao ||
                  !novaDespesa.valorTotal ||
                  criarDespesa.isPending
                }
                onClick={() => criarDespesa.mutate()}
              >
                Cadastrar
              </Button>
            </Box>
          </SectionCard>
          <SectionCard
            title="Despesas cadastradas"
            description={`${despesas.data?.length ?? 0} lançamento(s) retornado(s) pela consulta.`}
          >
            <Box className="finance-filters">
              <TextField
                placeholder="Buscar descrição"
                value={filtrosDespesas.busca}
                onChange={(e) =>
                  setFiltrosDespesas({
                    ...filtrosDespesas,
                    busca: e.target.value,
                  })
                }
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  },
                }}
              />
              <TextField
                select
                label="Categoria"
                value={filtrosDespesas.categoria}
                onChange={(e) =>
                  setFiltrosDespesas({
                    ...filtrosDespesas,
                    categoria: e.target.value,
                  })
                }
              >
                <MenuItem value="">Todas</MenuItem>
                <MenuItem value="HOSPEDAGEM">Hospedagem</MenuItem>
                <MenuItem value="TRANSPORTE">Transporte</MenuItem>
                <MenuItem value="ALIMENTACAO">Alimentação</MenuItem>
                <MenuItem value="PASSEIO">Passeio</MenuItem>
                <MenuItem value="OUTRA">Outra</MenuItem>
              </TextField>
              <TextField
                select
                label="Situação"
                value={filtrosDespesas.situacao}
                onChange={(e) =>
                  setFiltrosDespesas({
                    ...filtrosDespesas,
                    situacao: e.target.value,
                  })
                }
              >
                <MenuItem value="TODAS">Todas</MenuItem>
                <MenuItem value="ABERTA">Abertas</MenuItem>
                <MenuItem value="PARCIAL">Parciais</MenuItem>
                <MenuItem value="VENCIDA">Vencidas</MenuItem>
                <MenuItem value="PAGA">Pagas</MenuItem>
              </TextField>
            </Box>
            <TableContainer className="finance-table">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Despesa</TableCell>
                    <TableCell>Categoria</TableCell>
                    <TableCell align="right">Total</TableCell>
                    <TableCell align="right">Pago</TableCell>
                    <TableCell align="right">Saldo</TableCell>
                    <TableCell>Vencimento</TableCell>
                    <TableCell>Situação</TableCell>
                    <TableCell />
                  </TableRow>
                </TableHead>
                <TableBody>
                  {despesas.data?.map((item) => (
                    <TableRow hover key={item.id}>
                      <TableCell>
                        <Typography className="table-primary">
                          {item.descricao}
                        </Typography>
                      </TableCell>
                      <TableCell>{item.categoria}</TableCell>
                      <TableCell align="right">
                        {moeda(item.valorTotal)}
                      </TableCell>
                      <TableCell align="right" className="money-positive">
                        {moeda(item.valorPago)}
                      </TableCell>
                      <TableCell align="right">{moeda(item.saldo)}</TableCell>
                      <TableCell>{data(item.dataVencimento)}</TableCell>
                      <TableCell>
                        <Status value={item.situacao} />
                      </TableCell>
                      <TableCell align="right">
                        <Button size="small" onClick={() => setDespesa(item)}>
                          Gerenciar
                        </Button>
                        <Tooltip title="Excluir despesa">
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() =>
                              confirm(
                                "Excluir esta despesa e seus pagamentos?",
                              ) && excluirDespesa.mutate(item.id)
                            }
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                  {!despesas.data?.length && (
                    <TableRow>
                      <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                        Nenhuma despesa encontrada.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </SectionCard>
        </>
      )}
      <ClienteDialog
        viagemId={id}
        cliente={cliente}
        onClose={() => setCliente(null)}
        onChange={() => {
          atualizarTudo();
          if (cliente)
            financeiroService
              .getResumoCliente(id, cliente.clienteId)
              .then(setCliente);
        }}
      />
      <DespesaDialog
        despesa={despesa}
        onClose={() => setDespesa(null)}
        onChange={() => {
          atualizarTudo();
          setDespesa(null);
        }}
      />
    </AdminPage>
  );
}

function Metric({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: string;
}) {
  return (
    <Paper variant="outlined" className={`finance-metric ${tone}`}>
      <Typography>{label}</Typography>
      <strong>{value}</strong>
    </Paper>
  );
}
function Status({ value }: { value: string }) {
  return (
    <Chip
      size="small"
      label={value.replaceAll("_", " ")}
      className={`finance-status ${value.toLowerCase()}`}
    />
  );
}

function ClienteDialog({
  viagemId,
  cliente,
  onClose,
  onChange,
}: {
  viagemId: number;
  cliente: ResumoFinanceiroCliente | null;
  onClose: () => void;
  onChange: () => void;
}) {
  const [total, setTotal] = useState("");
  const [pagamento, setPagamento] = useState<PagamentoClienteRequest>({
    valor: 0,
    tipo: "ENTRADA",
    status: "PAGO",
    forma: "PIX",
  });
  const [erro, setErro] = useState("");
  const salvarTotal = useMutation({
    mutationFn: () =>
      financeiroService.atualizarValorTotalCliente(
        viagemId,
        cliente!.clienteId,
        numero(total),
      ),
    onSuccess: () => {
      setTotal("");
      onChange();
    },
    onError: (e: any) =>
      setErro(e.response?.data?.message || "Erro ao salvar valor."),
  });
  const pagar = useMutation({
    mutationFn: () =>
      financeiroService.criarPagamentoCliente(
        viagemId,
        cliente!.clienteId,
        pagamento,
      ),
    onSuccess: () => {
      setPagamento({ valor: 0, tipo: "ENTRADA", status: "PAGO", forma: "PIX" });
      onChange();
    },
    onError: (e: any) =>
      setErro(e.response?.data?.message || "Erro ao registrar pagamento."),
  });
  const remover = useMutation({
    mutationFn: financeiroService.removerPagamentoCliente,
    onSuccess: onChange,
  });
  return (
    <Dialog open={!!cliente} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Financeiro de {cliente?.cliente.nome}</DialogTitle>
      <DialogContent dividers>
        {erro && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {erro}
          </Alert>
        )}
        <Box className="dialog-totals">
          <Metric label="Contratado" value={moeda(cliente?.valorTotal)} />
          <Metric
            label="Pago"
            value={moeda(cliente?.valorPago)}
            tone="positive"
          />
          <Metric label="Saldo" value={moeda(cliente?.saldo)} />
        </Box>
        <Typography className="dialog-section-title">
          Valor contratado
        </Typography>
        <Box className="inline-form">
          <TextField
            label="Valor total"
            value={total}
            placeholder={cliente ? String(cliente.valorTotal) : "0,00"}
            onChange={(e) => setTotal(e.target.value)}
          />
          <Button
            variant="outlined"
            disabled={!total || salvarTotal.isPending}
            onClick={() => salvarTotal.mutate()}
          >
            Atualizar
          </Button>
        </Box>
        <Typography className="dialog-section-title">
          Registrar pagamento
        </Typography>
        <Box className="payment-form">
          <TextField
            label="Valor"
            value={pagamento.valor || ""}
            onChange={(e) =>
              setPagamento({ ...pagamento, valor: numero(e.target.value) })
            }
          />
          <TextField
            select
            label="Tipo"
            value={pagamento.tipo}
            onChange={(e) =>
              setPagamento({
                ...pagamento,
                tipo: e.target.value as TipoPagamentoCliente,
              })
            }
          >
            <MenuItem value="ENTRADA">Entrada</MenuItem>
            <MenuItem value="PARCELA">Parcela</MenuItem>
            <MenuItem value="QUITACAO">Quitação</MenuItem>
            <MenuItem value="AJUSTE">Ajuste</MenuItem>
          </TextField>
          <TextField
            select
            label="Status"
            value={pagamento.status}
            onChange={(e) =>
              setPagamento({
                ...pagamento,
                status: e.target.value as StatusPagamento,
              })
            }
          >
            <MenuItem value="PAGO">Pago</MenuItem>
            <MenuItem value="PENDENTE">Pendente</MenuItem>
          </TextField>
          <TextField
            select
            label="Forma"
            value={pagamento.forma}
            onChange={(e) =>
              setPagamento({
                ...pagamento,
                forma: e.target.value as FormaPagamento,
              })
            }
          >
            {formas.map((forma) => (
              <MenuItem key={forma} value={forma}>
                {forma.replaceAll("_", " ")}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Vencimento"
            type="date"
            value={pagamento.dataVencimento || ""}
            onChange={(e) =>
              setPagamento({ ...pagamento, dataVencimento: e.target.value })
            }
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <Button
            variant="contained"
            disabled={!pagamento.valor || pagar.isPending}
            onClick={() => pagar.mutate()}
          >
            Registrar
          </Button>
        </Box>
        <Typography className="dialog-section-title">Histórico</Typography>
        <TableContainer className="finance-table">
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Tipo</TableCell>
                <TableCell>Data</TableCell>
                <TableCell>Forma</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Valor</TableCell>
                <TableCell />
              </TableRow>
            </TableHead>
            <TableBody>
              {cliente?.pagamentos.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.tipo}</TableCell>
                  <TableCell>
                    {data(item.dataPagamento || item.dataVencimento)}
                  </TableCell>
                  <TableCell>
                    {item.forma?.replaceAll("_", " ") || "—"}
                  </TableCell>
                  <TableCell>
                    <Status value={item.status} />
                  </TableCell>
                  <TableCell align="right">{moeda(item.valor)}</TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() =>
                        confirm("Excluir este lançamento?") &&
                        remover.mutate(item.id)
                      }
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
      <DialogActions>
        <Button
          startIcon={<ReceiptLongIcon />}
          disabled={!cliente}
          onClick={() =>
            cliente && baixarReciboPassageiro(viagemId, cliente.clienteId)
          }
        >
          Gerar recibo
        </Button>
        <Button onClick={onClose}>Fechar</Button>
      </DialogActions>
    </Dialog>
  );
}

function DespesaDialog({
  despesa,
  onClose,
  onChange,
}: {
  despesa: Despesa | null;
  onClose: () => void;
  onChange: () => void;
}) {
  const [valor, setValor] = useState("");
  const [forma, setForma] = useState<FormaPagamento>("PIX");
  const [status, setStatus] = useState<StatusPagamento>("PAGO");
  const [vencimento, setVencimento] = useState("");
  const criar = useMutation({
    mutationFn: () =>
      financeiroService.criarPagamentoDespesa(despesa!.id, {
        valor: numero(valor),
        forma,
        status,
        dataVencimento: vencimento || undefined,
      }),
    onSuccess: onChange,
  });
  const remover = useMutation({
    mutationFn: financeiroService.removerPagamentoDespesa,
    onSuccess: onChange,
  });
  return (
    <Dialog open={!!despesa} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{despesa?.descricao}</DialogTitle>
      <DialogContent dividers>
        <Box className="dialog-totals">
          <Metric label="Total" value={moeda(despesa?.valorTotal)} />
          <Metric
            label="Pago"
            value={moeda(despesa?.valorPago)}
            tone="positive"
          />
          <Metric label="Saldo" value={moeda(despesa?.saldo)} />
        </Box>
        <Typography className="dialog-section-title">
          Registrar pagamento
        </Typography>
        <Box className="payment-form expense-payment">
          <TextField
            label="Valor"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />
          <TextField
            select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusPagamento)}
          >
            <MenuItem value="PAGO">Pago</MenuItem>
            <MenuItem value="PENDENTE">Pendente</MenuItem>
          </TextField>
          <TextField
            select
            label="Forma"
            value={forma}
            onChange={(e) => setForma(e.target.value as FormaPagamento)}
          >
            {formas.map((item) => (
              <MenuItem key={item} value={item}>
                {item.replaceAll("_", " ")}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Vencimento"
            type="date"
            value={vencimento}
            onChange={(e) => setVencimento(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <Button
            variant="contained"
            disabled={!valor || criar.isPending}
            onClick={() => criar.mutate()}
          >
            Registrar
          </Button>
        </Box>
        <Typography className="dialog-section-title">Histórico</Typography>
        {despesa?.pagamentos.map((item) => (
          <Box className="history-row" key={item.id}>
            <Box>
              <strong>{moeda(item.valor)}</strong>
              <small>
                {item.forma?.replaceAll("_", " ")} ·{" "}
                {data(item.dataPagamento || item.dataVencimento)}
              </small>
            </Box>
            <Status value={item.status} />
            <IconButton
              size="small"
              color="error"
              onClick={() =>
                confirm("Excluir pagamento?") && remover.mutate(item.id)
              }
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Fechar</Button>
      </DialogActions>
    </Dialog>
  );
}
