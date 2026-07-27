import React from "react";
import ReactDOM from "react-dom/client";
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { toast, ToastContainer } from 'react-toastify'; 
import { App } from "./app/App";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css"; 
import "./app/index.css";

const handleGlobalError = (error: any) => {
  const status = error?.response?.status;
  const mensagem = error?.response?.data?.message || 'Ocorreu um erro inesperado.';

  if (status === 409) {
    toast.error(`Conflito: ${mensagem}`);
  } else if (status === 401) {
    toast.warning('Sessão expirada. Faça login novamente.');
  } else if (status >= 500) {
    toast.error('Erro no servidor. Tente novamente mais tarde.');
  }
};

const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onError: (error) => handleGlobalError(error),
  }),
  queryCache: new QueryCache({
    onError: (error) => handleGlobalError(error),
  }),
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      
      <ToastContainer position="top-right" autoClose={4000} theme="colored" />

      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);
