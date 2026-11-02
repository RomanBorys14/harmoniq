export const LanguagesPanel = () => {
  return (
    <div className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent min-h-[auto] outline-[3px] break-words overflow-hidden py-4 border-t">
      <h2 className="text-base font-semibold box-border caret-transparent leading-6 outline-[3px] break-words mb-3">
        <span className="box-border caret-transparent outline-[3px] break-words">
          {"Languages"}
        </span>
      </h2>
      <div className="box-border caret-transparent outline-[3px] break-words mb-2">
        <span className="bg-gray-300 box-border caret-transparent gap-x-0.5 flex h-2 outline-transparent -outline-offset-1 outline outline-1 break-words gap-y-0.5 overflow-hidden rounded-[3px]">
          <span
            role="progressbar"
            aria-label="Java: 100%"
            className="bg-yellow-700 box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words w-full"
          ></span>
        </span>
      </div>
      <ul className="box-border caret-transparent list-none outline-[3px] break-words pl-0">
        <li className="box-border caret-transparent inline outline-[3px] break-words">
          <a
            href="/RomanBorys/Java_FP/search?l=java"
            className="text-gray-600 text-xs items-center box-border caret-transparent inline-flex leading-[18px] outline-[3px] break-words underline-offset-[0.8px] text-nowrap mr-3"
          >
            <span className="bg-yellow-700 box-border caret-transparent block shrink-0 h-2 min-h-[auto] min-w-[auto] outline-[3px] break-words underline-offset-[0.8px] text-nowrap w-2 mr-2 rounded-[50%]"></span>
            <span className="text-neutral-800 font-semibold box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words underline-offset-[0.8px] text-nowrap mr-1">
              {"Java"}
            </span>
            <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words underline-offset-[0.8px] text-nowrap">
              {"100"}
              {"%"}
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
};
