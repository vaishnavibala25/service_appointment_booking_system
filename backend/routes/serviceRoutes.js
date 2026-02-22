import express from "express";
import {
  createService,
  getServices,
  updateService,
  deleteService,
  getServiceById
} from "../controllers/serviceController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("admin"),
  createService
);

router.get("/", getServices);

router.get(
  "/:id",
  getServiceById
);


router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateService
);

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteService
);

export default router;

