import axios from "axios";
import { getAccessToken, removeAccessToken } from "../../features/auth/authStorage";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3002",
});

api.interceptors.request.use((config) => {
    const token = getAccessToken();

    if(token){
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) =>{
    if(
      error.response?.status === 401 && 
      !window.location.hash.endsWith('/login') &&
      !window.location.hash.endsWith('/cadastro')
    ){
      removeAccessToken();
      window.location.assign(`${import.meta.env.BASE_URL}#/login`);
    }

    return Promise.reject(error);
  }
)
