import { Link } from "react-router-dom";

import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";

import { Ticket, Pencil, Trash2, ChevronRight } from "lucide-react";

const TicketList = ({
  tickets = [],
  loading = false,
  error = null,
  emptyMessage = "No tickets found.",
  showActions = false,
  onEdit,
  onDelete,
  detailsPath,
  renderActions,
}) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          Loading tickets...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-center">
        <p className="text-sm font-medium text-red-600">{error}</p>
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
        <div className="rounded-2xl bg-blue-50 p-4 text-blue-600">
          <Ticket size={30} />
        </div>

        <h4 className="mt-4 text-base font-semibold text-slate-900">
          No tickets found
        </h4>

        <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100">
      {tickets.map((ticket) => (
        <div
          key={ticket._id}
          className="group flex flex-col gap-4 px-5 py-5 transition-colors hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          {/* Ticket Information */}
          {detailsPath ? (
            <Link
              to={detailsPath(ticket._id)}
              className="flex min-w-0 flex-1 items-center gap-4"
            >
              <TicketIcon />

              <TicketInformation ticket={ticket} />

              <ChevronRight
                size={18}
                className="ml-auto shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-blue-600 sm:hidden"
              />
            </Link>
          ) : (
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <TicketIcon />
              <TicketInformation ticket={ticket} />
            </div>
          )}

          {/* Ticket Metadata and Actions */}
          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            <div className="flex items-center gap-3">
              <PriorityBadge priority={ticket.priority} />
              <StatusBadge status={ticket.status} />
            </div>

            {/* Custom actions - Admin */}
            {renderActions && renderActions(ticket)}

            {/* Default actions - Regular User */}
            {!renderActions &&
              showActions &&
              ticket.status?.toLowerCase() === "open" && (
                <div className="ml-2 flex items-center gap-2 border-l border-slate-200 pl-4">
                  <button
                    type="button"
                    onClick={() => onEdit?.(ticket)}
                    title="Edit ticket"
                    aria-label={`Edit ${ticket.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete?.(ticket._id)}
                    title="Delete ticket"
                    aria-label={`Delete ${ticket.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
          </div>
        </div>
      ))}
    </div>
  );
};

// Reusable ticket icon
const TicketIcon = () => (
  <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600 sm:flex">
    <Ticket size={21} />
  </div>
);

// Reusable ticket information
const TicketInformation = ({ ticket }) => (
  <div className="min-w-0">
    <h4 className="truncate font-semibold text-slate-900 transition-colors group-hover:text-blue-600">
      {ticket.title}
    </h4>

    <p className="mt-1.5 text-xs text-slate-500">
      Created{" "}
      {ticket.createdAt
        ? new Date(ticket.createdAt).toLocaleDateString()
        : "Date unavailable"}
    </p>

    {/* Admin requester information */}
    {ticket.createdBy && (
      <p className="mt-1 truncate text-xs text-slate-500">
        {ticket.createdBy.firstName} {ticket.createdBy.lastName}
        {ticket.createdBy.email && ` · ${ticket.createdBy.email}`}
      </p>
    )}
  </div>
);

export default TicketList;
