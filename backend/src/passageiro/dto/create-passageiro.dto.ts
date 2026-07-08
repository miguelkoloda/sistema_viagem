import { Type } from "class-transformer";
import { IsBoolean, IsInt, IsOptional, Min } from "class-validator";

export class CreatePassageiroDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  viagemId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  onibusId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  clienteId!: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  numeroPoltrona?: number | null;

  @IsOptional()
  @IsBoolean()
  usaPoltrona?: boolean;
}
