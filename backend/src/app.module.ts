import { Module } from "@nestjs/common";
import { PrismaModule } from "./prisma/prisma.module";
import { ClienteModule } from "./cliente/cliente.module";
import { HotelModule } from "./hotel/hotel.module";
import { OnibusModule } from "./onibus/onibus.module";
import { PassageiroModule } from "./passageiro/passageiro.module";
import { AuthModule } from "./auth/auth.module";
import { ConfigModule } from "@nestjs/config";
import { ViagemModule } from "./viagem/viagem.module";
import { ReportModule } from "./report/report.module";
import { FinanceiroModule } from "./financeiro/financeiro.module";
import { CidadeModule } from "./cidade/cidade.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    ClienteModule,
    HotelModule,
    OnibusModule,
    PassageiroModule,
    ViagemModule,
    AuthModule,
    ReportModule,
    FinanceiroModule,
    CidadeModule
  ],
})
export class AppModule {}
