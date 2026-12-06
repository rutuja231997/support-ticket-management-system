const express = require("express");

const authMiddleware = require("../middleware/auth.middleware");
const authorizeMiddleware = require("../middleware/authorize.middleware");

const adminController = require("../controllers/admin.controller");

const adminRouter = express.Router();

adminRouter.get(
  "/view-all-tickets",
  authMiddleware,
  authorizeMiddleware("admin"),
  adminController.viewAllTickets,
);

module.exports = adminRouter;
