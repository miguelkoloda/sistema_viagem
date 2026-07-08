import { useNavigate } from "react-router-dom";
import { AuthService } from "../../features/auth/AuthService";
import { setAccessToken } from "../../features/auth/authStorage";
import { useState, type FormEvent } from "react";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import "./login.css";

export function LoginPage(){
    const navigate = useNavigate();
    
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");
    const [carregamento, setCarregamento] = useState(false);
    
    async function handleSubmit(e: FormEvent){
        e.preventDefault();

        setCarregamento(true);
        setErro("");

        try{
            const response = await AuthService.login({
                email,
                senha
            });

            setAccessToken(response.accessToken);
            navigate("/dashboard", {replace: true});
        }catch{
            setErro("Email ou Senha inválido");
        }finally{
            setCarregamento(false);
        }


    }

    return (
    <div className="login-page d-flex align-items-center min-vh-100">
      <Container>
        <Row className="justify-content-center">
          <Col xs={11} sm={8} md={6} lg={4}>
            <div className="text-center mb-4">
              <div className="login-icon mb-3">🧭</div>
              <h1 className="login-title">Bem-vindo de volta</h1>
              <p className="login-subtitle">Entre para continuar sua jornada</p>
            </div>

            <Card className="login-card border-0">
              <Card.Body className="p-4 p-sm-5">
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="email">
                    <Form.Label>E-mail</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="senha">
                    <Form.Label>Senha</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Senha"
                      value={senha}
                      onChange={(e) => setSenha(e.target.value)}
                      required
                      minLength={8}
                    />
                  </Form.Group>

                  {erro && (
                    <Alert variant="danger" className="py-2 small">
                      {erro}
                    </Alert>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-100 login-btn"
                    disabled={carregamento}
                  >
                    {carregamento ? "Entrando..." : "Entrar"}
                  </Button>
                </Form>
              </Card.Body>
            </Card>

            <p className="text-center mt-4 login-footer">
              Pronto para a próxima viagem?
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
}