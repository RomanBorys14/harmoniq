export const RepositoryBreadcrumbs = () => {
  return (
    <nav
      aria-label="Breadcrumbs"
      className="box-border caret-transparent flex h-8 justify-between min-h-[auto] min-w-[auto] outline-[3px] break-words w-full"
    >
      <ol className="box-border caret-transparent flex list-decimal min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap pl-0">
        <li className="box-border caret-transparent block list-none min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap after:accent-auto after:border-b-neutral-800 after:border-l-neutral-800 after:border-r-gray-600 after:border-t-neutral-800 after:box-border after:caret-transparent after:text-neutral-800 after:inline-block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-[11.2px] after:tracking-[normal] after:leading-[21px] after:list-outside after:list-none after:outline-[3px] after:break-words after:pointer-events-auto after:text-start after:no-underline after:indent-[0px] after:normal-case after:text-nowrap after:translate-x-[-0.226467px] after:translate-y-[0.845185px] after:rotate-[14.999994927869736deg] after:visible after:mx-[7px] after:border-separate after:border-r after:font-mona_sans_vf">
          <a
            href="/RomanBorys"
            className="items-center box-border caret-transparent inline-flex h-full leading-6 min-w-[26.7217px] outline-[3px] break-words text-nowrap px-1.5 py-1 rounded-md hover:bg-slate-500/10"
          >
            <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap">
              {"RomanBorys"}
            </span>
          </a>
        </li>
        <li className="box-border caret-transparent block list-none min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap">
          <a
            href="/RomanBorys/Java_FP"
            className="items-center box-border caret-transparent inline-flex h-full leading-6 min-w-[26.7217px] outline-[3px] break-words text-nowrap px-1.5 py-1 rounded-md hover:bg-slate-500/10"
          >
            <span className="font-semibold box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words text-ellipsis text-nowrap overflow-hidden">
              {"Java_FP"}
            </span>
          </a>
        </li>
      </ol>
    </nav>
  );
};
