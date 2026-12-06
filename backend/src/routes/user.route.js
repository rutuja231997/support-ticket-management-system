const express = require("express");

const userController = require("../controllers/user.controller");

const authMiddleware = require("../middleware/auth.middleware");
const authorizeMiddleware = require("../middleware/authorize.middleware");
const validate = require("../middleware/validate.middleware");

const {
  createTicketSchema,
  updateTicketSchema,
} = require("../validators/ticket.validator");

const userRouter = express.Router();

userRouter.post(
  "/create-ticket",
  authMiddleware,
  authorizeMiddleware("user"),
  validate(createTicketSchema),
  userController.createTicket,
);

userRouter.get(
  "/view-all-tickets",
  authMiddleware,
  authorizeMiddleware("user"),
  userController.getMyTickets,
);

userRouter.get(
  "/ticket/:ticketId",
  authMiddleware,
  authorizeMiddleware("user"),
  userController.getTicketById,
);

userRouter.patch(
  "/update-ticket/:ticketId",
  authMiddleware,
  authorizeMiddleware("user"),
  validate(updateTicketSchema),
  userController.updateTicket,
);

userRouter.delete(
  "/delete-ticket/:ticketId",
  authMiddleware,
  authorizeMiddleware("user"),
  userController.deleteTicket,
);

module.exports = userRouter;
