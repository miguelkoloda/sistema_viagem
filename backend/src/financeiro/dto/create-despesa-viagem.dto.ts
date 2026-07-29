import { Type } from "class-transformer";
import {
  IsDateString,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from "class-validator";

export class CreateDespesaViagemDto {
  @IsString()
  @MaxLength(50)
  categoria!: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  hotelId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  onibusId?: number;

  @IsString()
  @MaxLength(150)
  descricao!: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  valorTotal!: number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  status?: string;

  @IsOptional()
  @IsDateString()
  dataVencimento?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  observacao?: string;
}
