import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DashboardPage } from "../../pages/dashboard/page";
import { ViagensPage } from "../../pages/viagens/page";
import { PassageirosDaViagemPage } from "../../pages/viagens/passageiros/page";
import { ClientesPage } from "../../pages/clientes/page";
import EditarClientePage from "../../pages/clientes/edit/page";
import { HoteisPage } from "../../pages/hoteis/page";
import { NovoHotelPage } from "../../pages/hoteis/new/page";
import { OnibusPage } from "../../pages/onibus/page";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        
        {/* Viagens */}
        <Route path="/viagens" element={< ViagensPage/>} />
        <Route path="/viagens/:viagemId/passageiros" element={< PassageirosDaViagemPage/>} />
        
        {/* clientes */}
        <Route path="/clientes" element={< ClientesPage/>} />
        <Route path="/clientes/:id" element={< EditarClientePage/>} />

        {/* Hotel */}
        <Route path="/hotel" element={< HoteisPage/>} />
        <Route path="/hotel/new" element={< NovoHotelPage/>} />
        
        {/* Onibus */}
        <Route path="/onibus" element={< OnibusPage/>} />

        <Route path="*" element={<h1>Página não encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  );
}