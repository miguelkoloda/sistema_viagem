import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import AssessmentIcon from "@mui/icons-material/Assessment";
import DownloadIcon from "@mui/icons-material/Download";
import PrintIcon from "@mui/icons-material/Print";
import SaveIcon from "@mui/icons-material/Save";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import PeopleIcon from "@mui/icons-material/People";
import PaymentsIcon from "@mui/icons-material/Payments";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

import { AdminPage, PageHeader, SectionCard } from "../../shared/components/AdminPage";
import { useGetPassageirosViagem, useGetViagem } from "../../features/hooks/useViagem";
import type { Viagem } from "../../features/types/viagem";
import {
  baixarReciboPassageiro,
  baixarRelatorioPassageiros,
} from "../../features/services/DownloadRelatorio";
import {
  financeiroService,
  type FormaPagamento,
  type ResumoFinanceiroCliente,
  type StatusPagamento,
  type TipoPagamentoCliente,
} from "../../features/services/FinanceiroService";

type TipoRelatorio = "passageiros" | "recibo";

type PassageiroViagemItem = {
  clienteId: number;
  numeroPoltrona?: number | null;
  usaPoltrona?: boolean;
  cliente?: {
    nome?: string;
    numeroDocumento?: string | null;
  };
};

function ReportCard({
  title,
  value,
  helper,
  icon,
}: {
  title: string;
  value: string;
  helper: string;
  icon: ReactNode;
}) {
  return (
    <Box
      sx={{
        p: 2.5,
        border: "1px solid #d8e2ec",
        borderRadius: 2,
        bgcolor: "#fbfdff",
        minHeight: 124,
      }}
    >
      <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2,
            bgcolor: "#e6f2f7",
            color: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>

        <Box>
          <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>
            {title}
          </Typography>
          <Typography sx={{ fontSize: 28, lineHeight: 1.1, fontWeight: 800 }}>
            {value}
          </Typography>
        </Box>
      </Box>

      <Typography sx={{ color: "text.secondary", mt: 1.5 }}>{helper}</Typography>
    </Box>
  );
}

function formatarData(data?: Date | string | null) {
  if (!data) return "-";
  return new Date(data).toLocaleDateString("pt-BR");
}

