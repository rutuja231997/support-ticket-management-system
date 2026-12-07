import { Link } from "react-router-dom";
import { Headset } from "lucide-react";

const Auth = ({ type = "login", children }) => {
  const isLogin = type === "login";

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md animate-slide-up">
        {/* Brand */}
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Headset size={23} strokeWidth={2} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              TicketFlow
            </h1>
            <p className="text-xs text-slate-500">Support ticket management</p>
          </div>
        </div>

        {/* Auth form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-slate-900">
              {isLogin ? "Welcome back" : "Create your account"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {isLogin
                ? "Sign in to continue to your account."
                : "Enter your details to get started."}
            </p>
          </div>

          {children}

          <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}

            <Link
              to={isLogin ? "/signup" : "/login"}
              className="ml-1 font-semibold text-blue-600 transition-colors hover:text-blue-700"
            >
              {isLogin ? "Sign up" : "Login"}
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} TicketFlow. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Auth;
