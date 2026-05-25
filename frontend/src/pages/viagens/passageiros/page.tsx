import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  Stack,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  IconButton,
  isEmpty,
} from "@mui/material";

import { useParams } from "react-router-dom";

import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { usePassageiro, usePassageiroGetAll } from "../../../features/hooks/usePassageiro";
import { useState } from "react";



export function PassageirosDaViagemPage() {
  const { viagemId } = useParams();
  const [nome, setNome] = useState<String>("");
  const [poltrona, setPoltrona] = useState("");
  const [cpf, setCpf] = useState<String>("");
  
  const { mutationCreatePassageiro } = usePassageiro();
  
  function onSubmit(){

    if(isEmpty(nome)){
      console.log("Nome vazio");
      return;
    }
    if(poltrona.length < 0){
      console.log("Numero invalido!");
      return;
    }
    if(String(cpf).length < 10){
      console.log("CPF invalido!");
      return;
    }

    mutationCreatePassageiro.mutate({
      viagemId: Number(viagemId),
      nome,
      poltrona: Number(poltrona),
      cpf
    })

    setPoltrona("");
    setNome("");
    setCpf("");

  }

  const passageiros = usePassageiroGetAll({viagemId: 1}).data;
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
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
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
            <DirectionsBusIcon sx={{ fontSize: 36 }} />
          </Box>

          <Box>
            <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
              Passageiros da viagem
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              Viagem #{viagemId} — controle de poltronas e passageiros.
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
          Novo passageiro
        </Typography>

        <Stack spacing={2}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "140px 1fr",
              gap: 2,

              "@media (max-width: 700px)": {
                gridTemplateColumns: "1fr",
              },
            }}
          >
            <TextField label="Poltrona" type="number" onChange={(e)=> setPoltrona(e.target.value)} />
            <TextField label="Nome do passageiro" onChange={(e) => setNome(e.target.value)}/>
          </Box>

          <TextField label="CPF" fullWidth onChange={(e) => setCpf(e.target.value)}/>

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={()=> onSubmit()}
              sx={{
                borderRadius: 3,
                px: 3,
                py: 1,
                fontWeight: 700,
              }}
            >
              Cadastrar passageiro
            </Button>
          </Box>
        </Stack>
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
          Lista de passageiros desta viagem
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Poltrona</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Nome</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>CPF</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>
                  Ações
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {passageiros?.map((passageiro: any) => (
                <TableRow key={passageiro.id} hover>
                  <TableCell>{passageiro.poltrona}</TableCell>
                  <TableCell>{passageiro.nome}</TableCell>
                  <TableCell>{passageiro.cpf}</TableCell>
                  <TableCell align="right">
                    <IconButton color="primary">
                      <EditIcon />
                    </IconButton>

                    <IconButton color="error">
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}