import { useState } from "react";
import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import AddIcon from "@mui/icons-material/Add";

import { ConfirmDialog } from "../../shared/components/ConfirmDialog";
import { useOnibus, useGetOnibus } from "../../features/hooks/useOnibus";
import { AdminPage, PageHeader, SectionCard } from "../../shared/components/AdminPage";
import OnibusCard from "../../shared/components/OnibusCard";

type OnibusForm = {
  nome: string;
  modelo: string;
  capacidade: number;
  imagem: string;
};

type Onibus = {
  id: number;
  nome?: string | null;
  modelo?: string | null;
  capacidade: number;
};

export function OnibusPage() {
  const { mutationCreateOnibus, mutationRemoveOnibus } = useOnibus();

  const [dados, setDados] = useState<OnibusForm>({
    nome: "",
    modelo: "",
    capacidade: 0,
    imagem: ""
  });

  const [onibusSelecionado, setOnibusSelecionado] = useState<Onibus | null>(null);
  const { data: onibus, isLoading, isError } = useGetOnibus({});

  function abrirConfirmacao(onibus: Onibus) {
    setOnibusSelecionado(onibus);
  }

  function fecharConfirmacao() {
    setOnibusSelecionado(null);
  }

  async function confirmarDelete() {
    if (!onibusSelecionado) return;
    await mutationRemoveOnibus.mutateAsync(onibusSelecionado.id);
    fecharConfirmacao();
  }

  function limparFormulario() {
    setDados({ nome: "", modelo: "", capacidade: 0, imagem: "" });
  }

  async function onSubmit() {
    if (dados.capacidade <= 0) {
      return window.alert("A capacidade precisa ser maior que zero!");
    }

    await mutationCreateOnibus.mutateAsync({
      nome: dados.nome || undefined,
      modelo: dados.modelo || undefined,
      capacidade: dados.capacidade,
      imagem: dados.imagem
    });

    limparFormulario();
  }

  return (
    <>
      <AdminPage>
        <PageHeader
          title="Ônibus"
          description="Cadastre a frota e veja rapidamente a capacidade de cada veículo."
          icon={<DirectionsBusIcon />}
        />

        <SectionCard
          title="Novo ônibus"
          description="Informe um nome fácil de reconhecer e a capacidade total de passageiros."
        >
          <Stack spacing={2}>
            <TextField
              label="Nome do ônibus"
              fullWidth
              value={dados.nome}
              placeholder="Ex: Ônibus 1, ônibus azul, micro-ônibus"
              onChange={(e) => setDados((prev) => ({ ...prev, nome: e.target.value }))}
            />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                label="Modelo"
                fullWidth
                value={dados.modelo}
                placeholder="Ex: Mercedes, Marcopolo, Volare"
                onChange={(e) => setDados((prev) => ({ ...prev, modelo: e.target.value }))}
              />

              <TextField
                label="Capacidade"
                type="number"
                fullWidth
                required
                value={dados.capacidade || ""}
                onChange={(e) =>
                  setDados((prev) => ({ ...prev, capacidade: Number(e.target.value) }))
                }
              />

            </Box>

            <TextField
              label="Imagem do ônibus"
              fullWidth
              value={dados.imagem}
              onChange={(e) => setDados((prev) => ({ ...prev, imagem: e.target.value }))}
            />
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                disabled={mutationCreateOnibus.isPending}
                onClick={onSubmit}
                sx={{ borderRadius: 2, minHeight: 48 }}
              >
                {mutationCreateOnibus.isPending ? "Cadastrando..." : "Cadastrar ônibus"}
              </Button>
            </Box>
          </Stack>
        </SectionCard>

        <SectionCard

          title="Ônibus cadastrados"
          description={`${onibus?.length ?? 0} registro(s) encontrado(s).`}
        >
          {isLoading && <Typography color="text.secondary">Carregando ônibus...</Typography>}

          {isError && (
            <Typography color="error" sx={{ fontWeight: 700 }}>
              Erro ao carregar ônibus.
            </Typography>
          )}

          {!isLoading && !isError && !onibus?.length && (
            <Typography color="text.secondary">Nenhum ônibus cadastrado.</Typography>
          )}

          <Box sx={{display: "flex", flexDirection: "row", flexWrap: "wrap", gap: 2}}>
            {!isLoading && !isError && !!onibus?.length &&
              onibus.map((e) => (
                <Box 
                key={e.id}
                sx={{
                  width: { xs: "100%", sm: "calc(50% - 16px)", md: "calc(25% - 16px)" }
                }}
                >
                <OnibusCard
                  id={e.id}
                  nome={e.nome}
                  capacidade={e.capacidade}
                  modelo={e.modelo}
                  imagem={e.imagem}
                  onDeleteClick={abrirConfirmacao}
                  />
                  </Box>
              ))
            }
          </Box>
        </SectionCard>
      </AdminPage>

      <ConfirmDialog
        open={!!onibusSelecionado}
        title="Excluir ônibus"
        description={
          onibusSelecionado
            ? `Tem certeza que deseja excluir "${onibusSelecionado.nome || `Ônibus #${onibusSelecionado.id}`}"? Essa ação não pode ser desfeita.`
            : ""
        }
        confirmText="Excluir"
        cancelText="Cancelar"
        loading={mutationRemoveOnibus.isPending}
        onClose={fecharConfirmacao}
        onConfirm={confirmarDelete}
      />
    </>
  );
}
