import { RepositoryBreadcrumbs } from "@/sections/RepositoryPage/components/RepositoryBreadcrumbs";
import { RepositoryTabs } from "@/sections/RepositoryPage/components/RepositoryTabs";

export const RepositoryNavigation = () => {
  return (
    <header
      aria-label="Global navigation menu"
      className="content-start items-stretch bg-slate-50 shadow-[rgb(209,217,224)_0px_-1px_0px_0px_inset] box-border caret-transparent gap-x-0 flex flex-col justify-start outline-[3px] break-words gap-y-0"
    >
      <div className="content-start items-center box-border caret-transparent gap-x-0 flex justify-center min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-0">
        <div className="content-start items-stretch box-border caret-transparent gap-x-2 flex basis-[0%] grow justify-end min-h-[auto] outline-[3px] break-words gap-y-2 pl-4 pt-4 pb-1 md:justify-start">
          <RepositoryBreadcrumbs />
        </div>
        <div className="content-start items-center box-border caret-transparent gap-x-2 flex justify-start min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-2 pl-0 pr-4 pt-4 pb-1 md:pl-2"></div>
      </div>
      <RepositoryTabs />
      <div className="box-border caret-transparent hidden outline-[3px] break-words"></div>
    </header>
  );
};
