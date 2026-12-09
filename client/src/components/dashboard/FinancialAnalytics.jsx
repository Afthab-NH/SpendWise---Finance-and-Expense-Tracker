
import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

const periods = ["7 Days", "30 Days", "6 Months", "1 Year"];

const financialData = {
  "7 Days": {
    income: 18000,
    expenses: 7500,
    balance: 124850,
    chart: [
      { month: "Mon", income: 3000, expenses: 1200, balance: 119000 },
      { month: "Tue", income: 2500, expenses: 900, balance: 120600 },
      { month: "Wed", income: 3500, expenses: 1800, balance: 122300 },
      { month: "Thu", income: 2000, expenses: 800, balance: 123500 },
      { month: "Fri", income: 3000, expenses: 1100, balance: 124200 },
      { month: "Sat", income: 2000, expenses: 900, balance: 124600 },
      { month: "Sun", income: 2000, expenses: 800, balance: 124850 },
    ],
    categories: [
      { name: "Food", value: 2500, color: "#10B981" },
      { name: "Shopping", value: 1500, color: "#6366F1" },
      { name: "Transport", value: 1000, color: "#F59E0B" },
      { name: "Bills", value: 1500, color: "#EC4899" },
      { name: "Others", value: 1000, color: "#94A3B8" },
    ],
  },

  "30 Days": {
    income: 65000,
    expenses: 28500,
    balance: 124850,
    chart: [
      { month: "Week 1", income: 14000, expenses: 5500, balance: 85000 },
      { month: "Week 2", income: 16000, expenses: 6500, balance: 95000 },
      { month: "Week 3", income: 15000, expenses: 7000, balance: 108000 },
      { month: "Week 4", income: 20000, expenses: 9500, balance: 124850 },
    ],
    categories: [
      { name: "Food", value: 8500, color: "#10B981" },
      { name: "Shopping", value: 6000, color: "#6366F1" },
      { name: "Transport", value: 4000, color: "#F59E0B" },
      { name: "Bills", value: 5500, color: "#EC4899" },
      { name: "Others", value: 4500, color: "#94A3B8" },
    ],
  },

  "6 Months": {
    income: 315000,
    expenses: 172500,
    balance: 124850,
    chart: [
      { month: "Jul", income: 42000, expenses: 26000, balance: 65000 },
      { month: "Aug", income: 48000, expenses: 30000, balance: 72000 },
      { month: "Sep", income: 45000, expenses: 27000, balance: 79000 },
      { month: "Oct", income: 55000, expenses: 32000, balance: 91000 },
      { month: "Nov", income: 60000, expenses: 29000, balance: 108000 },
      { month: "Dec", income: 65000, expenses: 28500, balance: 124850 },
    ],
    categories: [
      { name: "Food", value: 45000, color: "#10B981" },
      { name: "Shopping", value: 35000, color: "#6366F1" },
      { name: "Transport", value: 22000, color: "#F59E0B" },
      { name: "Bills", value: 40000, color: "#EC4899" },
      { name: "Others", value: 30500, color: "#94A3B8" },
    ],
  },

  "1 Year": {
    income: 720000,
    expenses: 390000,
    balance: 124850,
    chart: [
      { month: "Jan", income: 45000, expenses: 28000, balance: 35000 },
      { month: "Feb", income: 50000, expenses: 30000, balance: 45000 },
      { month: "Mar", income: 52000, expenses: 32000, balance: 55000 },
      { month: "Apr", income: 55000, expenses: 31000, balance: 65000 },
      { month: "May", income: 58000, expenses: 34000, balance: 75000 },
      { month: "Jun", income: 60000, expenses: 33000, balance: 85000 },
      { month: "Jul", income: 62000, expenses: 35000, balance: 95000 },
      { month: "Aug", income: 65000, expenses: 34000, balance: 105000 },
      { month: "Sep", income: 60000, expenses: 32000, balance: 110000 },
      { month: "Oct", income: 65000, expenses: 33000, balance: 115000 },
      { month: "Nov", income: 68000, expenses: 35000, balance: 120000 },
      { month: "Dec", income: 70000, expenses: 33000, balance: 124850 },
    ],
    categories: [
      { name: "Food", value: 95000, color: "#10B981" },
      { name: "Shopping", value: 75000, color: "#6366F1" },
      { name: "Transport", value: 55000, color: "#F59E0B" },
      { name: "Bills", value: 90000, color: "#EC4899" },
      { name: "Others", value: 75000, color: "#94A3B8" },
    ],
  },
};

