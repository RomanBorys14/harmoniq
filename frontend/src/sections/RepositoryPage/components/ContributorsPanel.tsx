export const ContributorsPanel = () => {
  return (
    <div className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent min-h-[auto] outline-[3px] break-words overflow-hidden py-4 border-t">
      <h2 className="text-base font-semibold box-border caret-transparent leading-6 outline-[3px] break-words mb-3">
        <span className="items-center box-border caret-transparent inline-flex outline-[3px] break-words">
          <a
            href="/RomanBorys/Java_FP/graphs/contributors"
            className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words underline-offset-[0.8px] hover:text-blue-600 hover:border-blue-600"
          >
            <span className="box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px]">
              {"Contributors"}
            </span>
          </a>
          <span className="text-xs bg-slate-500/10 box-border caret-transparent block leading-3 min-h-[auto] min-w-[auto] outline-[3px] break-words border ml-1 px-1.5 py-0.5 rounded-[20px] border-solid border-transparent">
            {"1"}
          </span>
          <span className="absolute box-border caret-transparent block h-px outline-[3px] break-words text-nowrap w-px overflow-hidden">
            {" ("}
            {"1"}
            {")"}
          </span>
        </span>
      </h2>
      <ul className="box-border caret-transparent list-none outline-[3px] break-words pl-0">
        <li className="box-border caret-transparent flex outline-[3px] break-words mb-2">
          <a
            href="/RomanBorys"
            className="text-blue-600 box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words underline-offset-[0.8px] mr-2 hover:underline"
          >
            <img
              alt="@RomanBorys"
              src="https://avatars.githubusercontent.com/u/186104420?s=64&v=4"
              className="aspect-[auto_32_/_32] shadow-[rgba(31,35,40,0.15)_0px_0px_0px_1px] box-border caret-transparent inline-block h-8 leading-[14px] max-w-full outline-[3px] break-words underline-offset-[0.8px] w-8 overflow-hidden rounded-[50%]"
            />
          </a>
          <span
            title="RomanBorys"
            className="self-center box-border caret-transparent block basis-0 grow min-h-[auto] outline-[3px] break-words text-ellipsis text-nowrap overflow-hidden"
          >
            <a
              href="/RomanBorys"
              className="box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px] text-nowrap"
            >
              <strong className="font-semibold box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px] text-nowrap">
                {"RomanBorys"}
              </strong>
            </a>
          </span>
        </li>
      </ul>
    </div>
  );
};
