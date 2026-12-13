import { Outlet } from "react-router-dom";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export const AppLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--layout-bg)]">
      <SiteHeader />
      <main className="app-container section-space flex flex-1 flex-col">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
};
