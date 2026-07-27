import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as argon2 from "argon2";
import { PrismaService } from "../prisma/prisma.service";
import { LoginDto } from "./dto/login.dto";
import { CadastroDto } from "./dto/cadastro.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login({ email, senha }: LoginDto) {
    const emailNormalizado = email.trim().toLowerCase();
    const usuario = await this.prisma.usuario.findUnique({
      where: { email: emailNormalizado },
    });

    if (!usuario || !(await argon2.verify(usuario.senhaHash, senha))) {
      throw new UnauthorizedException("E-mail ou senha inválidos");
    }

    const accessToken = await this.jwtService.signAsync({
      sub: usuario.id,
      email: usuario.email,
    });

    return {
      accessToken,
      usuario: {
        id: usuario.id,
        email: usuario.email,
      },
    };
  }

  async cadastro({ email, senha }: CadastroDto) {
    const emailNormalizado = email.trim().toLowerCase();
    const existente = await this.prisma.usuario.findUnique({ where: { email: emailNormalizado } });
    if (existente) throw new ConflictException("Já existe uma conta com este e-mail");

    const usuario = await this.prisma.usuario.create({
      data: { email: emailNormalizado, senhaHash: await argon2.hash(senha) },
      select: { id: true, email: true },
    });
    const accessToken = await this.jwtService.signAsync({ sub: usuario.id, email: usuario.email });
    return { accessToken, usuario };
  }
}
