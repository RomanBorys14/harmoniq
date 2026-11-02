import { ReadmeNavigation } from "@/sections/RepositoryPage/components/ReadmeNavigation";
import { ReadmeContent } from "@/sections/RepositoryPage/components/ReadmeContent";

export const ReadmeSection = () => {
  return (
    <div className="box-border caret-transparent gap-x-4 flex grow min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-4">
      <div className="box-border caret-transparent flex flex-col grow max-w-[calc(100%_+_32px)] min-h-[auto] min-w-[auto] outline-[3px] break-words border border-gray-300 -mx-4 rounded-md border-solid md:max-w-full md:mx-0">
        <div className="sticky items-center bg-white border-b-gray-300 border-l-neutral-800 border-r-neutral-800 border-t-neutral-800 box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words z-[1] pr-2 rounded-t-md border-b top-0">
          <ReadmeNavigation />
          <div className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words"></div>
          <button
            type="button"
            aria-label="Outline"
            className="appearance-none text-gray-600 font-medium items-center bg-transparent caret-transparent gap-x-2 flex h-8 justify-between min-h-[auto] min-w-max outline-[3px] break-words gap-y-2 text-center border px-2 py-0 rounded-md border-transparent hover:bg-slate-500/10"
          >
            <img
              src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-50.svg"
              alt="Icon"
              className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
            />
          </button>
        </div>
        <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words overflow-auto p-8">
          <ReadmeContent />
        </div>
      </div>
    </div>
  );
};
