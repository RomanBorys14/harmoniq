import { NavLink, useNavigate } from "react-router-dom";
import { LinkButton, Button } from "../components/ui/Button";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/articles", label: "Articles" },
  { to: "/creators", label: "Creators" },
];

const navClassName = ({ isActive }: { isActive: boolean }) =>
  `px-0.5 py-1 text-xs font-bold transition-colors ${isActive ? "text-[hsl(var(--foreground))] underline underline-offset-4" : "text-[#4c6561] hover:text-[hsl(var(--foreground))]"}`;

export const SiteHeader = () => {
  const navigate = useNavigate();
  const isAuth = Boolean(localStorage.getItem("harmoniq_token"));
  const userName = localStorage.getItem("harmoniq_user_name") || "Naomi";
  const userInitial = userName.slice(0, 1).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("harmoniq_token");
    localStorage.removeItem("harmoniq_user_name");
    navigate("/login");
  };

  return (
    <header className="border-b border-[#d8e8e1] bg-[#e7f1eb]">
      <div className="app-container flex h-[60px] items-center justify-between gap-8">
        <NavLink
          to="/"
          className="text-[40px] font-extrabold tracking-tight text-[#6f8f87]"
        >
          harmoniq
        </NavLink>

        <div className="flex items-center gap-6">
          <nav aria-label="Global navigation">
            <ul className="flex items-center gap-5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={navClassName}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
              {isAuth ? (
                <li>
                  <NavLink to="/profile" className={navClassName}>
                    My Profile
                  </NavLink>
                </li>
              ) : null}
            </ul>
          </nav>

          {isAuth ? (
            <div className="flex items-center gap-3">
              <LinkButton to="/create" className="h-9 px-5 text-xs">
                Create an article
              </LinkButton>
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-white text-xs font-extrabold"
              >
                {userInitial}
              </button>
              <span className="text-xs font-semibold">{userName}</span>
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="h-9 px-3 text-xs"
              >
                Exit
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <NavLink to="/login" className="text-xs font-bold text-[#1f3533]">
                Log in
              </NavLink>
              <LinkButton
                to="/register"
                className="h-9 rounded-full border-[#6f8f87] bg-[#6f8f87] px-6 text-xs font-bold text-white hover:bg-[#5f7f77]"
              >
                Join now
              </LinkButton>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
