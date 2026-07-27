import { Module } from "@nestjs/common";
import { ReportController } from "./report.controller";
import { ReportService } from "./report.service";
import { ViagemModule } from "../viagem/viagem.module";
import { PassageiroModule } from "../passageiro/passageiro.module";


@Module({
     imports: [
        ViagemModule,
        PassageiroModule
    ],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}
