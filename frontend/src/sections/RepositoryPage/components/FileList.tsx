export const FileList = () => {
  return (
    <table className="border-b-gray-300 border-l-gray-300 border-r-gray-300 border-t-neutral-800 caret-transparent outline-[3px] break-words table-fixed w-full overflow-hidden rounded-b-md border-b border-l border-r">
      <thead className="box-border caret-transparent h-0 leading-[0px] outline-[3px] break-words">
        <tr className="text-gray-600 text-[0px] box-border caret-transparent h-0 outline-[3px] break-words text-left align-middle p-4">
          <th className="font-bold bg-slate-50 box-border caret-transparent table-cell outline-[3px] break-words align-middle w-full pl-4 pr-0 py-0 rounded-tl-md md:hidden">
            <span className="font-semibold box-border caret-transparent outline-[3px] break-words">
              {"Name"}
            </span>
          </th>
          <th className="font-bold bg-slate-50 box-border caret-transparent hidden outline-[3px] break-words align-middle w-2/5 pl-4 pr-0 py-0 rounded-tl-md md:table-cell">
            <span className="font-semibold box-border caret-transparent outline-[3px] break-words">
              {"Name"}
            </span>
          </th>
          <th className="font-bold bg-slate-50 box-border caret-transparent hidden outline-[3px] break-words align-middle pl-4 pr-0 py-0 md:table-cell">
            <div
              title="Last commit message"
              className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden"
            >
              <span className="font-semibold box-border caret-transparent outline-[3px] break-words text-nowrap">
                {"Last commit message"}
              </span>
            </div>
          </th>
          <th className="font-bold bg-slate-50 box-border caret-transparent outline-[3px] break-words text-right align-middle w-[136px] px-4 py-0 rounded-tr-md">
            <div
              title="Last commit date"
              className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden"
            >
              <span className="font-semibold box-border caret-transparent outline-[3px] break-words text-nowrap">
                {"Last commit date"}
              </span>
            </div>
          </th>
        </tr>
      </thead>
      <tbody className="box-border caret-transparent outline-[3px] break-words">
        <tr className="box-border caret-transparent h-10 outline-[3px] break-words align-middle">
          <td className="box-border caret-transparent table-cell outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 md:hidden">
            <div className="items-center box-border caret-transparent gap-x-2.5 flex h-10 outline-[3px] break-words gap-y-1 pr-4">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-47.svg"
                alt="Icon"
                className="text-blue-400 box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
              />
              <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words overflow-hidden md:min-h-0 md:min-w-0">
                <div className="box-border caret-transparent outline-[3px] break-words">
                  <div className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden">
                    <a
                      title="src"
                      aria-label="src, (Directory)"
                      href="/RomanBorys/Java_FP/tree/main/src"
                      className="box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                    >
                      {"src"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td className="box-border caret-transparent hidden outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 md:table-cell">
            <div className="items-center box-border caret-transparent gap-x-2.5 flex h-10 outline-[3px] break-words gap-y-1 pr-4">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-47.svg"
                alt="Icon"
                className="text-blue-400 box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
              />
              <div className="box-border caret-transparent min-h-0 min-w-0 outline-[3px] break-words overflow-hidden md:min-h-[auto] md:min-w-[auto]">
                <div className="box-border caret-transparent outline-[3px] break-words">
                  <div className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden">
                    <a
                      title="src"
                      aria-label="src, (Directory)"
                      href="/RomanBorys/Java_FP/tree/main/src"
                      className="box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                    >
                      {"src"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td className="box-border caret-transparent hidden outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 md:table-cell">
            <div className="box-border caret-transparent outline-[3px] break-words">
              <div className="box-border caret-transparent max-w-full outline-[3px] break-words text-ellipsis text-nowrap overflow-hidden">
                <a
                  title="Fix CSV generation to pass tests"
                  href="/RomanBorys/Java_FP/commit/8130086d628c431b37ada4bc045a5594233a5fc5"
                  className="text-gray-600 box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                >
                  {"Fix CSV generation to pass tests"}
                </a>
              </div>
            </div>
          </td>
          <td className="box-border caret-transparent outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0">
            <div className="text-gray-600 box-border caret-transparent outline-[3px] break-words text-right pr-4">
              <div
                title="Jan 27, 2026, 11:21 PM UTC"
                className="box-border caret-transparent outline-[3px] break-words text-nowrap"
              >
                <span className="caret-transparent outline-[3px] break-words text-nowrap">
                  {"9 months ago"}
                </span>
                {"Jan 27, 2026"}
              </div>
            </div>
          </td>
        </tr>
        <tr className="box-border caret-transparent h-10 outline-[3px] break-words align-middle">
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent table-cell outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t md:hidden">
            <div className="items-center box-border caret-transparent gap-x-2.5 flex h-10 outline-[3px] break-words gap-y-1 pr-4">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-47.svg"
                alt="Icon"
                className="text-blue-400 box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
              />
              <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words overflow-hidden md:min-h-0 md:min-w-0">
                <div className="box-border caret-transparent outline-[3px] break-words">
                  <div className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden">
                    <a
                      title="target"
                      aria-label="target, (Directory)"
                      href="/RomanBorys/Java_FP/tree/main/target"
                      className="box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                    >
                      {"target"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent hidden outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t md:table-cell">
            <div className="items-center box-border caret-transparent gap-x-2.5 flex h-10 outline-[3px] break-words gap-y-1 pr-4">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-47.svg"
                alt="Icon"
                className="text-blue-400 box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
              />
              <div className="box-border caret-transparent min-h-0 min-w-0 outline-[3px] break-words overflow-hidden md:min-h-[auto] md:min-w-[auto]">
                <div className="box-border caret-transparent outline-[3px] break-words">
                  <div className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden">
                    <a
                      title="target"
                      aria-label="target, (Directory)"
                      href="/RomanBorys/Java_FP/tree/main/target"
                      className="box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                    >
                      {"target"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent hidden outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t md:table-cell">
            <div className="box-border caret-transparent outline-[3px] break-words">
              <div className="box-border caret-transparent max-w-full outline-[3px] break-words text-ellipsis text-nowrap overflow-hidden">
                <a
                  title="Fix CSV generation to pass tests"
                  href="/RomanBorys/Java_FP/commit/8130086d628c431b37ada4bc045a5594233a5fc5"
                  className="text-gray-600 box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                >
                  {"Fix CSV generation to pass tests"}
                </a>
              </div>
            </div>
          </td>
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t">
            <div className="text-gray-600 box-border caret-transparent outline-[3px] break-words text-right pr-4">
              <div
                title="Jan 27, 2026, 11:21 PM UTC"
                className="box-border caret-transparent outline-[3px] break-words text-nowrap"
              >
                <span className="caret-transparent outline-[3px] break-words text-nowrap">
                  {"9 months ago"}
                </span>
                {"Jan 27, 2026"}
              </div>
            </div>
          </td>
        </tr>
        <tr className="box-border caret-transparent h-10 outline-[3px] break-words align-middle">
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent table-cell outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t md:hidden">
            <div className="items-center box-border caret-transparent gap-x-2.5 flex h-10 outline-[3px] break-words gap-y-1 pr-4">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-48.svg"
                alt="Icon"
                className="text-gray-600 box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
              />
              <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words overflow-hidden md:min-h-0 md:min-w-0">
                <div className="box-border caret-transparent outline-[3px] break-words">
                  <div className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden">
                    <a
                      title="README.md"
                      aria-label="README.md, (File)"
                      href="/RomanBorys/Java_FP/blob/main/README.md"
                      className="box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                    >
                      {"README.md"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent hidden outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t md:table-cell">
            <div className="items-center box-border caret-transparent gap-x-2.5 flex h-10 outline-[3px] break-words gap-y-1 pr-4">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-48.svg"
                alt="Icon"
                className="text-gray-600 box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
              />
              <div className="box-border caret-transparent min-h-0 min-w-0 outline-[3px] break-words overflow-hidden md:min-h-[auto] md:min-w-[auto]">
                <div className="box-border caret-transparent outline-[3px] break-words">
                  <div className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden">
                    <a
                      title="README.md"
                      aria-label="README.md, (File)"
                      href="/RomanBorys/Java_FP/blob/main/README.md"
                      className="box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                    >
                      {"README.md"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent hidden outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t md:table-cell">
            <div className="box-border caret-transparent outline-[3px] break-words">
              <div className="box-border caret-transparent max-w-full outline-[3px] break-words text-ellipsis text-nowrap overflow-hidden">
                <a
                  title="Update README with project details and instructions\n\nAdded project description, technical requirements, and build instructions."
                  href="/RomanBorys/Java_FP/commit/b9110b77d0e8a342d0d3b89f45c7fc037276cbe3"
                  className="text-gray-600 box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                >
                  {"Update README with project details and instructions"}
                </a>
              </div>
            </div>
          </td>
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t">
            <div className="text-gray-600 box-border caret-transparent outline-[3px] break-words text-right pr-4">
              <div
                title="Jan 27, 2026, 9:36 PM UTC"
                className="box-border caret-transparent outline-[3px] break-words text-nowrap"
              >
                <span className="caret-transparent outline-[3px] break-words text-nowrap">
                  {"9 months ago"}
                </span>
                {"Jan 27, 2026"}
              </div>
            </div>
          </td>
        </tr>
        <tr className="box-border caret-transparent h-10 outline-[3px] break-words align-middle">
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent table-cell outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t md:hidden">
            <div className="items-center box-border caret-transparent gap-x-2.5 flex h-10 outline-[3px] break-words gap-y-1 pr-4">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-48.svg"
                alt="Icon"
                className="text-gray-600 box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
              />
              <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words overflow-hidden md:min-h-0 md:min-w-0">
                <div className="box-border caret-transparent outline-[3px] break-words">
                  <div className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden">
                    <a
                      title="pom.xml"
                      aria-label="pom.xml, (File)"
                      href="/RomanBorys/Java_FP/blob/main/pom.xml"
                      className="box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                    >
                      {"pom.xml"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent hidden outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t md:table-cell">
            <div className="items-center box-border caret-transparent gap-x-2.5 flex h-10 outline-[3px] break-words gap-y-1 pr-4">
              <img
                src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-48.svg"
                alt="Icon"
                className="text-gray-600 box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
              />
              <div className="box-border caret-transparent min-h-0 min-w-0 outline-[3px] break-words overflow-hidden md:min-h-[auto] md:min-w-[auto]">
                <div className="box-border caret-transparent outline-[3px] break-words">
                  <div className="box-border caret-transparent inline-block max-w-full outline-[3px] break-words text-ellipsis text-nowrap align-top overflow-hidden">
                    <a
                      title="pom.xml"
                      aria-label="pom.xml, (File)"
                      href="/RomanBorys/Java_FP/blob/main/pom.xml"
                      className="box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                    >
                      {"pom.xml"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent hidden outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t md:table-cell">
            <div className="box-border caret-transparent outline-[3px] break-words">
              <div className="box-border caret-transparent max-w-full outline-[3px] break-words text-ellipsis text-nowrap overflow-hidden">
                <a
                  title="Fix CSV generation to pass tests"
                  href="/RomanBorys/Java_FP/commit/8130086d628c431b37ada4bc045a5594233a5fc5"
                  className="text-gray-600 box-border caret-transparent outline-[3px] break-words text-nowrap hover:text-blue-600 hover:underline hover:border-blue-600"
                >
                  {"Fix CSV generation to pass tests"}
                </a>
              </div>
            </div>
          </td>
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent outline-[3px] break-words text-left align-middle pl-4 pr-0 py-0 border-t">
            <div className="text-gray-600 box-border caret-transparent outline-[3px] break-words text-right pr-4">
              <div
                title="Jan 27, 2026, 11:21 PM UTC"
                className="box-border caret-transparent outline-[3px] break-words text-nowrap"
              >
                <span className="caret-transparent outline-[3px] break-words text-nowrap">
                  {"9 months ago"}
                </span>
                {"Jan 27, 2026"}
              </div>
            </div>
          </td>
        </tr>
        <tr className="box-border caret-transparent hidden h-10 outline-[3px] break-words text-center align-middle border-gray-300 border-t">
          <td className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent outline-[3px] break-words align-middle p-0 border-t">
            <div className="box-border caret-transparent outline-[3px] break-words">
              <button className="appearance-none text-blue-600 bg-transparent caret-transparent outline-[3px] break-words underline-offset-[0.8px] text-nowrap p-0 hover:underline">
                {"View all files"}
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  );
};
