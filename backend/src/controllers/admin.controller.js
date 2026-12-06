const Ticket = require("../models/ticket.model");

const viewAllTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .populate("createdBy", "firstName lastName email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "All tickets fetched successfully",
      totalTickets: tickets.length,
      tickets,
    });
  } catch (err) {
    console.error("View all tickets error:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching tickets",
    });
  }
};

module.exports = { viewAllTickets };
