import { Body, Controller, Get, Post, Request } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { Public } from "./public.decorator";
import { CadastroDto } from "./dto/cadastro.dto";

type AuthenticatedRequest = {
  user: {
    sub: number;
    email: string;
  };
};

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post("login")
  login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }

  @Public()
  @Post("cadastro")
  cadastro(@Body() body: CadastroDto) {
    return this.authService.cadastro(body);
  }

  @Get("me")
  me(@Request() request: AuthenticatedRequest) {
    return request.user;
  }
}
