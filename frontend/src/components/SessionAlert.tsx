export const SessionAlert = () => {
  return (
    <div className="relative bg-white bg-[linear-gradient(rgb(255,248,197),rgb(255,248,197))] box-border caret-transparent hidden outline-[3px] break-words border-yellow-500/40 -mt-px px-4 py-5 border-b border-t border-solid">
      <img
        src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-21.svg"
        alt="Icon"
        className="text-yellow-700 box-border caret-transparent inline-block h-4 outline-[3px] align-text-bottom w-4 mr-3"
      />
      <span className="box-border caret-transparent hidden outline-[3px] break-words">
        {"You signed in with another tab or window. "}
        <a
          href=""
          className="text-blue-600 box-border caret-transparent outline-[3px] break-words underline underline-offset-[3.2px]"
        >
          {"Reload"}
        </a>
        {" to refresh your session."}
      </span>
      <span className="box-border caret-transparent hidden outline-[3px] break-words">
        {"You signed out in another tab or window. "}
        <a
          href=""
          className="text-blue-600 box-border caret-transparent outline-[3px] break-words underline underline-offset-[3.2px]"
        >
          {"Reload"}
        </a>
        {" to refresh your session."}
      </span>
      <span className="box-border caret-transparent hidden outline-[3px] break-words">
        {"You switched accounts on another tab or window. "}
        <a
          href=""
          className="text-blue-600 box-border caret-transparent outline-[3px] break-words underline underline-offset-[3.2px]"
        >
          {"Reload"}
        </a>
        {" to refresh your session."}
      </span>
      <button
        type="button"
        className="relative appearance-none text-gray-600 font-medium content-center items-center bg-transparent caret-transparent gap-x-1 grid float-right h-8 justify-center min-w-max outline-[3px] break-words gap-y-1 text-center w-8 bg-[position:0px_0px] -mt-1 p-0 rounded-md hover:bg-slate-500/10"
      >
        <img
          src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-22.svg"
          alt="Icon"
          className="text-yellow-700 box-border caret-transparent flex h-4 outline-[3px] pointer-events-none align-text-bottom w-4"
        />
      </button>
    </div>
  );
};
