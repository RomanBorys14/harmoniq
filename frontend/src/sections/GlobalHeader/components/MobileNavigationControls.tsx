export const MobileNavigationControls = () => {
  return (
    <div className="relative items-center box-border caret-transparent flex h-[52px] justify-between min-h-[auto] min-w-[auto] outline-[3px] break-words w-full z-[101] md:h-auto md:w-auto">
      <div className="items-center self-stretch border-l-zinc-900 border-r-zinc-900 box-border caret-transparent flex basis-14 shrink-0 justify-center min-h-[auto] min-w-[auto] order-3 outline-[3px] break-words border-y-white border-l border-r md:hidden md:min-h-0 md:min-w-0">
        <button
          type="button"
          aria-label="Toggle navigation"
          className="bg-transparent caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words text-center bg-[position:0px_0px] p-1 md:hidden md:min-h-0 md:min-w-0"
        >
          <img
            src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-1.svg"
            alt="Icon"
            className="box-border caret-transparent inline-block h-4 outline-[3px] align-text-bottom w-4"
          />
        </button>
      </div>
      <div className="items-center self-stretch border-r-zinc-900 box-border caret-transparent flex justify-center min-h-[auto] min-w-[auto] order-1 outline-[3px] break-words w-14 border-l-white border-y-white border-r md:w-auto md:border-r-white md:border-r-0">
        <a
          href="/"
          aria-label="Homepage"
          className="box-border caret-transparent flex min-h-[auto] min-w-[auto] order-2 outline-[3px] break-words mr-0 md:mr-4 hover:underline"
        >
          <img
            src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-2.svg"
            alt="Icon"
            className="box-border caret-transparent h-6 outline-[3px] align-text-bottom w-6 md:h-8 md:w-8"
          />
        </a>
      </div>
      <div className="items-center self-stretch border-l-zinc-900 box-border caret-transparent flex justify-center min-h-[auto] min-w-[auto] order-2 outline-[3px] break-words w-14 ml-auto border-r-white border-y-white border-l md:hidden md:min-h-0 md:min-w-0">
        <a
          href="/login?return_to=https%3A%2F%2Fgithub.com%2FRomanBorys%2FJava_FP"
          className="items-center backdrop-blur-[20px] box-border caret-transparent gap-x-3 flex shrink-0 justify-center min-h-8 min-w-[auto] outline-[3px] break-words gap-y-3 text-nowrap align-middle border bg-[position:0px_0px] px-3 rounded-md border-solid border-transparent md:inline-flex md:min-w-0 hover:bg-white/20 hover:border-white/10"
        >
          <span className="relative box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap md:min-h-0 md:min-w-0">
            <span className="text-sm font-medium box-border caret-transparent block tracking-[0.21px] leading-[21px] min-h-[auto] min-w-[auto] outline-[3px] break-words text-center text-nowrap font-mona_sans md:min-h-0 md:min-w-0">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-3.svg"
                alt="Icon"
                className="box-border caret-transparent inline-block h-4 outline-[3px] text-nowrap align-text-bottom w-4"
              />
            </span>
          </span>
        </a>
      </div>
    </div>
  );
};
