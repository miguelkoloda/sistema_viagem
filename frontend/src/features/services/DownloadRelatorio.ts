import { api } from "../../shared/utils/axios";

export async function baixarRelatorioPassageiros(viagemId: number, nomeArquivo?: string) {
  const response = await api.get(
    `/reports/viagem/${viagemId}/passageiros/pdf`,
    {
      responseType: "blob",
    }
  );

  const file = new Blob([response.data], {
    type: "application/pdf",
  });

  const url = window.URL.createObjectURL(file);

  const link = document.createElement("a");

  link.href = url;
  link.download = nomeArquivo || `passageiros-viagem-${viagemId}.pdf`;

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.URL.revokeObjectURL(url);
}

export async function baixarRelatorioPoltronas(viagemId: number, nomeArquivo?: string) {
  const response = await api.get(`/reports/viagem/${viagemId}/poltronas/pdf`, { responseType: "blob" });
  if (!response.data || response.data.size === 0) throw new Error("O servidor retornou um relatório vazio.");
  const file = new Blob([response.data], { type: "application/pdf" });
  const url = window.URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = nomeArquivo || `poltronas-viagem-${viagemId}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

export async function baixarReciboPassageiro(
  viagemId: number,
  clienteId: number,
  nomeArquivo?: string,
) {
  const response = await api.get(
    `/reports/recibo/${viagemId}/${clienteId}`,
    {
      responseType: "blob",
    }
  );

  if (!response.data || response.data.size === 0) {
    throw new Error("O servidor retornou um recibo vazio.");
  }

  const file = new Blob([response.data], {
    type: "application/pdf",
  });

  const url = window.URL.createObjectURL(file);

  const link = document.createElement("a");

  link.href = url;
  link.download = nomeArquivo || `recibo-${viagemId}-${clienteId}.pdf`;

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.URL.revokeObjectURL(url);
}
