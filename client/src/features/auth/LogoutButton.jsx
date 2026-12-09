
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { logout } from "../../features/auth/authSlice";

function LogoutButton() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("spendwise_user");

    dispatch(logout());

    toast.success("Logged out successfully!");

    navigate("/", { replace: true });
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
    >
      <LogOut size={18} />
      Logout
    </button>
  );
}

export default LogoutButton;
