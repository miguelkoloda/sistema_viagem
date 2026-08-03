import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { DashboardPage } from "../../pages/dashboard/page";
import { ViagensPage } from "../../pages/viagens/page";
import { ViagemDetalhesPage } from "../../pages/viagens/detalhes/page";
import { ViagemPassageirosPage } from "../../pages/viagens/passageiros/page";
import { HospedagemHotelPage } from "../../pages/viagens/hospedagem/page";
import { ClientesPage } from "../../pages/clientes/page";
import EditarClientePage from "../../pages/clientes/edit/page";
import { HoteisPage } from "../../pages/hoteis/page";
import { NovoHotelPage } from "../../pages/hoteis/new/page";
import { OnibusPage } from "../../pages/onibus/page";
import { LoginPage } from "../../pages/login/page";
import { ProtectedRoute } from "./ProtectedRoute";
import { NovaViagemPage } from "../../pages/viagens/new/page";
import { CreatePassageiroViagemPage } from "../../pages/viagens/passageiros/new/page";
import { DashboardLayout } from "../../shared/layouts/DashboardLayout";
import { RelatoriosPage } from "../../pages/relatorios/page";
import { CadastroPage } from "../../pages/cadastro/page";
import { FinanceiroViagemPage } from "../../pages/viagens/financeiro/page";
import { OperacaoViagemPage } from "../../pages/viagens/operacao/page";

export function AppRoutes() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/cadastro" element={<CadastroPage/>}/>

        <Route element={<ProtectedRoute/>}>
        <Route element={<DashboardLayout/>}>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        
        {/* Viagens */}
        <Route path="/viagens" element={< ViagensPage/>} />
        <Route path="/viagens/new" element={< NovaViagemPage/>} />
        <Route path="/viagens/:viagemId/passageiros" element={< ViagemPassageirosPage/>} />
        <Route path="/viagens/:viagemId/passageiros/new" element={< CreatePassageiroViagemPage/>} />
        <Route path="/viagens/:viagemId/detalhes" element={< ViagemDetalhesPage/>} />
        <Route path="/viagens/:viagemId/financeiro" element={<FinanceiroViagemPage />} />
        <Route path="/viagens/:viagemId/operacao" element={<OperacaoViagemPage />} />
        <Route path="/viagens/:viagemId/hoteis/:hotelId/hospedagem" element={<HospedagemHotelPage />} />
        
        {/* clientes */}
        <Route path="/clientes" element={< ClientesPage/>} />
        <Route path="/clientes/:id" element={< EditarClientePage/>} />

        {/* Hotel */}
        <Route path="/hotel" element={< HoteisPage/>} />
        <Route path="/hotel/new" element={< NovoHotelPage/>} />
        
        {/* Onibus */}
        <Route path="/onibus" element={< OnibusPage/>} />

        {/* Relatorios */}
        <Route path="/relatorios" element={<RelatoriosPage />} />
        </Route>
        </Route>

        <Route path="*" element={<h1>Página não encontrada</h1>} />
      </Routes>
    </HashRouter>
  );
}
