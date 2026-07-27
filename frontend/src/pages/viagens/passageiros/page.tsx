import {
  Box,
  Button,
  Chip,
  CircularProgress,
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
import AddIcon from "@mui/icons-material/Add";

import { useNavigate, useParams } from "react-router-dom";
import { useGetByIdViagem, useGetPassageirosViagem } from "../../../features/hooks/useViagem";
import { AdminPage, PageHeader, SectionCard } from "../../../shared/components/AdminPage";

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
    <AdminPage>
      <PageHeader
        title="Passageiros da viagem"
        description="Veja quem está vinculado à viagem, em qual ônibus está e qual poltrona ocupa."
        icon={<PeopleIcon />}
        action={
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/viagens")}
            sx={{ borderRadius: 2, minHeight: 48 }}
          >
            Voltar para viagens
          </Button>
        }
      />

      <SectionCard title="Resumo da viagem">
        {loadingViagem && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
            <CircularProgress />
          </Box>
        )}

        {errorViagem && (
          <Typography color="error" sx={{ fontWeight: 700 }}>
            Erro ao carregar dados da viagem.
          </Typography>
        )}

        {viagem && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.5fr 1fr" },
              gap: 2,
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: 22 }}>{viagem.nome}</Typography>
              <Typography sx={{ color: "text.secondary" }}>
                {viagem.destino || "Destino não informado"}
              </Typography>
            </Box>

            <Box sx={{ alignSelf: "center" }}>
              <Chip
                label={`${passageiros?.length ?? 0} passageiro(s) vinculado(s)`}
                color="primary"
                variant="outlined"
              />
            </Box>
          </Box>
        )}
      </SectionCard>

      <SectionCard
        title="Lista de passageiros"
        description="A tabela ajuda a conferir documento, telefone, ônibus e poltrona sem abrir outra tela."
        action={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate(`/viagens/${idViagem}/passageiros/new`)}
            sx={{ borderRadius: 2, minHeight: 48 }}
          >
            Adicionar passageiro
          </Button>
        }
      >
        {loadingPassageiros && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {errorPassageiros && (
          <Typography color="error" sx={{ fontWeight: 700 }}>
            Erro ao carregar passageiros da viagem.
          </Typography>
        )}

        {!loadingPassageiros && !errorPassageiros && !passageiros?.length && (
          <Typography color="text.secondary">
            Nenhum passageiro vinculado a esta viagem.
          </Typography>
        )}

        {!loadingPassageiros && !errorPassageiros && !!passageiros?.length && (
          <TableContainer sx={{ overflowX: "auto", border: "1px solid #d8e2ec", borderRadius: 2 }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f4f7fb" }}>
                  <TableCell sx={{ fontWeight: 800 }}>Passageiro</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Documento</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Telefone</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Ônibus</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Poltrona</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {passageiros.map((item: any) => {
                  const cliente = item.cliente;
                  const onibus = item.onibus || item.viagemOnibus?.onibus;

                  return (
                    <TableRow key={`${item.viagemId}-${item.clienteId}`} hover>
                      <TableCell>
                        <Typography sx={{ fontWeight: 800 }}>
                          {cliente?.nome || `Cliente #${item.clienteId}`}
                        </Typography>
                        <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
                          ID: {item.clienteId}
                        </Typography>
                      </TableCell>
                      <TableCell>{cliente?.numeroDocumento || "-"}</TableCell>
                      <TableCell>{cliente?.telefone || "-"}</TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <DirectionsBusIcon fontSize="small" color="primary" />
                          <Typography>{onibus?.modelo || `Ônibus #${item.onibusId}`}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <ChairIcon fontSize="small" color="primary" />
                          <Typography>{item.numeroPoltrona || "-"}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {item.usaPoltrona ? (
                          <Chip label="Com poltrona" color="success" size="small" variant="outlined" />
                        ) : (
                          <Chip label="Sem poltrona" color="warning" size="small" variant="outlined" />
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </SectionCard>
    </AdminPage>
  );
}
