import { Type } from "class-transformer";
import { IsInt, Min } from "class-validator";

export class ViagemHotelDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  viagemId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  hotelId!: number;
}
