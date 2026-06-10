import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

import { removeToken } from "../utils/auth";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentTitle = useMemo(() => {
    const pageTitles: Record<string, string> = {
      "/dashboard": "Dashboard",
      "/users": "Users",
      "/projects": "Projects",
      "/tasks": "Tasks",
      "/assignments": "Assignments",
      "/budgets": "Budgets",
    };

    if (location.pathname.startsWith("/projects/")) {
      return "Project Details";
    }

    return pageTitles[location.pathname] || "Dashboard";
  }, [location.pathname]);

  const onLogout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div>
        <h1 className="navbar-title">{currentTitle}</h1>
        <p className="muted">Welcome back. Build with clarity.</p>
      </div>

      <button className="btn btn-ghost" type="button" onClick={onLogout}>
        <LogOut size={16} style={{ marginRight: 8, verticalAlign: "text-bottom" }} />
        Logout
      </button>
    </header>
  );
};

export default Navbar;
