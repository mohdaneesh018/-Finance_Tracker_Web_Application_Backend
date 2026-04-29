import express from "express";
import { signup, signin, forgotPassword, verifyOtp, changePassword, sendSignupOtp } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/signin", signin);
router.post("/forgot-password", forgotPassword);
router.post("/verify-otp", verifyOtp);
router.post("/send-signup-otp", sendSignupOtp);
router.post("/change-password", authMiddleware, changePassword);

export default router;