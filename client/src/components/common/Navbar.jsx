
import { Wallet, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-emerald-600 p-2 text-white">
            <Wallet size={22} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Spend<span className="text-emerald-600">Wise</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-emerald-600">
            Features
          </a>
          <a href="#analytics" className="text-sm font-medium text-slate-600 hover:text-emerald-600">
            Analytics
          </a>
          <a href="#about" className="text-sm font-medium text-slate-600 hover:text-emerald-600">
            About
          </a>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-4 md:flex">
          <Link to="/login" className="text-sm font-semibold text-slate-700 hover:text-emerald-600">
            Login
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Get Started
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-slate-700 md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="space-y-4 border-t border-slate-200 bg-white px-6 py-5 md:hidden">
          <a href="#features" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-slate-600">
            Features
          </a>
          <a href="#analytics" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-slate-600">
            Analytics
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-slate-600">
            About
          </a>
          <Link to="/login" className="block text-sm font-medium text-slate-600">
            Login
          </Link>
          <Link to="/register" className="block rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white">
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
