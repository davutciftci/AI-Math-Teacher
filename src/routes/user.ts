import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validationMiddleware.js";
import { UserSignupSchema, UserLoginSchema } from "../models/Users.js";
import {
    homeController,
    signupController,
    loginController,
    askController,
    profileController
} from "../controllers/user.js";

const router = Router();

router.get("/", homeController);

router.post("/signup", validate(UserSignupSchema), signupController);

router.post("/login", validate(UserLoginSchema), loginController);

router.post("/ask", authMiddleware, askController);

router.post("/profile", authMiddleware, profileController);

export default router;
