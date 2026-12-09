
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import TransactionsPage from "./pages/transactions/TransactionsPage.jsx";

import ProtectedRoute from "./features/auth/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<div>Dashboard coming soon</div>} />
          <Route path="/transactions" element={<TransactionsPage />} />

          {/* More protected routes will be added here */}
          <Route path="/analytics" element={<div>Analytics coming soon</div>} />
          <Route path="/insights" element={<div>Financial Insights coming soon</div>} />
          <Route path="/budgets" element={<div>Budget Management coming soon</div>} />
          <Route path="/goals" element={<div>Savings Goals coming soon</div>} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
