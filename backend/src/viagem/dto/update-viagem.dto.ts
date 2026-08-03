import { Type } from "class-transformer";
import { IsDate, IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateViagemDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nome?: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dataSaida?: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dataRetorno?: Date;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  destino?: string;

  @IsOptional() @IsIn(["PLANEJAMENTO", "CONFIRMADA", "EM_ANDAMENTO", "CONCLUIDA", "CANCELADA"])
  status?: string;
  @IsOptional() @IsString() @MaxLength(255) localEmbarque?: string;
  @IsOptional() @Type(() => Date) @IsDate() horarioEmbarque?: Date;
  @IsOptional() @IsString() @MaxLength(150) coordenadorNome?: string;
  @IsOptional() @IsString() @MaxLength(20) coordenadorTelefone?: string;
  @IsOptional() @IsString() pontosParada?: string;
  @IsOptional() @IsString() observacoes?: string;
}
