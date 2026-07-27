import { Type } from "class-transformer";
import { IsInt, IsOptional, IsString, MaxLength, Min } from "class-validator";

export class CreateOnibusDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  nome?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  modelo?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  capacidade!: number;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  imagem?: string;
}
