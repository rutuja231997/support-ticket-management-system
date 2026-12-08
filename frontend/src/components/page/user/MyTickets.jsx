import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../dashboard/DashboardLayout";
import TicketList from "../../common/TicketList";

import {
  fetchMyTickets,
  deleteTicket,
} from "../../../features/slices/userSlice";

const MyTickets = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { tickets, pagination, loading, error } = useSelector(
    (state) => state.user,
  );

  useEffect(() => {
    dispatch(
      fetchMyTickets({
        page: 1,
        limit: 10,
      }),
    );
  }, [dispatch]);

  const handlePageChange = (page) => {
    dispatch(
      fetchMyTickets({
        page,
        limit: pagination.limit,
      }),
    );
  };

  // Delete ticket
  const handleDeleteTicket = async (ticketId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      await dispatch(deleteTicket(ticketId)).unwrap();
      navigate("/user/tickets", { replace: true });
    } catch (err) {
      console.error("Delete ticket failed:", err);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900">My Tickets</h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage and track your support requests.
          </p>
        </div>

        {/* Ticket List */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">All Tickets</h3>

            <p className="mt-1 text-sm text-slate-500">
              {pagination.totalTickets} tickets found
            </p>
          </div>

          <TicketList
            tickets={tickets}
            loading={loading}
            error={error}
            emptyMessage="You haven't created any support tickets yet."
            showActions={true}
            detailsPath={(ticketId) => `/user/ticket-details/${ticketId}`}
            onEdit={(ticket) => {
              navigate(`/user/edit-ticket/${ticket._id}`);
            }}
            onDelete={(ticketId) => handleDeleteTicket(ticketId)}
          />

          {/* Pagination */}
          {!loading && !error && pagination.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
              <button
                type="button"
                disabled={pagination.currentPage === 1}
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm text-slate-600">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={pagination.currentPage === pagination.totalPages}
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
};

export default MyTickets;
