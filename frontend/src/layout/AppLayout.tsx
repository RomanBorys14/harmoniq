import { Outlet } from "react-router-dom";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export const AppLayout = () => {
  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      <SiteHeader />
      <main className="app-container section-space">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
};
