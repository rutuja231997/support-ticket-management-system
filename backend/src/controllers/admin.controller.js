const Ticket = require("../models/ticket.model");

// filter tickets by status or priority and title
const filterTickets = async (req, res) => {
  try {
    // 1. Extract query parameters
    const { status, priority, search } = req.query;

    // 2. Pagination
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit, 10) || 10),
    );

    const skip = (page - 1) * limit;

    // 3. Build MongoDB filter dynamically
    const filter = {};

    // 4. Validate and apply status filter
    const allowedStatuses = ["open", "in-progress", "resolved"];

    if (status) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status value",
        });
      }

      filter.status = status;
    }

    // 5. Validate and apply priority filter
    const allowedPriorities = ["low", "medium", "high"];

    if (priority) {
      if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: "Invalid priority value",
        });
      }

      filter.priority = priority;
    }

    // 6. Search tickets by title (case-insensitive)
    if (search && search.trim()) {
      const escapedSearch = search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.title = {
        $regex: escapedSearch,
        $options: "i",
      };
    }

    // 7. Fetch tickets and total count in parallel
    const [tickets, totalTickets] = await Promise.all([
      Ticket.find(filter)
        .populate("createdBy", "firstName lastName email")
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit),

      Ticket.countDocuments(filter),
    ]);

    // 8. Calculate pagination details
    const totalPages = Math.ceil(totalTickets / limit);

    // 9. Send response
    return res.status(200).json({
      success: true,
      message: "Tickets fetched successfully",

      pagination: {
        currentPage: page,
        limit,
        totalTickets,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },

      tickets,
    });
  } catch (error) {
    console.error("Error filtering tickets:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// update ticket
const updateTicketStatus = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { status } = req.body;

    // Update ticket status
    const updatedTicket = await Ticket.findByIdAndUpdate(
      ticketId,
      { $set: { status } },
      {
        new: true,
        runValidators: true,
      },
    );

    // Check whether ticket exists
    if (!updatedTicket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ticket status updated successfully",
      ticket: updatedTicket,
    });
  } catch (error) {
    console.error("Error updating ticket status:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { filterTickets, updateTicketStatus };
