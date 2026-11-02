export const LatestCommit = () => {
  return (
    <div className="text-gray-600 text-xs bg-slate-50 box-border caret-transparent leading-[18px] min-h-10 outline-[3px] break-words border border-gray-300 p-1 rounded-t-md border-solid">
      <div className="items-center box-border caret-transparent gap-x-2 flex flex-wrap justify-between min-w-[273px] outline-[3px] break-words gap-y-2 p-2 md:flex-nowrap">
        <h2 className="absolute text-[32px] font-semibold box-border caret-transparent h-px leading-[48px] outline-[3px] w-px overflow-hidden">
          {"Latest commit"}
        </h2>
        <div className="text-sm items-center box-border caret-transparent gap-x-2 flex grow leading-[21px] min-h-[auto] outline-[3px] break-words gap-y-2 w-max">
          <div className="items-center box-border caret-transparent flex flex-wrap min-h-[auto] min-w-[auto] outline-[3px] break-words md:flex-nowrap">
            <div className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words">
              <a
                href="/RomanBorys"
                className="text-blue-600 box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words underline-offset-[0.8px] hover:underline"
              >
                <img
                  alt="RomanBorys"
                  aria-label="RomanBorys"
                  src="https://avatars.githubusercontent.com/u/186104420?v=4&size=40"
                  className="aspect-[auto_20_/_20] shadow-[rgba(31,35,40,0.15)_0px_0px_0px_1px] box-border caret-transparent inline-block h-5 leading-[14px] max-w-full outline-[3px] break-words underline-offset-[0.8px] w-5 overflow-hidden ml-px mr-2 -mt-px rounded-[50%]"
                />
              </a>
              <a
                href="/RomanBorys/Java_FP/commits?author=RomanBorys"
                aria-label="commits by RomanBorys"
                className="text-neutral-800 font-semibold box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words underline-offset-[0.8px] text-nowrap hover:underline"
              >
                {"RomanBorys"}
              </a>
            </div>
            <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words"></span>
          </div>
          <div className="items-center box-border caret-transparent gap-x-2 hidden min-h-0 outline-[3px] break-words gap-y-2 md:flex md:min-h-[auto]">
            <div className="items-center box-border caret-transparent inline-flex max-w-full min-h-0 outline-[3px] break-words md:flex md:min-h-[auto]">
              <span className="box-border caret-transparent block max-w-fit min-h-0 min-w-[8.90723px] outline-[3px] break-words text-ellipsis text-nowrap overflow-hidden md:min-h-[auto]">
                <a
                  href="/RomanBorys/Java_FP/commit/8130086d628c431b37ada4bc045a5594233a5fc5"
                  className="box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                >
                  {"Fix CSV generation to pass tests"}
                </a>
              </span>
            </div>
          </div>
          <span className="text-xs box-border caret-transparent flex leading-[18px] min-h-[auto] min-w-[auto] outline-[3px] break-words md:hidden md:min-h-0 md:min-w-0">
            <div
              title="Jan 27, 2026, 11:21 PM UTC"
              className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap md:inline md:min-h-0 md:min-w-0"
            >
              <span className="caret-transparent outline-[3px] break-words text-nowrap">
                {"9 months ago"}
              </span>
              {"Jan 27, 2026"}
            </div>
          </span>
        </div>
        <div className="box-border caret-transparent gap-x-2 flex shrink-0 min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-2">
          <div className="items-center box-border caret-transparent hidden min-h-0 min-w-0 outline-[3px] break-words md:flex md:min-h-[auto] md:min-w-[auto]">
            <span className="box-border caret-transparent flex min-h-0 min-w-0 outline-[3px] break-words md:min-h-[auto] md:min-w-[auto]">
              <a
                aria-label="Commit 8130086"
                href="/RomanBorys/Java_FP/commit/8130086d628c431b37ada4bc045a5594233a5fc5"
                className="box-border caret-transparent block min-h-0 min-w-0 outline-[3px] break-words underline-offset-[0.8px] md:min-h-[auto] md:min-w-[auto] hover:text-blue-600 hover:underline hover:border-blue-600"
              >
                {"8130086"}
              </a>
              {" · "}
              <div
                title="Jan 27, 2026, 11:21 PM UTC"
                className="box-border caret-transparent block min-h-0 min-w-0 outline-[3px] break-words text-nowrap md:min-h-[auto] md:min-w-[auto]"
              >
                <span className="caret-transparent outline-[3px] break-words text-nowrap">
                  {"9 months ago"}
                </span>
                {"Jan 27, 2026"}
              </div>
            </span>
          </div>
          <div className="box-border caret-transparent gap-x-2 flex min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-2">
            <h2 className="absolute text-[32px] font-semibold box-border caret-transparent h-px leading-[48px] outline-[3px] w-px overflow-hidden">
              {"History"}
            </h2>
            <a
              href="/RomanBorys/Java_FP/commits/main/"
              className="text-neutral-800 font-medium items-center box-border caret-transparent gap-x-1 hidden h-7 justify-between min-h-0 min-w-max outline-[3px] break-words gap-y-1 text-center border px-2 rounded-md border-solid border-transparent md:flex md:min-h-[auto] hover:bg-slate-500/10"
            >
              <span className="content-center items-center box-border caret-transparent grid grow shrink-0 [grid-template-areas:'leadingVisual_text_trailingVisual'] grid-cols-[min-content_minmax(0px,auto)_min-content] justify-center min-h-0 min-w-0 outline-[3px] break-words md:min-h-[auto] md:min-w-[auto]">
                <span className="text-gray-600 box-border caret-transparent flex col-end-[leadingVisual] col-start-[leadingVisual] row-end-[leadingVisual] row-start-[leadingVisual] min-h-0 min-w-0 outline-[3px] break-words pointer-events-none mr-1 md:min-h-[auto] md:min-w-[auto]">
                  <img
                    src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-45.svg"
                    alt="Icon"
                    className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
                  />
                </span>
                <span className="box-border caret-transparent block col-end-[text] col-start-[text] row-end-[text] row-start-[text] leading-[19.5px] min-h-0 min-w-0 outline-[3px] break-words text-nowrap md:min-h-[auto] md:min-w-[auto]">
                  <span className="box-border caret-transparent outline-[3px] break-words text-nowrap">
                    {"68 Commits"}
                  </span>
                </span>
              </span>
            </a>
            <div className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words md:hidden md:min-h-0 md:min-w-0">
              <button
                type="button"
                className="appearance-none font-medium content-center items-center bg-transparent caret-transparent gap-x-1 inline-grid shrink-0 h-7 justify-center min-w-7 outline-[3px] break-words gap-y-1 text-center w-7 border px-2 py-0 rounded-md border-transparent hover:bg-slate-500/10"
              >
                <img
                  src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-46.svg"
                  alt="Icon"
                  className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
                />
              </button>
              <span className="absolute text-white bg-zinc-800 box-border caret-transparent hidden h-fit leading-[19.5px] max-w-[250px] outline-[3px] break-words text-center w-max m-auto px-2 py-1 rounded-md after:accent-auto after:box-border after:caret-transparent after:text-white after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-1 after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:break-words after:pointer-events-auto after:absolute after:text-center after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:bottom-full after:inset-x-0 after:font-mona_sans_vf">
                {"Open commit details"}
              </span>
            </div>
            <div className="box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words md:hidden md:min-h-0 md:min-w-0">
              <a
                aria-label="View commit history for this file."
                href="/RomanBorys/Java_FP/commits/main/"
                className="text-neutral-800 font-medium items-center box-border caret-transparent gap-x-1 flex h-7 justify-between min-h-[auto] min-w-max outline-[3px] break-words gap-y-1 text-center border px-2 rounded-md border-solid border-transparent md:inline-flex md:min-h-0 hover:bg-slate-500/10"
              >
                <span className="content-center items-center box-border caret-transparent grid grow shrink-0 [grid-template-areas:'leadingVisual_text_trailingVisual'] grid-cols-[min-content_minmax(0px,auto)_min-content] justify-center min-h-[auto] min-w-[auto] outline-[3px] break-words md:min-h-0 md:min-w-0">
                  <span className="text-gray-600 box-border caret-transparent flex col-end-[leadingVisual] col-start-[leadingVisual] row-end-[leadingVisual] row-start-[leadingVisual] min-h-[auto] min-w-[auto] outline-[3px] break-words pointer-events-none md:min-h-0 md:min-w-0">
                    <img
                      src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-45.svg"
                      alt="Icon"
                      className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
                    />
                  </span>
                </span>
              </a>
              <span
                role="tooltip"
                className="absolute text-white bg-zinc-800 box-border caret-transparent hidden h-fit leading-[19.5px] max-w-[250px] outline-[3px] break-words text-center w-max m-auto px-2 py-1 rounded-md after:accent-auto after:box-border after:caret-transparent after:text-white after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-1 after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:break-words after:pointer-events-auto after:absolute after:text-center after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:bottom-full after:inset-x-0 after:font-mona_sans_vf"
              >
                {"68 Commits"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
