export type BranchControlsProps = {
  variant: string;
};

export const BranchControls = (props: BranchControlsProps) => {
  if (props.variant === "empty") {
    return (
      <div className="box-border caret-transparent flex outline-[3px] break-words gap-x-2 flex-col gap-y-2"></div>
    );
  }

  return (
    <div className="box-border caret-transparent flex outline-[3px] break-words grow justify-between pt-2 pb-4">
      <div className="box-border caret-transparent gap-x-2 flex min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-2">
        <div className="relative box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words">
          <button
            type="button"
            aria-label="main branch"
            className="appearance-none text-zinc-800 font-medium items-center bg-slate-50 shadow-[rgba(31,35,40,0.04)_0px_1px_0px_0px] caret-transparent gap-x-2 flex h-8 justify-between outline-[3px] break-words gap-y-2 text-center w-full border border-gray-300 px-3 py-0 rounded-md hover:bg-gray-100"
          >
            <span className="content-center items-center box-border caret-transparent grid grow shrink-0 [grid-template-areas:'leadingVisual_text_trailingVisual'] grid-cols-[min-content_minmax(0px,auto)_min-content] justify-center min-h-[auto] min-w-[auto] outline-[3px] break-words w-full">
              <span className="text-gray-600 box-border caret-transparent flex col-end-[leadingVisual] col-start-[leadingVisual] row-end-[leadingVisual] row-start-[leadingVisual] min-h-[auto] min-w-[auto] outline-[3px] break-words pointer-events-none mr-2">
                <img
                  src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-39.svg"
                  alt="Icon"
                  className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
                />
              </span>
              <span className="box-border caret-transparent block col-end-[text] col-start-[text] row-end-[text] row-start-[text] min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap mr-2">
                <div className="box-border caret-transparent flex outline-[3px] break-words text-nowrap w-full">
                  <div className="box-border caret-transparent max-w-20 min-h-[auto] outline-[3px] break-words text-ellipsis text-nowrap overflow-hidden md:max-w-none">
                    <span className="box-border caret-transparent outline-[3px] break-words text-nowrap">
                      {"main"}
                    </span>
                  </div>
                </div>
              </span>
              <span className="text-gray-600 box-border caret-transparent flex col-end-[trailingVisual] col-start-[trailingVisual] row-end-[trailingVisual] row-start-[trailingVisual] min-h-[auto] min-w-[auto] outline-[3px] break-words pointer-events-none">
                <img
                  src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-30.svg"
                  alt="Icon"
                  className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
                />
              </span>
            </span>
          </button>
          <div className="box-border caret-transparent hidden outline-[3px] break-words"></div>
        </div>
        <div className="box-border caret-transparent hidden min-h-0 min-w-0 outline-[3px] break-words md:flex md:min-h-[auto] md:min-w-[auto]">
          <a
            type="button"
            href="/RomanBorys/Java_FP/branches"
            className="text-gray-600 font-medium items-center box-border caret-transparent gap-x-2 inline-flex h-8 justify-between min-h-0 min-w-max outline-[3px] break-words gap-y-2 text-center border px-1 rounded-md border-solid border-transparent md:flex md:min-h-[auto] hover:bg-slate-500/10"
          >
            <span className="content-center items-center box-border caret-transparent grid grow shrink-0 [grid-template-areas:'leadingVisual_text_trailingVisual'] grid-cols-[min-content_minmax(0px,auto)_min-content] justify-center min-h-0 min-w-0 outline-[3px] break-words md:min-h-[auto] md:min-w-[auto]">
              <span className="box-border caret-transparent flex col-end-[leadingVisual] col-start-[leadingVisual] row-end-[leadingVisual] row-start-[leadingVisual] min-h-0 min-w-0 outline-[3px] break-words pointer-events-none mr-2 md:min-h-[auto] md:min-w-[auto]">
                <img
                  src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-39.svg"
                  alt="Icon"
                  className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
                />
              </span>
              <span className="box-border caret-transparent block col-end-[text] col-start-[text] row-end-[text] row-start-[text] min-h-0 min-w-0 outline-[3px] break-words text-nowrap md:min-h-[auto] md:min-w-[auto]">
                <span className="box-border caret-transparent outline-[3px] break-words text-nowrap">
                  <strong className="text-neutral-800 font-semibold box-border caret-transparent outline-[3px] break-words text-nowrap">
                    {"1"}
                  </strong>
                  {"Branch"}
                </span>
              </span>
            </span>
          </a>
          <a
            type="button"
            href="/RomanBorys/Java_FP/tags"
            className="text-gray-600 font-medium items-center box-border caret-transparent gap-x-2 inline-flex h-8 justify-between min-h-0 min-w-max outline-[3px] break-words gap-y-2 text-center border px-1 rounded-md border-solid border-transparent md:flex md:min-h-[auto] hover:bg-slate-500/10"
          >
            <span className="content-center items-center box-border caret-transparent grid grow shrink-0 [grid-template-areas:'leadingVisual_text_trailingVisual'] grid-cols-[min-content_minmax(0px,auto)_min-content] justify-center min-h-0 min-w-0 outline-[3px] break-words md:min-h-[auto] md:min-w-[auto]">
              <span className="box-border caret-transparent flex col-end-[leadingVisual] col-start-[leadingVisual] row-end-[leadingVisual] row-start-[leadingVisual] min-h-0 min-w-0 outline-[3px] break-words pointer-events-none mr-2 md:min-h-[auto] md:min-w-[auto]">
                <img
                  src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-40.svg"
                  alt="Icon"
                  className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
                />
              </span>
              <span className="box-border caret-transparent block col-end-[text] col-start-[text] row-end-[text] row-start-[text] min-h-0 min-w-0 outline-[3px] break-words text-nowrap md:min-h-[auto] md:min-w-[auto]">
                <span className="box-border caret-transparent outline-[3px] break-words text-nowrap">
                  <strong className="text-neutral-800 font-semibold box-border caret-transparent outline-[3px] break-words text-nowrap">
                    {"0"}
                  </strong>
                  {"Tags"}
                </span>
              </span>
            </span>
          </a>
        </div>
        <div className="box-border caret-transparent hidden outline-[3px] break-words">
          <a
            type="button"
            aria-label="Go to Branches page"
            href="/RomanBorys/Java_FP/branches"
            className="text-gray-600 font-medium items-center box-border caret-transparent gap-x-2 inline-flex h-8 justify-between min-w-max outline-[3px] break-words gap-y-2 text-center border px-3 rounded-md border-solid border-transparent hover:bg-slate-500/10"
          >
            <img
              src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-39.svg"
              alt="Icon"
              className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
            />
          </a>
          <a
            type="button"
            aria-label="Go to Tags page"
            href="/RomanBorys/Java_FP/tags"
            className="text-gray-600 font-medium items-center box-border caret-transparent gap-x-2 inline-flex h-8 justify-between min-w-max outline-[3px] break-words gap-y-2 text-center border px-3 rounded-md border-solid border-transparent hover:bg-slate-500/10"
          >
            <img
              src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-40.svg"
              alt="Icon"
              className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
            />
          </a>
        </div>
      </div>
      <div className="box-border caret-transparent gap-x-2 flex min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-2 pl-2">
        <div className="box-border caret-transparent gap-x-2 hidden min-h-0 min-w-0 outline-[3px] break-words gap-y-2 md:flex md:min-h-[auto] md:min-w-[auto]">
          <div className="box-border caret-transparent hidden outline-[3px] break-words"></div>
          <div className="box-border caret-transparent hidden min-h-0 min-w-0 outline-[3px] break-words md:flex md:min-h-[auto] md:min-w-[auto]">
            <div className="box-border caret-transparent min-h-0 min-w-0 outline-[3px] break-words md:min-h-[auto] md:min-w-[auto]">
              <span className="items-stretch bg-white bg-no-repeat shadow-[rgba(31,35,40,0.04)_0px_1px_0px_0px_inset] box-border caret-transparent flex leading-5 min-h-8 min-w-40 outline-[3px] break-words align-middle border border-gray-300 overflow-hidden bg-[position:calc(100%_-_8px)_50%] px-2 rounded-md border-solid">
                <span className="text-gray-600 self-center box-border caret-transparent block shrink-0 min-h-0 min-w-0 outline-[3px] break-words mr-2 md:min-h-[auto] md:min-w-[auto]">
                  <img
                    src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-41.svg"
                    alt="Icon"
                    className="box-border caret-transparent inline-block h-4 outline-[3px] align-text-bottom w-4"
                  />
                </span>
                <input
                  type="text"
                  aria-label="Go to file"
                  role="combobox"
                  placeholder="Go to file"
                  defaultValue=""
                  className="appearance-none bg-transparent box-border caret-transparent block min-h-0 min-w-0 outline-[3px] break-words w-full mr-2 px-0 md:min-h-[auto] md:min-w-[auto]"
                />
                <span className="text-gray-600 self-center box-border caret-transparent block shrink-0 min-h-0 min-w-0 outline-[3px] break-words md:min-h-[auto] md:min-w-[auto]"></span>
              </span>
            </div>
          </div>
          <div className="box-border caret-transparent flex outline-[3px] break-words md:hidden">
            <button
              type="button"
              className="appearance-none text-zinc-800 font-medium items-center bg-slate-50 shadow-[rgba(31,35,40,0.04)_0px_1px_0px_0px] caret-transparent gap-x-2 flex h-8 justify-between min-w-max outline-[3px] break-words gap-y-2 text-center border border-gray-300 px-3 py-0 rounded-md hover:bg-gray-100"
            >
              <span className="content-center items-center box-border caret-transparent grid grow shrink-0 [grid-template-areas:'leadingVisual_text_trailingVisual'] grid-cols-[min-content_minmax(0px,auto)_min-content] justify-center outline-[3px] break-words">
                <span className="box-border caret-transparent block col-end-[text] col-start-[text] row-end-[text] row-start-[text] outline-[3px] break-words text-nowrap">
                  {"Go to file"}
                </span>
              </span>
            </button>
          </div>
        </div>
        <button
          type="button"
          className="appearance-none text-white font-medium items-center bg-green-700 shadow-[rgba(31,35,40,0.04)_0px_1px_1px_0px,rgba(31,35,40,0.03)_0px_1px_2px_0px] caret-transparent gap-x-2 flex h-8 justify-between min-h-[auto] min-w-max outline-[3px] break-words gap-y-2 text-center border border-neutral-800/20 px-3 py-0 rounded-md hover:bg-green-800"
        >
          <span className="content-center items-center box-border caret-transparent grid grow shrink-0 [grid-template-areas:'leadingVisual_text_trailingVisual'] grid-cols-[min-content_minmax(0px,auto)_min-content] justify-center min-h-[auto] min-w-[auto] outline-[3px] break-words">
            <span className="box-border caret-transparent flex col-end-[leadingVisual] col-start-[leadingVisual] row-end-[leadingVisual] row-start-[leadingVisual] min-h-[auto] min-w-[auto] outline-[3px] break-words pointer-events-none mr-2">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-42.svg"
                alt="Icon"
                className="box-border caret-transparent hidden h-4 outline-[3px] align-text-bottom w-4 md:block"
              />
            </span>
            <span className="box-border caret-transparent block col-end-[text] col-start-[text] row-end-[text] row-start-[text] min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap mr-2">
              {"Code"}
            </span>
            <span className="box-border caret-transparent flex col-end-[trailingVisual] col-start-[trailingVisual] row-end-[trailingVisual] row-start-[trailingVisual] min-h-[auto] min-w-[auto] outline-[3px] break-words pointer-events-none">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-43.svg"
                alt="Icon"
                className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
              />
            </span>
          </span>
        </button>
        <div className="box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words md:hidden md:min-h-0 md:min-w-0">
          <button
            type="button"
            className="appearance-none text-gray-600 font-medium content-center items-center bg-slate-50 shadow-[rgba(31,35,40,0.04)_0px_1px_0px_0px] caret-transparent gap-x-2 grid shrink-0 h-8 justify-center min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-2 text-center w-8 border border-gray-300 p-0 rounded-md md:inline-grid md:min-h-0 md:min-w-0 hover:bg-gray-100"
          >
            <img
              src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-44.svg"
              alt="Icon"
              className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
            />
          </button>
          <span className="absolute text-white text-xs bg-zinc-800 box-border caret-transparent hidden h-fit leading-[19.5px] max-w-[250px] outline-[3px] break-words text-center w-max m-auto px-2 py-1 rounded-md after:accent-auto after:box-border after:caret-transparent after:text-white after:block after:text-xs after:not-italic after:normal-nums after:font-normal after:h-1 after:tracking-[normal] after:leading-[19.5px] after:list-outside after:list-disc after:outline-[3px] after:break-words after:pointer-events-auto after:absolute after:text-center after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:top-full after:inset-x-0 after:font-mona_sans_vf">
            {"Open more actions menu"}
          </span>
        </div>
      </div>
    </div>
  );
};
