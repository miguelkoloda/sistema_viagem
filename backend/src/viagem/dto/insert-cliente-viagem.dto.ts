import { Type } from "class-transformer";
import { IsBoolean, IsInt, IsOptional, Min } from "class-validator";

export class InsertPassageiroViagemDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  clienteId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  onibusId!: number;

  @IsBoolean()
  usaPoltrona!: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  numeroPoltrona?: number | null;
}
