import express from "express";
import { bookAppointment,getMyAppointments,getStaffAppointments,cancelAppointment} from "../controllers/appointmentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/book", protect, bookAppointment);
router.get("/my", protect, getMyAppointments);
router.get("/staff", protect, getStaffAppointments);
router.put("/:id/cancel", protect, cancelAppointment);


export default router;