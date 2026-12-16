import { Link, NavLink, useLocation } from "react-router-dom";

const homeSectionLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About us" },
  { id: "articles", label: "Articles" },
  { id: "creators", label: "Creators" },
];

export const SiteFooter = () => {
  const location = useLocation();
  const isAuthFormPage =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/photo";

  return (
    <footer className="mt-16 border-t border-[#d8e8e1] bg-[#dcebe3] py-7 min-[768px]:mt-20 min-[1440px]:mt-24">
      <div className="app-container flex flex-col items-center gap-6 text-center min-[768px]:gap-8 min-[1440px]:flex-row min-[1440px]:justify-between min-[1440px]:text-left">
        <NavLink
          to="/"
          className="text-[44px] font-extrabold tracking-tight text-[#6f8f87] min-[768px]:text-[54px]"
          aria-label="Harmoniq Home"
        >
          harmoniq
        </NavLink>

        <p className="text-sm text-[#1f3533]">
          © 2025 Harmoniq. All rights reserved.
        </p>

        <nav aria-label="Footer links">
          {isAuthFormPage ? (
            <ul className="flex items-center justify-center gap-8 text-xl font-bold text-[#1f3533]">
              <li>
                <NavLink to="/articles">Articles</NavLink>
              </li>
            </ul>
          ) : (
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-base font-bold text-[#1f3533] min-[1440px]:justify-end">
              {homeSectionLinks.map((item) => (
                <li key={item.id}>
                  <Link to={`/#${item.id}`}>{item.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </div>
    </footer>
  );
};
