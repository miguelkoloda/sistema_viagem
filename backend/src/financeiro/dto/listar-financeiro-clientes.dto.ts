import {
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from "class-validator";

export class ListarFinanceiroClientesDto {
  @IsOptional()
  @IsString()
  @MaxLength(150)
  busca?: string;

  @IsOptional()
  @IsIn(["TODOS", "QUITADO", "PENDENTE", "VENCIDO", "SEM_VALOR"])
  situacao?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  forma?: string;

  @IsOptional()
  @IsDateString()
  vencimentoInicio?: string;

  @IsOptional()
  @IsDateString()
  vencimentoFim?: string;
}
