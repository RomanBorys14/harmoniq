import { FooterNavigation } from "@/sections/Footer/components/FooterNavigation";

export const Footer = () => {
  return (
    <footer
      role="contentinfo"
      className="text-gray-600 text-xs box-border caret-transparent leading-[18px] outline-[3px] break-words pt-12 pb-10 px-4"
    >
      <h2 className="absolute text-2xl font-semibold box-border caret-transparent h-px leading-9 outline-[3px] w-px overflow-hidden">
        {"Footer"}
      </h2>
      <div className="items-center box-border caret-transparent flex flex-col-reverse flex-wrap justify-center outline-[3px] break-words md:flex-row md:flex-nowrap">
        <div className="items-center box-border caret-transparent flex shrink-0 min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <a
            aria-label="GitHub Homepage"
            href="https://github.com/"
            className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words mr-2 hover:text-slate-500 hover:underline hover:border-slate-500"
          >
            <img
              src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-54.svg"
              alt="Icon"
              className="box-border caret-transparent inline-block h-6 outline-[3px] align-text-bottom w-6"
            />
          </a>
          <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words">
            {"\n        © 2026 GitHub, Inc.\n      "}
          </span>
        </div>
        <FooterNavigation />
      </div>
    </footer>
  );
};
