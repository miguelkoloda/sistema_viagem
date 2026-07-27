import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class CadastroDto {
  @IsEmail({}, { message: "Informe um e-mail válido" })
  @MaxLength(150)
  email!: string;

  @IsString({ message: "A senha deve ser um texto" })
  @MinLength(8, { message: "A senha deve ter pelo menos 8 caracteres" })
  @MaxLength(128)
  senha!: string;
}
