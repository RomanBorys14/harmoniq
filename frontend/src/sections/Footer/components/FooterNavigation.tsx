export const FooterNavigation = () => {
  return (
    <nav
      aria-label="Footer"
      className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words"
    >
      <h3 className="absolute text-xl font-semibold box-border caret-transparent h-px leading-[30px] outline-[3px] w-px overflow-hidden">
        {"Footer navigation"}
      </h3>
      <ul className="box-border caret-transparent flex flex-wrap justify-center list-none outline-[3px] break-words mb-2 pl-0 md:mb-0">
        <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <a
            href="https://docs.github.com/site-policy/github-terms/github-terms-of-service"
            className="box-border caret-transparent outline-[3px] break-words hover:text-blue-600 hover:underline hover:border-blue-600"
          >
            {"Terms"}
          </a>
        </li>
        <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <a
            href="https://docs.github.com/site-policy/privacy-policies/github-privacy-statement"
            className="box-border caret-transparent outline-[3px] break-words hover:text-blue-600 hover:underline hover:border-blue-600"
          >
            {"Privacy"}
          </a>
        </li>
        <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <a
            href="https://github.com/security"
            className="box-border caret-transparent outline-[3px] break-words hover:text-blue-600 hover:underline hover:border-blue-600"
          >
            {"Security"}
          </a>
        </li>
        <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <a
            href="https://www.githubstatus.com/"
            className="box-border caret-transparent outline-[3px] break-words hover:text-blue-600 hover:underline hover:border-blue-600"
          >
            {"Status"}
          </a>
        </li>
        <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <a
            href="https://github.community/"
            className="box-border caret-transparent outline-[3px] break-words hover:text-blue-600 hover:underline hover:border-blue-600"
          >
            {"Community"}
          </a>
        </li>
        <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <a
            href="https://docs.github.com/"
            className="box-border caret-transparent outline-[3px] break-words hover:text-blue-600 hover:underline hover:border-blue-600"
          >
            {"Docs"}
          </a>
        </li>
        <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <a
            href="https://support.github.com/?tags=dotcom-footer"
            className="box-border caret-transparent outline-[3px] break-words hover:text-blue-600 hover:underline hover:border-blue-600"
          >
            {"Contact"}
          </a>
        </li>
        <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <div className="box-border caret-transparent block outline-[3px] break-words">
            <button
              type="button"
              className="bg-transparent caret-transparent outline-[3px] break-words text-center p-0 hover:text-blue-600 hover:underline hover:border-blue-600"
            >
              {"\n      Manage cookies\n    "}
            </button>
          </div>
        </li>
        <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mx-2">
          <div className="box-border caret-transparent block outline-[3px] break-words">
            <button
              type="button"
              className="bg-transparent caret-transparent outline-[3px] break-words text-left p-0 hover:text-blue-600 hover:underline hover:border-blue-600"
            >
              {"\n        Do not share my personal information\n      "}
            </button>
          </div>
        </li>
      </ul>
    </nav>
  );
};
