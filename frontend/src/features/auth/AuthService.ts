import { api } from "../../shared/utils/axios";

type LoginData = {
    email: string;
    senha: string;
}

type LoginResponse = {
    accessToken: string;
    usuario: {
        id: number;
        email: string;
    };
};

async function login(data: LoginData) : Promise<LoginResponse> {
    const response = await api.post("/auth/login", data);
    return response.data; 
}

async function me(){
    const response = await api.get('/auth/me');
    return response.data;
}

export const AuthService = {
    login, 
    me
}