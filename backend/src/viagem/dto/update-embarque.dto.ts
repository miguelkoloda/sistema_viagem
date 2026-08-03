import { IsIn } from "class-validator";

export class UpdateEmbarqueDto {
  @IsIn(["PENDENTE", "CONFIRMADO", "EMBARCADO", "AUSENTE", "CANCELADO"])
  status!: string;
}
