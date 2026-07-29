import { IsDateString, IsOptional, IsString, MaxLength } from "class-validator";

export class ListarDespesasFiltrosDto {
  @IsOptional()
  @IsString()
  @MaxLength(150)
  busca?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  categoria?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  situacao?: string;

  @IsOptional()
  @IsDateString()
  vencimentoInicio?: string;

  @IsOptional()
  @IsDateString()
  vencimentoFim?: string;
}