function formatarMoeda(valor?: number | null) {
  return (valor ?? 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function parseValor(valor: string) {
  const texto = valor.trim();
  if (!texto) return 0;
  if (texto.includes(",")) {
    return Number(texto.replace(/\./g, "").replace(",", "."));
  }
  return Number(texto);
}

export function RelatoriosPage() {
  const { data: viagens, isLoading } = useGetViagem();
  const [tipoRelatorio, setTipoRelatorio] = useState<TipoRelatorio>("passageiros");
  const [viagemId, setViagemId] = useState("");
  const [clienteId, setClienteId] = useState("");
  const [baixando, setBaixando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState<{ tipo: "success" | "error"; texto: string } | null>(null);
  const [resumoFinanceiro, setResumoFinanceiro] = useState<ResumoFinanceiroCliente | null>(null);

  const [valorTotal, setValorTotal] = useState("");
  const [pagamentoValor, setPagamentoValor] = useState("");
  const [pagamentoTipo, setPagamentoTipo] = useState<TipoPagamentoCliente>("ENTRADA");
  const [pagamentoStatus, setPagamentoStatus] = useState<StatusPagamento>("PAGO");
  const [pagamentoForma, setPagamentoForma] = useState<FormaPagamento>("PIX");
  const [pagamentoVencimento, setPagamentoVencimento] = useState("");
  const [pagamentoData, setPagamentoData] = useState("");
  const [pagamentoObservacao, setPagamentoObservacao] = useState("");

  const viagemSelecionada = useMemo(
    () => viagens?.find((viagem: Viagem) => viagem.id === Number(viagemId)),
    [viagens, viagemId],
  );

  const { data: passageiros, isLoading: carregandoPassageiros } = useGetPassageirosViagem(
    Number(viagemId),
  );

  const passageiroSelecionado = useMemo(
    () =>
      (passageiros as PassageiroViagemItem[] | undefined)?.find(
        (passageiro) => passageiro.clienteId === Number(clienteId),
      ),
    [passageiros, clienteId],
  );

  const podeGerarPassageiros = tipoRelatorio === "passageiros" && !!viagemSelecionada;
  const podeGerarRecibo = tipoRelatorio === "recibo" && !!viagemSelecionada && !!passageiroSelecionado;
  const podeBaixar = podeGerarPassageiros || podeGerarRecibo;

  useEffect(() => {
    setClienteId("");
    setResumoFinanceiro(null);
    setValorTotal("");
  }, [viagemId]);

  useEffect(() => {
    async function carregarResumo() {
      if (tipoRelatorio !== "recibo" || !viagemId || !clienteId) {
        setResumoFinanceiro(null);
        return;
      }

      try {
        const resumo = await financeiroService.getResumoCliente(Number(viagemId), Number(clienteId));
        setResumoFinanceiro(resumo);
        setValorTotal(String(resumo.valorTotal || ""));
      } catch {
        setResumoFinanceiro(null);
        setValorTotal("");
      }
    }

    carregarResumo();
  }, [tipoRelatorio, viagemId, clienteId]);

  const reportCards = [
    {
      title: "Viagens",
      value: String(viagens?.length ?? 0),
      helper: "Viagens cadastradas",
      icon: <TravelExploreIcon />,
    },
    {
      title: "Passageiros",
      value: String((passageiros as PassageiroViagemItem[] | undefined)?.length ?? 0),
      helper: viagemSelecionada ? "Na viagem selecionada" : "Selecione uma viagem",
      icon: <PeopleIcon />,
    },
    {
      title: "Recebido",
      value: formatarMoeda(resumoFinanceiro?.valorPago),
      helper: "Pagamentos do cliente",
      icon: <PaymentsIcon />,
    },
    {
      title: "Saldo",
      value: formatarMoeda(resumoFinanceiro?.saldo),
      helper: "Restante do cliente",
      icon: <AccountBalanceWalletIcon />,
    },
  ];

  async function baixarPdf() {
    if (!viagemSelecionada) return;

    try {
      setBaixando(true);
      setMensagem(null);

      if (tipoRelatorio === "passageiros") {
        await baixarRelatorioPassageiros(
          viagemSelecionada.id,
          `passageiros-${viagemSelecionada.nome}.pdf`,
        );
      } else if (passageiroSelecionado) {
        await baixarReciboPassageiro(
          viagemSelecionada.id,
          passageiroSelecionado.clienteId,
          `recibo-${passageiroSelecionado.cliente?.nome || passageiroSelecionado.clienteId}.pdf`,
        );
      }
      setMensagem({ tipo: "success", texto: "PDF gerado e baixado com sucesso." });
    } catch (error) {
      const texto = (error as any)?.response?.data?.message || "Não foi possível gerar o PDF. Confira os dados e tente novamente.";
      setMensagem({ tipo: "error", texto });
    } finally {
      setBaixando(false);
    }
  }

  async function salvarDadosRecibo() {
    if (!viagemSelecionada || !passageiroSelecionado) return;

    const total = parseValor(valorTotal);
    const valorPagamento = parseValor(pagamentoValor);

    if (Number.isNaN(total) || total < 0 || Number.isNaN(valorPagamento)) {
      setMensagem({ tipo: "error", texto: "Confira os valores informados." });
      return;
    }

    try {
      setSalvando(true);
      let resumo = await financeiroService.atualizarValorTotalCliente(
        viagemSelecionada.id,
        passageiroSelecionado.clienteId,
        total,
      );

      if (valorPagamento > 0) {
        resumo = await financeiroService.criarPagamentoCliente(
          viagemSelecionada.id,
          passageiroSelecionado.clienteId,
          {
            valor: valorPagamento,
            tipo: pagamentoTipo,
            status: pagamentoStatus,
            forma: pagamentoForma,
            dataVencimento: pagamentoVencimento || undefined,
            dataPagamento: pagamentoData || undefined,
            observacao: pagamentoObservacao || undefined,
          },
        );
      }

      setResumoFinanceiro(resumo);
      setPagamentoValor("");
      setPagamentoObservacao("");
      setMensagem({ tipo: "success", texto: "Dados financeiros salvos para o recibo." });
    } catch {
      setMensagem({ tipo: "error", texto: "Nao foi possivel salvar os dados financeiros." });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <AdminPage>
      <PageHeader
        title="Relatorios"
        description="Escolha a viagem, o passageiro e gere PDFs com os dados gravados no backend."
        icon={<AssessmentIcon />}
        action={
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<PrintIcon />}
              disabled={!podeBaixar || baixando}
              onClick={baixarPdf}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              Imprimir PDF
            </Button>
            <Button
              fullWidth
              variant="contained"
              startIcon={tipoRelatorio === "recibo" ? <ReceiptLongIcon /> : <DownloadIcon />}
              disabled={!podeBaixar || baixando}
              onClick={baixarPdf}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              {baixando ? "Gerando..." : tipoRelatorio === "recibo" ? "Gerar recibo" : "Baixar PDF"}
            </Button>
          </Stack>
        }
      />

      {mensagem && (
        <Alert severity={mensagem.tipo} sx={{ mb: 2 }} onClose={() => setMensagem(null)}>
          {mensagem.texto}
        </Alert>
      )}

      <SectionCard
        title="Filtros do relatorio"
        description="Para recibo, selecione uma viagem e um passageiro cadastrado nela."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1.2fr 1.2fr" },
            gap: 2,
          }}
        >
          <TextField
            select
            label="Tipo de relatorio"
            value={tipoRelatorio}
            onChange={(event) => setTipoRelatorio(event.target.value as TipoRelatorio)}
            fullWidth
          >
            <MenuItem value="passageiros">Passageiros da viagem</MenuItem>
            <MenuItem value="recibo">Recibo do passageiro</MenuItem>
          </TextField>

          <TextField
            select
            label="Viagem"
            value={viagemId}
            onChange={(event) => setViagemId(event.target.value)}
            fullWidth
            disabled={isLoading}
          >
            <MenuItem value="">Selecione uma viagem</MenuItem>
            {viagens?.map((viagem: Viagem) => (
              <MenuItem key={viagem.id} value={String(viagem.id)}>
                {viagem.nome} - {viagem.destino || "sem destino"}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Passageiro"
            value={clienteId}
            onChange={(event) => setClienteId(event.target.value)}
            fullWidth
            disabled={tipoRelatorio !== "recibo" || !viagemId || carregandoPassageiros}
          >
            <MenuItem value="">Selecione um passageiro</MenuItem>
            {(passageiros as PassageiroViagemItem[] | undefined)?.map((passageiro) => (
              <MenuItem key={passageiro.clienteId} value={String(passageiro.clienteId)}>
                {passageiro.cliente?.nome || `Cliente #${passageiro.clienteId}`}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
          <Button
            variant="outlined"
            startIcon={tipoRelatorio === "recibo" ? <ReceiptLongIcon /> : <DownloadIcon />}
            disabled={!podeBaixar || baixando}
            onClick={baixarPdf}
            sx={{ borderRadius: 2, minHeight: 48 }}
          >
            Gerar relatorio
          </Button>
        </Box>
      </SectionCard>

      {tipoRelatorio === "recibo" && (
        <SectionCard
          title="Dados financeiros do recibo"
          description="Salve o valor total e um pagamento antes de gerar o recibo."
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
              gap: 2,
            }}
          >
            <TextField
              label="Valor total"
              value={valorTotal}
              onChange={(event) => setValorTotal(event.target.value)}
              placeholder="1700,00"
              fullWidth
              disabled={!passageiroSelecionado}
            />
            <TextField
              label="Valor do pagamento"
              value={pagamentoValor}
              onChange={(event) => setPagamentoValor(event.target.value)}
              placeholder="700,00"
              fullWidth
              disabled={!passageiroSelecionado}
            />
            <TextField
              select
              label="Tipo"
              value={pagamentoTipo}
              onChange={(event) => setPagamentoTipo(event.target.value as TipoPagamentoCliente)}
              fullWidth
              disabled={!passageiroSelecionado}
            >
              <MenuItem value="ENTRADA">Entrada</MenuItem>
              <MenuItem value="PARCELA">Parcela</MenuItem>
              <MenuItem value="QUITACAO">Quitacao</MenuItem>
              <MenuItem value="AJUSTE">Ajuste</MenuItem>
            </TextField>
            <TextField
              select
              label="Status"
              value={pagamentoStatus}
              onChange={(event) => setPagamentoStatus(event.target.value as StatusPagamento)}
              fullWidth
              disabled={!passageiroSelecionado}
            >
              <MenuItem value="PAGO">Pago</MenuItem>
              <MenuItem value="PENDENTE">Pendente</MenuItem>
              <MenuItem value="CANCELADO">Cancelado</MenuItem>
            </TextField>
            <TextField
              select
              label="Forma"
              value={pagamentoForma}
              onChange={(event) => setPagamentoForma(event.target.value as FormaPagamento)}
              fullWidth
              disabled={!passageiroSelecionado}
            >
              <MenuItem value="PIX">Pix</MenuItem>
              <MenuItem value="DINHEIRO">Dinheiro</MenuItem>
              <MenuItem value="CARTAO_DEBITO">Cartao debito</MenuItem>
              <MenuItem value="CARTAO_CREDITO">Cartao credito</MenuItem>
              <MenuItem value="TRANSFERENCIA">Transferencia</MenuItem>
              <MenuItem value="OUTRO">Outro</MenuItem>
            </TextField>
            <TextField
              label="Vencimento"
              type="date"
              value={pagamentoVencimento}
              onChange={(event) => setPagamentoVencimento(event.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
              fullWidth
              disabled={!passageiroSelecionado}
            />
            <TextField
              label="Data do pagamento"
              type="date"
              value={pagamentoData}
              onChange={(event) => setPagamentoData(event.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
              fullWidth
              disabled={!passageiroSelecionado}
            />
            <TextField
              label="Observacao"
              value={pagamentoObservacao}
              onChange={(event) => setPagamentoObservacao(event.target.value)}
              fullWidth
              disabled={!passageiroSelecionado}
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              disabled={!passageiroSelecionado || salvando}
              onClick={salvarDadosRecibo}
              sx={{ borderRadius: 2, minHeight: 48 }}
            >
              {salvando ? "Salvando..." : "Salvar dados do recibo"}
            </Button>
          </Box>
        </SectionCard>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
          gap: 2,
          mb: 2,
        }}
      >
        {reportCards.map((card) => (
          <ReportCard key={card.title} {...card} />
        ))}
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, gap: 2 }}>
        <SectionCard
          title={tipoRelatorio === "recibo" ? "Resumo do recibo" : "PDF disponivel"}
          description={
            tipoRelatorio === "recibo"
              ? "Os valores abaixo serao usados no recibo."
              : "O arquivo e gerado no backend em /reports/viagem/:id/passageiros/pdf."
          }
        >
          {tipoRelatorio === "recibo" ? (
            <Stack spacing={2}>
              <Box>
                <Typography sx={{ fontWeight: 800 }}>
                  {passageiroSelecionado?.cliente?.nome || "Selecione um passageiro"}
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>
                  Poltrona:{" "}
                  {passageiroSelecionado
                    ? passageiroSelecionado.usaPoltrona === false
                      ? "Sem poltrona"
                      : passageiroSelecionado.numeroPoltrona || "-"
                    : "-"}
                </Typography>
              </Box>

              <Divider />

              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
                <Box>
                  <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Total</Typography>
                  <Typography sx={{ fontWeight: 800 }}>
                    {formatarMoeda(resumoFinanceiro?.valorTotal)}
                  </Typography>
                </Box>
                <Box>
                  <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Pago</Typography>
                  <Typography sx={{ fontWeight: 800 }}>
                    {formatarMoeda(resumoFinanceiro?.valorPago)}
                  </Typography>
                </Box>
                <Box>
                  <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>Saldo</Typography>
                  <Typography sx={{ fontWeight: 800 }}>
                    {formatarMoeda(resumoFinanceiro?.saldo)}
                  </Typography>
                </Box>
              </Box>

              <Chip
                label={
                  resumoFinanceiro?.proximoPagamento
                    ? `Proximo: ${formatarMoeda(resumoFinanceiro.proximoPagamento.valor)} em ${formatarData(resumoFinanceiro.proximoPagamento.dataVencimento)}`
                    : "Sem proximo pagamento pendente"
                }
                color={resumoFinanceiro?.proximoPagamento ? "warning" : "success"}
                variant="outlined"
              />
            </Stack>
          ) : (
            <TableContainer sx={{ overflowX: "auto", border: "1px solid #d8e2ec", borderRadius: 2 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#f4f7fb" }}>
                    <TableCell sx={{ fontWeight: 800 }}>Relatorio</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Viagem</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  <TableRow hover>
                    <TableCell>
                      <Typography sx={{ fontWeight: 800 }}>Passageiros da viagem</Typography>
                      <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
                        Documento PDF para conferencia dos passageiros.
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {viagemSelecionada ? viagemSelecionada.nome : "Nenhuma viagem selecionada"}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={podeGerarPassageiros ? "Pronto para baixar" : "Selecione uma viagem"}
                        size="small"
                        color={podeGerarPassageiros ? "success" : "default"}
                        variant="outlined"
                      />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </SectionCard>

        <SectionCard title="Resumo da viagem" description="Conferencia antes de gerar o PDF.">
          <Stack spacing={2}>
            <Box>
              <Typography sx={{ fontWeight: 800 }}>
                {viagemSelecionada?.nome || "Selecione uma viagem"}
              </Typography>
              <Typography sx={{ color: "text.secondary" }}>
                {viagemSelecionada?.destino || "O destino aparecera aqui."}
              </Typography>
            </Box>

            <Divider />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <Box>
                <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>
                  Saida
                </Typography>
                <Typography sx={{ fontWeight: 800 }}>
                  {formatarData(viagemSelecionada?.dataSaida)}
                </Typography>
              </Box>

              <Box>
                <Typography sx={{ color: "text.secondary", fontWeight: 700 }}>
                  Retorno
                </Typography>
                <Typography sx={{ fontWeight: 800 }}>
                  {formatarData(viagemSelecionada?.dataRetorno)}
                </Typography>
              </Box>
            </Box>
          </Stack>
        </SectionCard>
      </Box>
    </AdminPage>
  );
}
