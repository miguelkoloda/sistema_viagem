import { Type } from "class-transformer";
import { IsDate, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateViagemDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nome!: string;

  @Type(() => Date)
  @IsDate()
  dataSaida!: Date;

  @Type(() => Date)
  @IsDate()
  dataRetorno!: Date;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  destino!: string;
}
