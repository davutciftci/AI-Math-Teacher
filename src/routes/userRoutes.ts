import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
    homeController,
    signupController,
    loginController,
    askController,
    profileController
} from "../controllers/useControllers.js";

const router = Router();


router.get("/", homeController);
router.post("/signup", signupController);
router.post("/login", loginController);


router.post("/ask", authMiddleware, askController);
router.post("/profile", authMiddleware, profileController);

export default router;
