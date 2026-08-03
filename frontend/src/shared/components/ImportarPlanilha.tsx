import { useState } from "react";
import {
  Button,
  Stack,
  Typography,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { useCliente } from "../../features/hooks/useCliente";

function isSpreadsheetFile(value: unknown): value is File {
  if (!(value instanceof File)) {
    return false;
  }

  const extensaoValida = /\.(xlsx|xls)$/i.test(value.name);

  const tiposValidos = [
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-excel",
  ];

  const tipoValido =
    tiposValidos.includes(value.type) ||
    value.type === "";

  return extensaoValida && tipoValido;
}

export function ImportarPlanilha() {
  const [arquivo, setArquivo] = useState<File | null>(null);

  const { mutationCargaCliente } = useCliente();

  function handleSelecionarArquivo(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const arquivoSelecionado = event.target.files?.[0];

    if (!isSpreadsheetFile(arquivoSelecionado)) {
      setArquivo(null);
      alert("Selecione um arquivo XLSX ou XLS válido.");

      event.target.value = "";
      return;
    }

    setArquivo(arquivoSelecionado);

    event.target.value = "";
  }

  async function handleImportar() {
    if (!arquivo) {
      return;
    }

    try {
      await mutationCargaCliente.mutateAsync(arquivo);

      setArquivo(null);
    } catch (error) {
      console.error("Erro ao importar planilha:", error);
    }
  }

  return (
    <Stack
    sx={{direction: "row", alignItems:"center", flexWrap: "wrap"}}
      spacing={2}
    >
      <Button
        component="label"
        variant="outlined"
        startIcon={<UploadFileIcon />}
        disabled={mutationCargaCliente.isPending}
      >
        Selecionar planilha

        <input
          hidden
          type="file"
          accept=".xlsx,.xls"
          onChange={handleSelecionarArquivo}
        />
      </Button>

      {arquivo && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            maxWidth: 250,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {arquivo.name}
        </Typography>
      )}

      <Button
        variant="contained"
        onClick={handleImportar}
        disabled={!arquivo || mutationCargaCliente.isPending}
      >
        {mutationCargaCliente.isPending
          ? "Importando..."
          : "Importar"}
      </Button>
    </Stack>
  );
}