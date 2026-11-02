import { AboutPanel } from "@/sections/RepositoryPage/components/AboutPanel";
import { ReleasesPanel } from "@/sections/RepositoryPage/components/ReleasesPanel";
import { ContributorsPanel } from "@/sections/RepositoryPage/components/ContributorsPanel";
import { LanguagesPanel } from "@/sections/RepositoryPage/components/LanguagesPanel";

export const RepositorySidebar = () => {
  return (
    <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words w-full overflow-visible p-4 md:w-80 md:overflow-auto md:p-6">
      <div className="box-border caret-transparent grid grid-cols-[1fr] outline-[3px] break-words -my-4">
        <AboutPanel />
        <ReleasesPanel />
        <ContributorsPanel />
        <LanguagesPanel />
      </div>
    </div>
  );
};
