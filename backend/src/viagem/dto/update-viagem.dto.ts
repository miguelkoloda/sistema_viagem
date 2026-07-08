import { Type } from "class-transformer";
import { IsDate, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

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
}
