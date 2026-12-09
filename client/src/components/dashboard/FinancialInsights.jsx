
import {
  ArrowDownRight,
  ArrowUpRight,
  AlertTriangle,
  Lightbulb,
  PiggyBank,
  TrendingDown,
  Utensils,
  ShoppingBag,
  Car,
  House,
  HeartPulse,
  Wallet,
  Target,
  CheckCircle2,
} from "lucide-react";

// Mock financial data
const monthlyData = {
  current: {
    income: 65000,
    expenses: 28500,
    categories: [
      {
        name: "Food & Dining",
        amount: 8500,
        icon: Utensils,
        color: "bg-orange-500",
      },
      {
        name: "Shopping",
        amount: 6500,
        icon: ShoppingBag,
        color: "bg-purple-500",
      },
      {
        name: "Transport",
        amount: 4500,
        icon: Car,
        color: "bg-blue-500",
      },
      {
        name: "Housing",
        amount: 6000,
        icon: House,
        color: "bg-emerald-500",
      },
      {
        name: "Healthcare",
        amount: 3000,
        icon: HeartPulse,
        color: "bg-pink-500",
      },
    ],
  },

  previous: {
    expenses: 32000,
  },
};

const budgets = [
  { category: "Food & Dining", spent: 8500, limit: 7000 },
  { category: "Shopping", spent: 6500, limit: 8000 },
  { category: "Transport", spent: 4500, limit: 4000 },
  { category: "Housing", spent: 6000, limit: 8000 },
];

const formatCurrency = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

function InsightCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md ${className}`}
    >
      {children}
    </div>
  );
}

function SummaryCard({ title, value, description, icon, color, trend }) {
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

        {trend && (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
            <TrendingDown size={15} />
            {trend}
          </span>
        )}
      </div>

      <p className="mt-5 text-sm text-slate-500">{title}</p>

      <h3 className="mt-1 text-2xl font-bold text-slate-900">
        {value}
      </h3>

      <p className="mt-2 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
}

function FinancialInsights() {
  const current = monthlyData.current;
  const previous = monthlyData.previous;

  const savings = current.income - current.expenses;

  const savingsRate = (
    (savings / current.income) *
    100
  ).toFixed(1);

  const expenseChange = (
    ((current.expenses - previous.expenses) /
      previous.expenses) *
    100
  ).toFixed(1);

  const highestCategory = current.categories.reduce(
    (highest, item) =>
      item.amount > highest.amount ? item : highest,
    current.categories[0]
  );

  const overspendingBudgets = budgets.filter(
    (budget) => budget.spent > budget.limit
  );

  const recommendations = [
    {
      icon: TrendingDown,
      title: "Reduce Food & Dining Expenses",
      description: `Your highest spending category is ${highestCategory.name}. Consider setting a weekly spending limit and reducing unnecessary dining expenses.`,
      color: "bg-orange-50 text-orange-600",
      priority: "High Priority",
    },
    {
      icon: PiggyBank,
      title: "Improve Your Savings",
      description: `You currently save ${savingsRate}% of your income. Maintaining this habit can help you build a stronger financial reserve.`,
      color: "bg-emerald-50 text-emerald-600",
      priority: "Recommended",
    },
    {
      icon: AlertTriangle,
      title: "Review Your Budget Limits",
      description:
        overspendingBudgets.length > 0
          ? `You have exceeded your budget in ${overspendingBudgets
              .map((item) => item.category)
              .join(" and ")}. Review these categories to control spending.`
          : "All your spending categories are within their assigned budget limits.",
      color: "bg-amber-50 text-amber-600",
      priority:
        overspendingBudgets.length > 0
          ? "Needs Attention"
          : "On Track",
    },
  ];

  return (
    <section className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-sm font-bold tracking-widest text-emerald-600">
              FINANCIAL INTELLIGENCE
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Make smarter financial decisions.
            </h2>

            <p className="mt-4 max-w-xl text-slate-500">
              Discover spending patterns, monitor your budgets,
              and get actionable recommendations to improve
              your financial health.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <Target size={18} className="text-emerald-600" />

            <span className="text-sm font-medium text-slate-600">
              Monthly Financial Report
            </span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <SummaryCard
            title="Monthly Savings"
            value={formatCurrency(savings)}
            description="Income remaining after expenses"
            icon={<PiggyBank size={22} />}
            color="emerald"
            trend={`${savingsRate}% savings rate`}
          />

          <SummaryCard
            title="Expense Reduction"
            value={`${Math.abs(expenseChange)}%`}
            description="Compared to previous month"
            icon={<TrendingDown size={22} />}
            color="blue"
            trend="Improved"
          />

          <SummaryCard
            title="Highest Spending"
            value={formatCurrency(highestCategory.amount)}
            description={highestCategory.name}
            icon={<Wallet size={22} />}
            color="rose"
          />

        </div>

        {/* Budget and Recommendations */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Budget Overview */}
          <InsightCard>

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Budget Overview
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Track your spending against monthly limits.
                </p>
              </div>

              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <Wallet size={21} />
              </div>
            </div>

            <div className="space-y-6">
              {budgets.map((budget) => {
                const percentage = Math.min(
                  (budget.spent / budget.limit) * 100,
                  100
                );

                const exceeded = budget.spent > budget.limit;

                return (
                  <div key={budget.category}>

                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700">
                        {budget.category}
                      </span>

                      <span
                        className={`text-sm font-semibold ${
                          exceeded
                            ? "text-rose-600"
                            : "text-slate-600"
                        }`}
                      >
                        {formatCurrency(budget.spent)}
                        <span className="font-normal text-slate-400">
                          {" "}/ {formatCurrency(budget.limit)}
                        </span>
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          exceeded
                            ? "bg-rose-500"
                            : "bg-emerald-500"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <span
                        className={`text-xs ${
                          exceeded
                            ? "font-medium text-rose-600"
                            : "text-slate-400"
                        }`}
                      >
                        {exceeded
                          ? "Budget exceeded"
                          : `${Math.round(percentage)}% of budget used`}
                      </span>

                      {exceeded && (
                        <span className="text-xs font-semibold text-rose-600">
                          +{formatCurrency(
                            budget.spent - budget.limit
                          )}
                        </span>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Budget Summary */}
            <div className="mt-8 rounded-xl bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">
                    Budget Alerts
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Categories exceeding their limits
                  </p>
                </div>

                <span
                  className={`rounded-lg px-3 py-2 text-sm font-bold ${
                    overspendingBudgets.length > 0
                      ? "bg-rose-50 text-rose-600"
                      : "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  {overspendingBudgets.length} Alerts
                </span>
              </div>
            </div>

          </InsightCard>

          {/* Personalized Recommendations */}
          <InsightCard>

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Smart Recommendations
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Actionable insights based on your spending habits.
                </p>
              </div>

              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <Lightbulb size={21} />
              </div>
            </div>

            <div className="space-y-4">
              {recommendations.map((recommendation, index) => {
                const Icon = recommendation.icon;

                return (
                  <div
                    key={index}
                    className="flex gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-slate-200 hover:bg-slate-50"
                  >

                    <div
                      className={`h-fit rounded-xl p-3 ${recommendation.color}`}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-800">
                          {recommendation.title}
                        </h4>

                        <span className="text-xs font-medium text-slate-400">
                          {recommendation.priority}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-slate-500">
                        {recommendation.description}
                      </p>

                    </div>

                  </div>
                );
              })}
            </div>

            {/* Recommendation Footer */}
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-emerald-50 p-4">
              <CheckCircle2
                size={20}
                className="shrink-0 text-emerald-600"
              />

              <p className="text-xs leading-relaxed text-emerald-700">
                Review your spending regularly to maintain
                healthy financial habits and achieve your
                savings goals.
              </p>
            </div>

          </InsightCard>

        </div>

      </div>
    </section>
  );
}

export default FinancialInsights;
