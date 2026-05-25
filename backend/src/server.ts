import express from "express";
import passageiroRoutes from "./routes/passageiroRoutes";
import clienteRoutes from "./routes/clienteRoutes";
import hotelRoutes from "./routes/hotelRoutes";
import onibusRoutes from "./routes/onibusRoutes";
import cors from "cors";

const app = express();
const port = 3002;

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());
app.use("/passageiros", passageiroRoutes);
app.use("/clientes", clienteRoutes);
app.use("/hotel", hotelRoutes);
app.use("/onibus", onibusRoutes);

app.listen(port, () => console.log("Servidor rodando!"));
