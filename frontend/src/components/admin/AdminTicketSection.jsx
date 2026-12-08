import TicketList from "../common/TicketList";

const AdminTicketsSection = ({
  tickets,
  pagination,
  currentPage,
  loading,
  updating,
  error,
  onStatusUpdate,
  onPageChange,
}) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      {/* Section heading */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">
          All Support Tickets
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {pagination.totalTickets} matching tickets found
        </p>
      </div>

      {/* Ticket list */}
      <TicketList
        tickets={tickets}
        loading={loading}
        error={error}
        emptyMessage="No tickets match your filters."
        renderActions={(ticket) => (
          <select
            value={ticket.status}
            disabled={updating}
            onChange={(e) => onStatusUpdate(ticket._id, e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label={`Update status for ${ticket.title}`}
          >
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        )}
      />

      {/* Pagination */}
      {!loading && pagination.totalPages > 1 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-sm text-slate-500">
            Page {currentPage} of {pagination.totalPages}
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              type="button"
              disabled={!pagination.hasNextPage}
              onClick={() => onPageChange(currentPage + 1)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminTicketsSection;
