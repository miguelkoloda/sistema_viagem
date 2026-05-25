import { Module } from "@nestjs/common";
import { PrismaModule } from "./prisma/prisma.module";
import { ClienteModule } from "./cliente/cliente.module";
import { HotelModule } from "./hotel/hotel.module";
import { OnibusModule } from "./onibus/onibus.module";
import { PassageiroModule } from "./passageiro/passageiro.module";

@Module({
  imports: [PrismaModule, ClienteModule, HotelModule, OnibusModule, PassageiroModule],
})
export class AppModule {}
