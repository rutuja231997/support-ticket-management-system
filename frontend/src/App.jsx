import Login from "./components/page/Login";
import Signup from "./components/page/Signup";

import UserDashboard from "./components/page/user/UserDashboard";
import MyTickets from "./components/page/user/MyTickets";
import CreateTicket from "./components/page/user/CreateTicket";
import UpdateTicket from "./components/page/user/UpdateTicket";
import TicketDetails from "./components/page/user/TicketDetails";

import AdminDashboard from "./components/page/admin/AdminDashboard";

import ProtectedRoute from "./components/common/ProtectedRoute";

import { Routes, Route, Navigate } from "react-router-dom";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getCurrentUser } from "./features/slices/authSlice";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);

  return (
    <Routes>
      {/* public routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* regular user routes */}
      <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/tickets" element={<MyTickets />} />
        <Route path="/user/create-ticket" element={<CreateTicket />} />

        <Route path="/user/edit-ticket/:ticketId" element={<UpdateTicket />} />

        <Route
          path="/user/ticket-details/:ticketId"
          element={<TicketDetails />}
        />
      </Route>

      {/* Admin routes */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
