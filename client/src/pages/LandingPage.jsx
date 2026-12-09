import FinancialInsights from "../components/dashboard/FinancialInsights";
import FinancialAnalytics from "../components/dashboard/FinancialAnalytics";


import { motion } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  PieChart,
  Target,
  ArrowRight,
  ShieldCheck,
  BarChart3,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/common/Navbar";

const features = [
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description:
      "Understand your financial habits through interactive graphs and detailed spending reports.",
  },
  {
    icon: PieChart,
    title: "Expense Tracking",
    description:
      "Categorize transactions and discover exactly where your money goes.",
  },
  {
    icon: Target,
    title: "Savings Goals",
    description:
      "Set financial goals, track your progress and build better saving habits.",
  },
  {
    icon: ShieldCheck,
    title: "Budget Management",
    description:
      "Create monthly budgets and stay in control of your financial decisions.",
  },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
              <Sparkles size={16} />
              Smarter Financial Management
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
              Take control of your money.
              <span className="text-emerald-600"> Build your future.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
              Track expenses, manage budgets, analyze spending patterns
              and make smarter financial decisions with SpendWise.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-4 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-1 hover:bg-emerald-700">
                Get Started
                <ArrowRight size={18} />
              </button>

              <a
                href="#features"
                className="rounded-xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-slate-500">
              <ShieldCheck size={19} className="text-emerald-600" />
              Your finances, organized in one place.
            </div>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/70">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Total Balance</p>
                  <h2 className="mt-2 text-3xl font-bold">₹1,24,850</h2>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
                  <Wallet size={25} />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-emerald-50 p-4">
                  <TrendingUp className="text-emerald-600" />
                  <p className="mt-3 text-sm text-slate-500">Income</p>
                  <h3 className="mt-1 text-xl font-bold text-emerald-700">
                    ₹65,000
                  </h3>
                </div>

                <div className="rounded-2xl bg-rose-50 p-4">
                  <TrendingUp className="rotate-180 text-rose-500" />
                  <p className="mt-3 text-sm text-slate-500">Expenses</p>
                  <h3 className="mt-1 text-xl font-bold text-rose-600">
                    ₹28,500
                  </h3>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">Monthly Savings</p>
                  <span className="text-sm font-semibold text-emerald-600">
                    +18.5%
                  </span>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[72%] rounded-full bg-emerald-500" />
                </div>

                <p className="mt-3 text-sm text-slate-500">
                  You're making great progress this month!
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 -z-10 h-full w-full rounded-3xl bg-emerald-100" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-semibold text-emerald-600">
              FEATURES
            </span>

            <h2 className="mt-4 text-4xl font-bold tracking-tight">
              Everything you need to manage your money
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              Powerful financial tools designed to help you understand,
              organize and improve your financial health.
            </p>
          </div>

          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-100/50"
                >
                  <div className="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      {/* Financial Analytics */}
      <FinancialAnalytics />
      {/* Financial Insights */}
      <FinancialInsights />
    </div>
  );
}

export default LandingPage;
