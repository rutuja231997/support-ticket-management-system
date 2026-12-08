import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axiosInstance from "../../utils/axiosInstance";

// fetch the logged-in user's tickets
export const fetchMyTickets = createAsyncThunk(
  "user/fetchMyTickets",
  async ({ page = 1, limit = 5, status } = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/user/view-all-tickets", {
        params: { page, limit, ...(status && { status }) },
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

// fetch an individual ticket
export const fetchTicketById = createAsyncThunk(
  "user/fetchTicketById",
  async (ticketId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/user/ticket/${ticketId}`);
      console.log(response.data);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch ticket details",
      );
    }
  },
);

// create a new ticket
export const createTicket = createAsyncThunk(
  "user/createTicket",
  async (ticketData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/user/create-ticket",
        ticketData,
      );
      console.log(response.data);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to create a new ticket",
      );
    }
  },
);

// update an existing ticket
export const updateTicket = createAsyncThunk(
  "user/updateTicket",
  async ({ ticketId, ticketData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/user/update-ticket/${ticketId}`,
        ticketData,
      );
      console.log(response.data);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update ticket",
      );
    }
  },
);

// delete an existing ticket
export const deleteTicket = createAsyncThunk(
  "user/deleteTicket",
  async (ticketId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(
        `/user/delete-ticket/${ticketId}`,
      );
      console.log(response.data);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to delete ticket",
      );
    }
  },
);

// intialize
const initialState = {
  tickets: [],
  selectedTicket: null,

  pagination: {
    currentPage: 1,
    totalPages: 0,
    totalTickets: 0,
    limit: 10,
  },

  stats: {
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
  },

  loading: false,
  error: null,
  success: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUserError: (state) => {
      state.error = null;
    },
    clearUserSuccess: (state) => {
      state.success = false;
    },
    clearSelectedTicket: (state) => {
      state.selectedTicket = null;
    },
    setTickets: (state, action) => {
      state.tickets = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // fetch all user tickets
      .addCase(fetchMyTickets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyTickets.fulfilled, (state, action) => {
        state.loading = false;

        state.tickets = action.payload.tickets;
        state.pagination = action.payload.pagination;
        state.stats = action.payload.stats;
      })
      .addCase(fetchMyTickets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // fetch ticket details
      .addCase(fetchTicketById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.selectedTicket = null;
      })
      .addCase(fetchTicketById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedTicket = action.payload.ticket;
      })
      .addCase(fetchTicketById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //create a new ticket
      .addCase(createTicket.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createTicket.fulfilled, (state, action) => {
        state.loading = false;

        const createdTicket = action.payload.ticket;

        if (createdTicket?._id) {
          state.tickets.unshift(createdTicket);

          state.pagination.totalTickets += 1;
          state.stats.total += 1;

          if (createdTicket.status?.toLowerCase() === "open") {
            state.stats.open += 1;
          } else if (createdTicket.status?.toLowerCase() === "resolved") {
            state.stats.resolved += 1;
          } else if (createdTicket.status?.toLowerCase() === "in progress") {
            state.stats.inProgress += 1;
          }
        }

        state.success = true;
      })
      .addCase(createTicket.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //update a ticket
      .addCase(updateTicket.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateTicket.fulfilled, (state, action) => {
        state.loading = false;

        const updatedTicket = action.payload.ticket;

        state.tickets = state.tickets.map((ticket) =>
          ticket._id === updatedTicket._id ? updatedTicket : ticket,
        );

        if (state.selectedTicket?._id === updatedTicket._id) {
          state.selectedTicket = updatedTicket;
        }

        state.success = true;
      })
      .addCase(updateTicket.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete a ticket.
      .addCase(deleteTicket.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(deleteTicket.fulfilled, (state, action) => {
        state.loading = false;

        const deletedTicketId = action.meta.arg;

        state.tickets = state.tickets.filter(
          (ticket) => ticket._id !== deletedTicketId,
        );

        if (state.selectedTicket?._id === deletedTicketId) {
          state.selectedTicket = null;
        }

        state.success = true;
      })
      .addCase(deleteTicket.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setTickets,
  clearUserError,
  clearUserSuccess,
  clearSelectedTicket,
} = userSlice.actions;

export default userSlice.reducer;
