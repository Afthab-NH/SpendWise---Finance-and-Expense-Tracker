
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginSuccess } from "../../features/auth/authSlice";
import {
  Wallet,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import toast from "react-hot-toast";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    // Temporary frontend login for UI development.
    // Real credential verification will be added with the backend.
    const user = {
      name: email.split("@")[0],
      email,
    };

    dispatch(loginSuccess(user));

    localStorage.setItem("spendwise_user", JSON.stringify(user));

    toast.success("Welcome to SpendWise!");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">

      {/* Left Side - Branding */}
      <div className="relative hidden overflow-hidden bg-emerald-600 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-white/10" />

        <Link to="/" className="relative z-10 flex items-center gap-3">
          <div className="rounded-xl bg-white/15 p-3">
            <Wallet size={27} />
          </div>
          <span className="text-2xl font-bold">SpendWise</span>
        </Link>

        <div className="relative z-10 max-w-lg">
          <div className="mb-6 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
            <TrendingUp size={17} className="mr-2" />
            Smarter financial decisions
          </div>

          <h1 className="text-5xl font-bold leading-tight">
            Take control of your money.
            <span className="block text-emerald-100">
              Build your future.
            </span>
          </h1>

          <p className="mt-6 max-w-md leading-7 text-emerald-50">
            Track expenses, understand your spending habits and achieve
            your financial goals with SpendWise.
          </p>
        </div>

        <p className="relative z-10 text-sm text-emerald-100">
          © 2026 SpendWise. All rights reserved.
        </p>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-emerald-600"
          >
            <Wallet size={20} />
            SpendWise
          </Link>

          <div className="mb-8">
            <p className="text-sm font-bold tracking-widest text-emerald-600">
              WELCOME BACK
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Sign in to your account
            </h2>

            <p className="mt-3 text-slate-500">
              Enter your details to access your financial dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>
              </div>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Sign In
              <ArrowRight size={19} />
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-emerald-600 hover:text-emerald-700"
            >
              Create an account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
