import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utils/axiosInstance";

// Fetch all tickets with filters and pagination
export const fetchAllTickets = createAsyncThunk(
  "admin/fetchAllTickets",
  async (
    { page = 1, limit = 10, status = "", priority = "", search = "" } = {},
    { rejectWithValue },
  ) => {
    try {
      const response = await axiosInstance.get("/admin/tickets", {
        params: {
          page,
          limit,
          ...(status && { status }),
          ...(priority && { priority }),
          ...(search.trim() && { search: search.trim() }),
        },
      });
      console.log(response.data);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch tickets",
      );
    }
  },
);

// Update ticket status
export const updateTicketStatus = createAsyncThunk(
  "admin/updateTicketStatus",
  async ({ ticketId, status }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/admin/update-ticket/${ticketId}`,
        { status },
      );
      console.log(response.data);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update ticket status",
      );
    }
  },
);

// Initial state
const initialState = {
  tickets: [],

  pagination: {
    currentPage: 1,
    limit: 10,
    totalTickets: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  },

  loading: false,
  updating: false,
  error: null,
  success: false,
};

// Admin slice
const adminSlice = createSlice({
  name: "admin",
  initialState,

  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    },

    clearAdminSuccess: (state) => {
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch all tickets
      .addCase(fetchAllTickets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllTickets.fulfilled, (state, action) => {
        state.loading = false;
        state.tickets = action.payload.tickets;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchAllTickets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update ticket status
      .addCase(updateTicketStatus.pending, (state) => {
        state.updating = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateTicketStatus.fulfilled, (state, action) => {
        state.updating = false;
        state.success = true;

        const updatedTicket = action.payload.ticket;

        state.tickets = state.tickets.map((ticket) =>
          ticket._id === updatedTicket._id ? updatedTicket : ticket,
        );
      })
      .addCase(updateTicketStatus.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload;
      });
  },
});

export const { clearAdminError, clearAdminSuccess } = adminSlice.actions;

export default adminSlice.reducer;
