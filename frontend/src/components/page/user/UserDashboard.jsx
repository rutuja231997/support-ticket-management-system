import DashboardLayout from "../../dashboard/DashboardLayout";

import StatCard from "../../common/StatCard";
import TicketList from "../../common/TicketList";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  Ticket,
  FolderOpen,
  Clock,
  CheckCircle,
  Plus,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

import {
  fetchMyTickets,
  clearUserError,
} from "../../../features/slices/userSlice";

const UserDashboard = () => {
  const dispatch = useDispatch();

  const { tickets, stats, loading, error } = useSelector((state) => state.user);

  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchMyTickets({ page: 1, limit: 10 }));

    return () => {
      dispatch(clearUserError());
    };
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(clearUserError());
    dispatch(fetchMyTickets({ page: 1, limit: 5 }));
  };

  const statCards = [
    {
      title: "Total Tickets",
      count: stats.total,
      icon: Ticket,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Open",
      count: stats.open,
      icon: FolderOpen,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "In Progress",
      count: stats.inProgress,
      icon: Clock,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Resolved",
      count: stats.resolved,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Welcome back
              {user?.firstName
                ? `, ${user.firstName + " " + user.lastName}`
                : ""}
              !
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Here's an overview of your support tickets.
            </p>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-slate-900">
              Ticket Overview
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Your overall ticket statistics.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((card) => (
              <StatCard key={card.title} {...card} />
            ))}
          </div>
        </section>

        {/* Recent Tickets */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Recent Tickets
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your latest support requests.
              </p>
            </div>

            <Link
              to="/user/tickets"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center gap-2 p-10 text-sm text-slate-500">
              <RefreshCw size={18} className="animate-spin" />
              Loading your tickets...
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="p-10 text-center">
              <p className="text-sm text-red-600">{error}</p>

              <button
                type="button"
                onClick={handleRetry}
                className="mt-3 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && tickets.length === 0 && (
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
              <div className="rounded-full bg-blue-50 p-4 text-blue-600">
                <Ticket size={28} />
              </div>

              <h4 className="mt-4 font-semibold text-slate-900">
                No tickets yet
              </h4>

              <p className="mt-1 max-w-sm text-sm text-slate-500">
                You haven't created any support tickets. Create your first
                ticket and we'll help you resolve your issue.
              </p>

              <Link
                to="/user/tickets/create"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus size={18} />
                Create Your First Ticket
              </Link>
            </div>
          )}

          {/* Tickets List */}
          <TicketList
            tickets={tickets}
            loading={loading}
            error={error}
            showActions={false}
            detailsPath={(ticketId) => `/user/ticket-details/${ticketId}`}
          />
        </section>
      </div>
    </DashboardLayout>
  );
};

export default UserDashboard;
