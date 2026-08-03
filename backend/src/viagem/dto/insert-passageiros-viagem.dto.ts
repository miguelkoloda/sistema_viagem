import { Type } from "class-transformer";
import { ArrayMinSize, ValidateNested } from "class-validator";
import { InsertPassageiroViagemDto } from "./insert-cliente-viagem.dto";

export class InsertPassageirosViagemDto {
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => InsertPassageiroViagemDto)
  passageiros!: InsertPassageiroViagemDto[];
}
