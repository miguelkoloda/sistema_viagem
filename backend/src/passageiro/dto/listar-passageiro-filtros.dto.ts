import { Type } from "class-transformer";
import { IsInt, IsOptional, Min } from "class-validator";

export class ListarPassageiroFiltrosDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  viagemId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  onibusId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  clienteId?: number;
}
