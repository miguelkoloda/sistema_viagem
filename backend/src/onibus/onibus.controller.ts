import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from "@nestjs/common";
import { OnibusService } from "./onibus.service";
import { CreateOnibusDto } from "./dto/create-onibus.dto";
import { UpdateOnibusDto } from "./dto/update-onibus.dto";

@Controller("onibus")
export class OnibusController {
  constructor(private readonly onibusService: OnibusService) {}

  @Get()
  getAll() {
    return this.onibusService.getAll();
  }

  @Get(":id")
  getById(@Param("id", ParseIntPipe) id: number) {
    return this.onibusService.getById(id);
  }

  @Post()
  create(@Body() body: CreateOnibusDto) {
    return this.onibusService.create(body);
  }

  @Put(":id")
  update(@Param("id", ParseIntPipe) id: number, @Body() body: UpdateOnibusDto) {
    return this.onibusService.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.onibusService.remove(id);
  }
}
