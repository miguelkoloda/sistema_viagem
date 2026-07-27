import { Module } from "@nestjs/common";
import { PassageiroController } from "./passageiro.controller";
import { PassageiroService } from "./passageiro.service";

@Module({
  controllers: [PassageiroController],
  providers: [PassageiroService],
  exports: [PassageiroService]
})
export class PassageiroModule {}
