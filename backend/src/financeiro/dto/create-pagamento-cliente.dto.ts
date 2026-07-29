import { Type } from "class-transformer";
import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from "class-validator";

export class CreatePagamentoClienteDto {
  @Type(() => Number)
  @IsNumber()
  @Min(0.01)
  valor!: number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  tipo!: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  status?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  forma?: string;

  @IsOptional()
  @IsDateString()
  dataVencimento?: string;

  @IsOptional()
  @IsDateString()
  dataPagamento?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  observacao?: string;
}
