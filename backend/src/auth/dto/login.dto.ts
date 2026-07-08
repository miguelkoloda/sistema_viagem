import { IsEmail, IsString, MinLength } from "class-validator";

export class LoginDto {
  @IsEmail({}, { message: "Informe um e-mail válido" })
  email!: string;

  @IsString({ message: "A senha deve ser um texto" })
  @MinLength(8, { message: "A senha deve ter pelo menos 8 caracteres" })
  senha!: string;
}
