import { Router } from "express";
import * as passageiroController from "../controllers/passageiroController";

const router = Router();

router.get("/", passageiroController.listar);
router.post("/", passageiroController.criar);

export default router;
