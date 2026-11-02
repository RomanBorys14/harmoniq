import { RepositoryNavigation } from "@/sections/RepositoryPage/components/RepositoryNavigation";
import { RepositoryContent } from "@/sections/RepositoryPage/components/RepositoryContent";

export const RepositoryPage = () => {
  return (
    <main className="box-border caret-transparent outline-[3px] break-words">
      <div className="box-border caret-transparent block outline-[3px] break-words">
        <div className="box-border caret-transparent outline-[3px] break-words">
          <RepositoryNavigation />
        </div>
      </div>
      <div className="box-border caret-transparent block outline-[3px] break-words">
        <div className="box-border caret-transparent outline-[3px] break-words">
          <RepositoryContent />
        </div>
      </div>
    </main>
  );
};
