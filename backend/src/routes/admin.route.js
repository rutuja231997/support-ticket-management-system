const express = require("express");

const authMiddleware = require("../middleware/auth.middleware");
const authorizeMiddleware = require("../middleware/authorize.middleware");
const validate = require("../middleware/validate.middleware");

const adminController = require("../controllers/admin.controller");

const { updateTicketStatusSchema } = require("../validators/ticket.validator");

const adminRouter = express.Router();

adminRouter.get(
  "/tickets",
  authMiddleware,
  authorizeMiddleware("admin"),
  adminController.filterTickets,
);

adminRouter.patch(
  "/update-ticket/:ticketId",
  authMiddleware,
  authorizeMiddleware("admin"),
  validate(updateTicketStatusSchema),
  adminController.updateTicketStatus,
);

module.exports = adminRouter;
