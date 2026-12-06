const Ticket = require("../models/ticket.model");

// create a new ticket
const createTicket = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    // Create a new ticket
    const newTicket = new Ticket({
      title,
      description,
      priority,
      createdBy: req.user._id,
    });

    // Save ticket in database
    await newTicket.save();

    return res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      ticket: newTicket,
    });
  } catch (err) {
    console.error("Create ticket error:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error while creating ticket",
    });
  }
};

// view all my tickets
const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({
      createdBy: req.user._id,
    })
      .populate("createdBy", "firstName lastName email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Your tickets fetched successfully",
      totalTickets: tickets.length,
      tickets,
    });
  } catch (err) {
    console.error("Get my tickets error:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching your tickets",
    });
  }
};

// get my ticket by id
const getTicketById = async (req, res) => {
  try {
    const { ticketId } = req.params;

    // Find ticket belonging to the logged-in user
    const ticket = await Ticket.findOne({
      _id: ticketId,
      createdBy: req.user._id,
    }).populate("createdBy", "firstName lastName email");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ticket details fetched successfully",
      ticket,
    });
  } catch (err) {
    console.error("Get ticket details error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching ticket details",
    });
  }
};

// edit or update a ticket
const updateTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { title, description, priority } = req.body;

    const updatedTicket = await Ticket.findOneAndUpdate(
      {
        _id: ticketId,
        createdBy: req.user._id,
        status: "open",
      },
      {
        $set: {
          title,
          description,
          priority,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedTicket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found or cannot be edited",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      ticket: updatedTicket,
    });
  } catch (err) {
    console.error("Update ticket error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    if (err.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket data",
        errors: Object.values(err.errors).map((error) => error.message),
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error while updating ticket",
    });
  }
};

// delete a ticket
const deleteTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const deletedTicket = await Ticket.findOneAndDelete({
      _id: ticketId,
      createdBy: req.user._id,
      status: "open",
    });

    if (!deletedTicket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found or cannot be deleted",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ticket deleted successfully",
      ticket: deletedTicket,
    });
  } catch (err) {
    console.error("Delete ticket error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error while deleting ticket",
    });
  }
};

module.exports = {
  createTicket,
  getMyTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
};
