import { NavLink } from "react-router-dom";

export const SiteFooter = () => {
  return (
    <footer className="mt-24 border-t border-[#d8e8e1] bg-[#dcebe3] py-7">
      <div className="app-container flex items-center justify-between">
        <NavLink
          to="/"
          className="text-[54px] font-extrabold tracking-tight text-[#6f8f87]"
        >
          harmoniq
        </NavLink>
        <p className="text-sm text-[#1f3533]">
          © 2025 Harmoniq | All rights reserved
        </p>
        <nav aria-label="Footer links">
          <ul className="flex gap-8 text-xl font-bold text-[#1f3533]">
            <li>
              <NavLink to="/articles">Articles</NavLink>
            </li>
            <li>
              <NavLink to="/profile">Account</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
};