const formatCurrency = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

function ChartCard({ title, subtitle, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function FinancialAnalytics() {
  const [period, setPeriod] = useState("6 Months");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const data = financialData[period];

  const totalExpenses = data.categories.reduce(
    (total, item) => total + item.value,
    0
  );

  const savings = data.income - data.expenses;

  const filteredCategories = useMemo(() => {
    if (selectedCategory === "All") return data.categories;

    return data.categories.filter(
      (item) => item.name === selectedCategory
    );
  }, [data, selectedCategory]);

  return (
    <section id="analytics" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-sm font-bold tracking-widest text-emerald-600">
              FINANCIAL ANALYTICS
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Understand your financial health.
            </h2>

            <p className="mt-4 max-w-xl text-slate-500">
              Explore your income, expenses, savings and spending
              patterns through interactive financial analytics.
            </p>
          </div>

          {/* Period Filter */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
            <CalendarDays size={18} className="mx-2 text-slate-400" />

            {periods.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setPeriod(item);
                  setSelectedCategory("All");
                }}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  period === item
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <SummaryCard
            title="Total Income"
            value={formatCurrency(data.income)}
            icon={<TrendingUp size={22} />}
            color="emerald"
          />

          <SummaryCard
            title="Total Expenses"
            value={formatCurrency(data.expenses)}
            icon={<TrendingDown size={22} />}
            color="rose"
          />

          <SummaryCard
            title="Net Savings"
            value={formatCurrency(savings)}
            icon={<Wallet size={22} />}
            color="blue"
          />

        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Income vs Expenses */}
          <ChartCard
            title="Income vs Expenses"
            subtitle={`Financial comparison for ${period.toLowerCase()}`}
          >
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.chart}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />

                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748B", fontSize: 11 }}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />

                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                  />

                  <Legend />

                  <Bar
                    dataKey="income"
                    name="Income"
                    fill="#10B981"
                    radius={[5, 5, 0, 0]}
                  />

                  <Bar
                    dataKey="expenses"
                    name="Expenses"
                    fill="#F87171"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          {/* Expense Distribution */}
          <ChartCard
            title="Expense Distribution"
            subtitle="Explore your spending categories"
          >
            <div className="mb-4 flex justify-end">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-emerald-500"
              >
                <option value="All">All Categories</option>
                {data.categories.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={filteredCategories}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {filteredCategories.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs text-slate-500">
                  {selectedCategory === "All"
                    ? "Total Expenses"
                    : "Category Total"}
                </span>
                <span className="mt-1 text-lg font-bold text-slate-900">
                  {formatCurrency(
                    filteredCategories.reduce(
                      (sum, item) => sum + item.value,
                      0
                    )
                  )}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {filteredCategories.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate text-xs text-slate-500">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </ChartCard>

        </div>

        {/* Financial Growth */}
        <div className="mt-6">
          <ChartCard
            title="Financial Growth"
            subtitle={`Balance progression over ${period.toLowerCase()}`}
          >
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.chart}>
                  <defs>
                    <linearGradient
                      id="growthGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#10B981"
                        stopOpacity={0.25}
                      />
                      <stop
                        offset="100%"
                        stopColor="#10B981"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />

                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />

                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                  />

                  <Area
                    type="monotone"
                    dataKey="balance"
                    name="Balance"
                    stroke="#059669"
                    strokeWidth={3}
                    fill="url(#growthGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

      </div>
    </section>
  );
}

function SummaryCard({ title, value, icon, color }) {
  const styles = {
    emerald: "bg-emerald-50 text-emerald-600",
    rose: "bg-rose-50 text-rose-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${styles[color]}`}>
          {icon}
        </div>

        <ArrowUpRight size={18} className="text-slate-400" />
      </div>

      <p className="mt-5 text-sm text-slate-500">{title}</p>
      <h3 className="mt-1 text-2xl font-bold text-slate-900">
        {value}
      </h3>
    </div>
  );
}

export default FinancialAnalytics;
