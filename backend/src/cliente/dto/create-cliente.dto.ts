import { Type } from "class-transformer";
import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from "class-validator";

export enum TipoDocumento {
  CPF = "CPF",
  RG = "RG",
  CERTIDAO_NASCIMENTO = "CERTIDAO_NASCIMENTO",
}

export class CreateClienteDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nome!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  numeroDocumento!: string;

  @IsEnum(TipoDocumento)
  tipoDocumento!: TipoDocumento;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefone?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  cidadeId?: number;

  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  email?: string;

  @IsOptional()
  @IsDateString()
  dataNascimento?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  responsavelId?: number | null;
}
