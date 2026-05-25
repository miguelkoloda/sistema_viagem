import { Router } from "express";
import { onibusController } from "../controllers/onibusController";
const router = Router();

router.get("/", onibusController.getAll);
router.get("/:id", onibusController.getById);
router.post("/", onibusController.create);
router.put("/:id", onibusController.update);
router.delete("/:id", onibusController.remove);

export default router;