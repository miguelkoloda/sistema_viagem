import { Type } from "class-transformer";
import { IsNumber, Min } from "class-validator";

export class UpdateValorTotalClienteDto {
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  valorTotal!: number;
}
