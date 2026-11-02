export const ErrorToast = () => {
  return (
    <div className="relative bg-[linear-gradient(rgb(255,235,233),rgb(255,235,233))] box-border caret-transparent hidden ml-[-487px] outline-[3px] break-words w-[974px] z-[9999] border border-rose-400/40 mr-[3px] px-4 py-5 rounded-md border-solid left-2/4 top-0">
      <img
        src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-55.svg"
        alt="Icon"
        className="text-red-600 box-border caret-transparent inline-block h-4 outline-[3px] align-text-top w-4 mr-3"
      />
      <button
        type="button"
        aria-label="Dismiss error"
        className="appearance-none text-black bg-transparent caret-transparent block float-right outline-[3px] break-words text-center bg-[position:0px_0px] -mt-1"
      >
        <img
          src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-56.svg"
          alt="Icon"
          className="text-red-600 box-border caret-transparent inline-block h-4 outline-[3px] align-text-bottom w-4"
        />
      </button>
      {"\n    You can’t perform that action at this time.\n  "}
    </div>
  );
};
