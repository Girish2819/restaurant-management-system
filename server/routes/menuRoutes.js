import express from "express";
import {
  getMenuItems,
  createMenuItem,
  deleteMenuItem,
  updateMenuItem,
} from "../controllers/menuController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Menu browsing is public; changes remain restricted to authenticated admins.
router.get("/", getMenuItems);
router.post("/", protect, authorize("admin"), createMenuItem);
router.put("/:id", protect, authorize("admin"), updateMenuItem);
router.delete("/:id", protect, authorize("admin"), deleteMenuItem);

export default router;
