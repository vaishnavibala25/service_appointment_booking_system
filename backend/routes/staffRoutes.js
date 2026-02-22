import express from "express";
import { 
  createStaff,
  assignServiceToStaff,
  getStaffServices
} from "../controllers/staffController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize} from "../middleware/roleMiddleware.js";

const router = express.Router();

// ✅ Admin creates staff
router.post(
  "/",
  protect,
  authorize("admin"),
  createStaff
);

// ✅ Assign service to staff
router.post(
  "/assign-service",
  protect,
  authorize("admin"),
  assignServiceToStaff
);

// ✅ Get services assigned to staff
router.get(
  "/:staffId/services",
  protect,
  getStaffServices
);

export default router;