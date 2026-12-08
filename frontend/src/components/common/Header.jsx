import { Headset } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

import { logoutUser } from "../../features/slices/authSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, user } = useSelector((state) => state.auth);

  const isAdmin = user?.role === "admin";

  const userLinks = [
    { label: "Dashboard", path: "/user/dashboard" },
    { label: "My Tickets", path: "/user/tickets" },
    { label: "Create Ticket", path: "/user/create-ticket" },
  ];

  const adminLinks = [{ label: "Dashboard", path: "/admin/dashboard" }];

  const navLinks = isAdmin ? adminLinks : userLinks;

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="flex min-h-16 w-full flex-wrap items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Headset size={22} />
          </div>

          <div>
            <h1 className="text-lg font-bold leading-tight text-slate-900">
              TicketFlow
            </h1>
            <p className="text-xs text-slate-500">Support ticket management</p>
          </div>
        </div>

        <div className="flex flex-row gap-12">
          {/* Role-based Navigation */}
          <nav className="flex flex-wrap items-center gap-2 sm:gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            className="inline-flex cursor-pointer items-center rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
