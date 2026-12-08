import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import DashboardLayout from "../../dashboard/DashboardLayout";
import TicketForm from "../../common/TicketForm";

import {
  fetchTicketById,
  updateTicket,
  clearUserError,
  clearSelectedTicket,
} from "../../../features/slices/userSlice";

const UpdateTicket = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { ticketId } = useParams();

  const { selectedTicket, loading, error } = useSelector((state) => state.user);

  // Fetch existing ticket details
  useEffect(() => {
    dispatch(fetchTicketById(ticketId));

    return () => {
      dispatch(clearSelectedTicket());
      dispatch(clearUserError());
    };
  }, [dispatch, ticketId]);

  // Handle ticket update
  const handleUpdateTicket = async (formData) => {
    try {
      await dispatch(
        updateTicket({
          ticketId,
          ticketData: formData,
        }),
      ).unwrap();

      navigate(`/user/ticket-details/${ticketId}`);
    } catch (err) {
      console.error("Update ticket failed:", err);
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

  // Ticket not found or fetch error
  if (!selectedTicket) {
    return (
      <DashboardLayout>
        <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 text-center">
          <h2 className="font-semibold text-slate-900">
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

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Page Header */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Update Ticket</h2>

          <p className="mt-1 text-sm text-slate-500">
            Make changes to your existing support ticket.
          </p>
        </div>

        {/* Update Ticket Form */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <TicketForm
            key={selectedTicket._id}
            initialValues={{
              title: selectedTicket.title,
              description: selectedTicket.description,
              priority: selectedTicket.priority,
            }}
            onSubmit={handleUpdateTicket}
            loading={loading}
            error={error}
            submitLabel="Save Changes"
            cancelPath={`/user/ticket-details/${ticketId}`}
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UpdateTicket;
