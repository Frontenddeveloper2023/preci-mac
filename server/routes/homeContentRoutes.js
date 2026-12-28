import { Router } from "express";
import {
  getHomeContent,
  getHomeSection,
  updateHomeSection,
  updateHomeContent,
} from "../controllers/homeContentController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Public routes
router.get("/", getHomeContent);
router.get("/:section", getHomeSection);

// Protected admin routes
router.put("/", requireAuth, updateHomeContent);
router.put("/:section", requireAuth, updateHomeSection);

export default router;

