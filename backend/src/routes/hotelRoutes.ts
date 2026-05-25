import { Router } from "express";
import { hotelController } from "../controllers/hotelController";
const router = Router();

router.get("/", hotelController.getAll);
router.get("/:id", hotelController.getById);
router.post("/", hotelController.create);
router.put("/:id", hotelController.update);
router.delete("/:id", hotelController.remove);

export default router;