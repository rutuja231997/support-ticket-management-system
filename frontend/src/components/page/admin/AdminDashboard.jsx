import DashboardLayout from "../../dashboard/DashboardLayout";
import AdminTicketFilters from "../../admin/AdminTicketFilters";
import AdminTicketsSection from "../../admin/AdminTicketSection";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Ticket, FolderOpen, Clock, CheckCircle } from "lucide-react";

import StatCard from "../../common/StatCard";

import {
  fetchAllTickets,
  updateTicketStatus,
  clearAdminError,
} from "../../../features/slices/adminSlice";

const initialFilters = {
  search: "",
  status: "",
  priority: "",
};

const AdminDashboard = () => {
  const dispatch = useDispatch();

  const { tickets, pagination, loading, updating, error } = useSelector(
    (state) => state.admin,
  );

  // Applied filters
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  // Current page
  const [currentPage, setCurrentPage] = useState(1);

  const limit = 10;

  // Fetch tickets whenever page or filters change
  useEffect(() => {
    dispatch(
      fetchAllTickets({
        page: currentPage,
        limit,
        ...appliedFilters,
      }),
    );
  }, [dispatch, currentPage, appliedFilters]);

  // Apply filters
  const handleApplyFilters = (filters) => {
    dispatch(clearAdminError());

    setCurrentPage(1);
    setAppliedFilters(filters);
  };

  // Reset filters
  const handleResetFilters = () => {
    dispatch(clearAdminError());

    setCurrentPage(1);
    setAppliedFilters(initialFilters);
  };

  // Update ticket status
  const handleStatusUpdate = async (ticketId, status) => {
    try {
      await dispatch(updateTicketStatus({ ticketId, status })).unwrap();

      // Refresh current page after updating status
      dispatch(
        fetchAllTickets({
          page: currentPage,
          limit,
          ...appliedFilters,
        }),
      );
    } catch (err) {
      console.error("Failed to update ticket status:", err);
    }
  };

  // Calculate statistics for the currently loaded page
  const pageStats = {
    open: tickets.filter((ticket) => ticket.status === "open").length,

    inProgress: tickets.filter((ticket) => ticket.status === "in-progress")
      .length,

    resolved: tickets.filter((ticket) => ticket.status === "resolved").length,
  };

  // Dashboard statistics
  const statCards = [
    {
      title: "Total Tickets",
      count: pagination.totalTickets,
      icon: Ticket,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Open",
      count: pageStats.open,
      icon: FolderOpen,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "In Progress",
      count: pageStats.inProgress,
      icon: Clock,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Resolved",
      count: pageStats.resolved,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
    },
  ];

  // Handle pagination
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Dashboard heading */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor all support tickets.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => (
            <StatCard
              key={card.title}
              title={card.title}
              count={card.count}
              icon={card.icon}
              color={card.color}
            />
          ))}
        </div>

        {/* Ticket filters */}
        <AdminTicketFilters
          onApply={handleApplyFilters}
          onReset={handleResetFilters}
        />

        {/* All tickets */}
        <AdminTicketsSection
          tickets={tickets}
          pagination={pagination}
          currentPage={currentPage}
          loading={loading}
          updating={updating}
          error={error}
          onStatusUpdate={handleStatusUpdate}
          onPageChange={handlePageChange}
        />
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
