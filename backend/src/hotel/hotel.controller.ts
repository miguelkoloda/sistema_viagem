import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from "@nestjs/common";
import { HotelService } from "./hotel.service";
import { CreateHotelDto } from "./dto/create-hotel.dto";
import { UpdateHotelDto } from "./dto/update-hotel.dto";

@Controller("hotel")
export class HotelController {
  constructor(@Inject(HotelService) private readonly hotelService: HotelService) {}

  @Get()
  getAll() {
    return this.hotelService.getAll();
  }

  @Get(":id")
  getById(@Param("id", ParseIntPipe) id: number) {
    return this.hotelService.getById(id);
  }

  @Post()
  create(@Body() body: CreateHotelDto) {
    return this.hotelService.create(body);
  }

  @Put(":id")
  update(@Param("id", ParseIntPipe) id: number, @Body() body: UpdateHotelDto) {
    return this.hotelService.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.hotelService.remove(id);
  }
}
