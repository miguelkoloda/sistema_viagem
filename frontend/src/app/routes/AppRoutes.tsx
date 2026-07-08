import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DashboardPage } from "../../pages/dashboard/page";
import { ViagensPage } from "../../pages/viagens/page";
import { ViagemDetalhesPage } from "../../pages/viagens/detalhes/page";
import { ViagemPassageirosPage } from "../../pages/viagens/passageiros/page";
import { ClientesPage } from "../../pages/clientes/page";
import EditarClientePage from "../../pages/clientes/edit/page";
import { HoteisPage } from "../../pages/hoteis/page";
import { NovoHotelPage } from "../../pages/hoteis/new/page";
import { OnibusPage } from "../../pages/onibus/page";
import { LoginPage } from "../../pages/login/Page";
import { ProtectedRoute } from "./ProtectedRoute";
import { NovaViagemPage } from "../../pages/viagens/new/page";
import { CreatePassageiroViagemPage } from "../../pages/viagens/passageiros/new/page";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage/>}/>

        <Route element={<ProtectedRoute/>}>
        
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        
        {/* Viagens */}
        <Route path="/viagens" element={< ViagensPage/>} />
        <Route path="/viagens/new" element={< NovaViagemPage/>} />
        <Route path="/viagens/:viagemId/passageiros" element={< ViagemPassageirosPage/>} />
        <Route path="/viagens/:viagemId/passageiros/new" element={< CreatePassageiroViagemPage/>} />
        <Route path="/viagens/:viagemId/detalhes" element={< ViagemDetalhesPage/>} />
        
        {/* clientes */}
        <Route path="/clientes" element={< ClientesPage/>} />
        <Route path="/clientes/:id" element={< EditarClientePage/>} />

        {/* Hotel */}
        <Route path="/hotel" element={< HoteisPage/>} />
        <Route path="/hotel/new" element={< NovoHotelPage/>} />
        
        {/* Onibus */}
        <Route path="/onibus" element={< OnibusPage/>} />
        </Route>

        <Route path="*" element={<h1>Página não encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  );
}