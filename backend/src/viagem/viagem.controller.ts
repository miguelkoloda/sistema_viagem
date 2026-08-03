import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ViagemService } from "./viagem.service";
import { CreateViagemDto } from "./dto/create-viagem.dto";
import { UpdateViagemDto } from "./dto/update-viagem.dto";
import { ViagemHotelDto } from "./dto/create-viagem-hotel.dto";
import { ViagemOnibusDto } from "./dto/create-viagem-onibus.dto";
import { InsertPassageiroViagemDto } from "./dto/insert-cliente-viagem.dto";
import { SaveHospedagemQuartosDto } from "./dto/save-hospedagem-quartos.dto";
import { UpdateEmbarqueDto } from "./dto/update-embarque.dto";
import { InsertPassageirosViagemDto } from "./dto/insert-passageiros-viagem.dto";

@Controller("viagem")
export class ViagemController {
    constructor(private readonly viagemService: ViagemService) { }

    @Get()
    getAll() {
        return this.viagemService.listar();
    }

    @Get("dashboard/pendencias")
    getPendenciasDashboard() {
        return this.viagemService.getPendenciasDashboard();
    }

    @Get(":id")
    getById(@Param('id', ParseIntPipe) id: number) {
        return this.viagemService.getById(id);
    }

    @Post()
    create(@Body() data: CreateViagemDto) {
        return this.viagemService.create(data);
    }

    @Put(":id")
    update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateViagemDto) {
        return this.viagemService.update(id, data);
    }

    @Delete(":id")
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.viagemService.remove(id);
    }

    @Get(":viagemId/hoteis")
    getHotel(@Param("viagemId", ParseIntPipe) viagemId: number) {
        return this.viagemService.getHotel(viagemId);
    }

    @Post(":viagemId/hoteis")
    createHotel(@Body() dto: ViagemHotelDto) {
        return this.viagemService.createHotel(dto);
    }

    @Delete(":viagemId/hoteis/:hotelId")
    removeHotel(
        @Param("viagemId", ParseIntPipe) viagemId: number,
        @Param("hotelId", ParseIntPipe) hotelId: number,
    ) {
        return this.viagemService.removeHotel(viagemId, hotelId);
    }

    @Get(":viagemId/onibus")
    getOnibus(@Param("viagemId", ParseIntPipe) viagemId: number) {
        return this.viagemService.getOnibus(viagemId);
    }

    @Post(":viagemId/onibus")
    createOnibus(@Body() dto: ViagemOnibusDto) {
        return this.viagemService.createOnibus(dto);
    }

    @Delete(":viagemId/onibus/:onibusId")
    removeOnibus(
        @Param("viagemId", ParseIntPipe) viagemId: number,
        @Param("onibusId", ParseIntPipe) onibusId: number,
    ) {
        return this.viagemService.removeOnibus(viagemId, onibusId);
    }

    @Get(":viagemId/passageiro")
    passageiroViagem(@Param("viagemId", ParseIntPipe) viagemId: number) {
        return this.viagemService.getPassageiro(viagemId);
    }

    @Post(":viagemId/passageiros")
    passageiroToViagem(
        @Param("viagemId", ParseIntPipe) viagemId: number,
        @Body() dto: InsertPassageiroViagemDto,
    ) {
        try{
            return this.viagemService.insertPassageiroToViagem(viagemId, dto);
        }catch(error){
            throw error;
        }
    }

    @Post(":viagemId/passageiros/lote")
    passageirosToViagemEmLote(
        @Param("viagemId", ParseIntPipe) viagemId: number,
        @Body() dto: InsertPassageirosViagemDto,
    ) {
        return this.viagemService.insertPassageirosToViagem(viagemId, dto.passageiros);
    }

    @Put(":viagemId/passageiros/:clienteId/embarque")
    updateEmbarque(
        @Param("viagemId", ParseIntPipe) viagemId: number,
        @Param("clienteId", ParseIntPipe) clienteId: number,
        @Body() dto: UpdateEmbarqueDto,
    ) {
        return this.viagemService.updateEmbarque(viagemId, clienteId, dto.status);
    }

    @Get(":viagemId/hoteis/:hotelId/hospedagens")
    getHospedagemHotel(
        @Param("viagemId", ParseIntPipe) viagemId: number,
        @Param("hotelId", ParseIntPipe) hotelId: number,
    ) {
        return this.viagemService.getHospedagemHotel(viagemId, hotelId);
    }

    @Post(":viagemId/hoteis/:hotelId/hospedagens")
    saveHospedagemHotel(
        @Param("viagemId", ParseIntPipe) viagemId: number,
        @Param("hotelId", ParseIntPipe) hotelId: number,
        @Body() dto: SaveHospedagemQuartosDto,
    ) {
        return this.viagemService.saveHospedagemHotel(viagemId, hotelId, dto);
    }
}
