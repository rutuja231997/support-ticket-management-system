const express = require("express");

const authController = require("../controllers/auth.controller");

const authMiddleware = require("../middleware/auth.middleware");

const validate = require("../middleware/validate.middleware");

const { signupSchema, loginSchema } = require("../validators/auth.validator");

const authRouter = express.Router();

authRouter.post("/signup", validate(signupSchema), authController.signup);

authRouter.post("/login", validate(loginSchema), authController.login);

authRouter.post("/logout", authController.logout);

authRouter.get("/profile", authMiddleware, authController.getProfile);

module.exports = authRouter;
