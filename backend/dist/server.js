"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const passageiroRoutes_1 = __importDefault(require("./routes/passageiroRoutes"));
const clienteRoutes_1 = __importDefault(require("./routes/clienteRoutes"));
const hotelRoutes_1 = __importDefault(require("./routes/hotelRoutes"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const port = 3002;
app.use((0, cors_1.default)({
    origin: "http://localhost:5173",
}));
app.use(express_1.default.json());
app.use("/passageiros", passageiroRoutes_1.default);
app.use("/clientes", clienteRoutes_1.default);
app.use("/hotel", hotelRoutes_1.default);
app.listen(port, () => console.log("Servidor rodando!"));
