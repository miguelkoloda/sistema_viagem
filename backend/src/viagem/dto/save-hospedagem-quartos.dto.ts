import { Type } from "class-transformer";
import {
  IsArray,
  IsInt,
  IsString,
  Max,
  Min,
  ValidateNested,
} from "class-validator";

export class SaveHospedagemQuartoDto {
  @IsString()
  numero!: string;

  @IsInt()
  @Min(2)
  @Max(5)
  capacidade!: number;

  @IsArray()
  @IsInt({ each: true })
  clienteIds!: number[];
}

export class SaveHospedagemQuartosDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SaveHospedagemQuartoDto)
  quartos!: SaveHospedagemQuartoDto[];
}