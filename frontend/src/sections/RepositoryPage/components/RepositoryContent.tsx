import { RepositoryHeader } from "@/sections/RepositoryPage/components/RepositoryHeader";
import { RepositoryFiles } from "@/sections/RepositoryPage/components/RepositoryFiles";
import { RepositorySidebar } from "@/sections/RepositoryPage/components/RepositorySidebar";

export const RepositoryContent = () => {
  return (
    <div className="box-border caret-transparent block min-h-[936px] outline-[3px] break-words">
      <div className="box-border caret-transparent outline-[3px] break-words">
        <a
          href="/RomanBorys/Java_FP"
          className="text-blue-600 box-border caret-transparent hidden outline-[3px] break-words hover:underline"
        ></a>
        <div className="box-border caret-transparent hidden outline-[3px] break-words"></div>
        <div className="box-border caret-transparent outline-[3px] break-words">
          <div className="box-border caret-transparent outline-[3px] break-words">
            <div className="box-border caret-transparent flex flex-wrap h-full max-w-full outline-[3px] break-words w-full mx-auto">
              <div className="box-border caret-transparent flex basis-full flex-col grow flex-wrap max-w-full min-h-[auto] min-w-[auto] outline-[3px] break-words md:flex-row">
                <div className="box-border caret-transparent flex basis-0 flex-col grow min-h-[auto] min-w-px order-2 outline-[3px] break-words w-full">
                  <div className="box-border caret-transparent grow max-w-full min-h-[auto] min-w-[auto] outline-[3px] break-words w-full mx-auto">
                    <div className="box-border caret-transparent flex-col max-w-full outline-[3px] break-words mx-auto pb-12">
                      <div className="box-border caret-transparent max-w-screen-xl outline-[3px] break-words mx-auto">
                        <div className="box-border caret-transparent flex flex-wrap h-full max-w-full outline-[3px] break-words w-full mx-auto">
                          <RepositoryHeader />
                          <div className="box-border caret-transparent flex basis-full flex-col grow flex-wrap max-w-full min-h-[auto] min-w-[auto] outline-[3px] break-words md:flex-row">
                            <div className="box-border caret-transparent flex basis-0 flex-col grow min-h-[auto] min-w-px order-2 outline-[3px] break-words w-full">
                              <RepositoryFiles />
                            </div>
                            <div className="box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] order-3 outline-[3px] break-words w-full pr-2 md:flex-row-reverse md:w-auto">
                              <div className="box-border caret-transparent hidden outline-[3px] break-words"></div>
                              <RepositorySidebar />
                              <div className="relative box-border caret-transparent hidden h-full outline-[3px] break-words"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fixed box-border caret-transparent h-full outline-[3px] break-words w-[15px] z-[1] right-0 top-0"></div>
          <div className="box-border caret-transparent hidden outline-[3px] break-words"></div>
          <div className="box-border caret-transparent hidden outline-[3px] break-words"></div>
        </div>
      </div>
    </div>
  );
};
