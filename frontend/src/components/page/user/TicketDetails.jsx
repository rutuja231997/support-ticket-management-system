import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2, Ticket, CalendarDays } from "lucide-react";

import DashboardLayout from "../../dashboard/DashboardLayout";
import PriorityBadge from "../../common/PriorityBadge";
import StatusBadge from "../../common/StatusBadge";

import {
  fetchTicketById,
  deleteTicket,
  clearUserError,
  clearSelectedTicket,
} from "../../../features/slices/userSlice";

const TicketDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { ticketId } = useParams();

  const { selectedTicket, loading, error } = useSelector((state) => state.user);

  // Fetch ticket details
  useEffect(() => {
    dispatch(fetchTicketById(ticketId));

    return () => {
      dispatch(clearSelectedTicket());
      dispatch(clearUserError());
    };
  }, [dispatch, ticketId]);

  // Delete ticket
  const handleDeleteTicket = async () => {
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

  // Loading state
  if (loading && !selectedTicket) {
    return (
      <DashboardLayout>
        <div className="flex justify-center py-16">
          <p className="text-sm text-slate-500">Loading ticket details...</p>
        </div>
      </DashboardLayout>
    );
  }

  // Error or ticket not found
  if (!selectedTicket) {
    return (
      <DashboardLayout>
        <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 text-center">
          <Ticket size={32} className="mx-auto text-slate-400" />

          <h2 className="mt-4 font-semibold text-slate-900">
            Unable to load ticket
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error || "Ticket not found."}
          </p>

          <button
            type="button"
            onClick={() => navigate("/user/tickets")}
            className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to My Tickets
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const isOpen = selectedTicket.status?.toLowerCase() === "open";

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Back Navigation */}
        <button
          type="button"
          onClick={() => navigate("/user/tickets")}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to My Tickets
        </button>

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Ticket Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View your support request and its current status.
            </p>
          </div>

          {/* Ticket Actions */}
          {isOpen && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate(`/user/edit-ticket/${ticketId}`)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
              >
                <Pencil size={16} />
                Edit Ticket
              </button>

              <button
                type="button"
                onClick={handleDeleteTicket}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Ticket Information */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {/* Ticket Header */}
          <div className="border-b border-slate-200 p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Ticket size={16} />
                  Ticket ID: {selectedTicket._id}
                </div>

                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {selectedTicket.title}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <PriorityBadge priority={selectedTicket.priority} />
                <StatusBadge status={selectedTicket.status} />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-b border-slate-200 p-5 sm:p-7">
            <h4 className="text-sm font-semibold text-slate-900">
              Description
            </h4>

            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
              {selectedTicket.description}
            </p>
          </div>

          {/* Timestamps */}
          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <CalendarDays size={16} />
                Created At
              </div>

              <p className="mt-2 text-sm font-medium text-slate-800">
                {formatDate(selectedTicket.createdAt)}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <CalendarDays size={16} />
                Last Updated
              </div>

              <p className="mt-2 text-sm font-medium text-slate-800">
                {formatDate(selectedTicket.updatedAt)}
              </p>
            </div>
          </div>
        </section>

        {/* Read-only notice */}
        {!isOpen && (
          <p className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-600">
            This ticket is {selectedTicket.status?.toLowerCase()} and can no
            longer be edited or deleted.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
};

export default TicketDetails;
