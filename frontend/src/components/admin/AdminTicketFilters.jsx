import { useState } from "react";
import { Search, Filter, RotateCcw } from "lucide-react";

const initialFilters = {
  search: "",
  status: "",
  priority: "",
};

const AdminTicketFilters = ({ onApply, onReset }) => {
  const [filters, setFilters] = useState(initialFilters);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply(filters);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    onReset();
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      {/* Section heading */}
      <div className="mb-4 flex items-center gap-2">
        <Filter size={18} className="text-slate-600" />
        <h2 className="font-semibold text-slate-800">Filter Tickets</h2>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {/* Search by title */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="Search ticket title..."
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Filter by status */}
        <select
          name="status"
          value={filters.status}
          onChange={handleChange}
          className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">All Statuses</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>

        {/* Filter by priority */}
        <select
          name="priority"
          value={filters.priority}
          onChange={handleChange}
          className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        {/* Filter actions */}
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Apply Filters
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Reset filters"
            aria-label="Reset filters"
            className="flex items-center justify-center rounded-lg border border-slate-300 px-3 text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw size={17} />
          </button>
        </div>
      </form>
    </section>
  );
};

export default AdminTicketFilters;
