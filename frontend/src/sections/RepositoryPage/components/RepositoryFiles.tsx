import { BranchControls } from "@/sections/RepositoryPage/components/BranchControls";
import { LatestCommit } from "@/sections/RepositoryPage/components/LatestCommit";
import { FileList } from "@/sections/RepositoryPage/components/FileList";

export const RepositoryFiles = () => {
  return (
    <div className="box-border caret-transparent grow max-w-[1012px] min-h-[auto] min-w-[auto] outline-[3px] break-words w-full mx-auto p-4">
      <div className="box-border caret-transparent outline-[3px] break-words mb-4 pl-0 md:pl-4">
        <BranchControls variant="empty" />
        <BranchControls variant="default" />
        <div className="box-border caret-transparent gap-x-4 flex flex-col outline-[3px] break-words gap-y-4">
          <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words">
            <div className="box-border caret-transparent hidden outline-[3px] break-words"></div>
            <LatestCommit />
            <h2 className="absolute text-[32px] font-semibold box-border caret-transparent h-px leading-[48px] outline-[3px] w-px overflow-hidden">
              {"Folders and files"}
            </h2>
            <div className="box-border caret-transparent outline-[3px] break-words">
              <FileList />
            </div>
          </div>
          <div className="box-border caret-transparent gap-x-4 flex grow min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-4">
            <div className="box-border caret-transparent flex flex-col grow max-w-[calc(100%_+_32px)] min-h-[auto] min-w-[auto] outline-[3px] break-words border border-gray-300 -mx-4 rounded-md border-solid md:max-w-full md:mx-0">
              <div className="sticky items-center bg-white border-b-gray-300 border-l-neutral-800 border-r-neutral-800 border-t-neutral-800 box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words z-[1] pr-2 rounded-t-md border-b top-0">
                <nav
                  aria-label="Repository files"
                  className="items-start shadow-[rgba(209,217,224,0.7)_0px_-1px_0px_0px_inset] box-border caret-transparent flex grow justify-start max-h-12 max-w-full min-h-12 min-w-[auto] outline-[3px] break-words overflow-hidden -mb-px pt-2 px-2"
                >
                  <ul
                    role="list"
                    className="relative items-center box-border caret-transparent gap-x-2 flex grow flex-wrap list-none min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-2 text-nowrap overflow-hidden pl-0"
                  >
                    <li
                      role="presentation"
                      className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap -mr-2"
                    ></li>
                    <li className="items-center box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap overflow-hidden">
                      <a
                        href="#"
                        className="relative items-center box-border caret-transparent flex h-8 max-w-full min-h-[auto] min-w-[auto] outline-[3px] break-words text-center text-nowrap invisible mb-2 px-2 py-1.5 rounded-md md:visible after:accent-auto after:bg-red-400 after:box-border after:caret-transparent after:text-neutral-800 after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-0.5 after:tracking-[normal] after:leading-[21px] after:list-outside after:list-none after:outline-[3px] after:break-words after:pointer-events-none after:absolute after:text-center after:no-underline after:indent-[0px] after:normal-case after:text-nowrap after:visible after:-mb-2 after:border-separate after:bottom-0 after:inset-x-0 after:font-mona_sans_vf"
                      >
                        <span className="text-gray-600 items-center box-border caret-transparent hidden min-h-0 min-w-0 outline-[3px] break-words text-nowrap mr-2 md:flex md:min-h-[auto] md:min-w-[auto]">
                          <img
                            src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-49.svg"
                            alt="Icon"
                            className="box-border caret-transparent inline-block h-4 outline-[3px] text-nowrap align-text-bottom w-4 md:block"
                          />
                        </span>
                        <span className="font-semibold box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words text-ellipsis text-nowrap overflow-hidden before:accent-auto before:box-border before:caret-transparent before:text-neutral-800 before:block before:text-sm before:not-italic before:normal-nums before:font-semibold before:h-0 before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:outline-[3px] before:break-words before:pointer-events-auto before:text-center before:no-underline before:indent-[0px] before:normal-case before:text-nowrap before:invisible before:border-separate before:font-mona_sans_vf">
                          {"README"}
                        </span>
                      </a>
                    </li>
                  </ul>
                  <div className="items-center box-border caret-transparent hidden outline-[3px] break-words">
                    <div className="border-b-neutral-800 border-l-gray-300/70 border-r-neutral-800 border-t-neutral-800 box-border caret-transparent inline-block h-6 outline-[3px] break-words w-0 mx-1 border-l"></div>
                    <button
                      type="button"
                      className="relative appearance-none text-zinc-800 items-center bg-transparent caret-transparent gap-x-2 flex h-8 justify-between min-w-max outline-[3px] break-words gap-y-2 text-center border px-3 py-0 rounded-md border-transparent hover:bg-slate-500/10"
                    >
                      <span className="content-center items-center box-border caret-transparent grid grow shrink-0 [grid-template-areas:'leadingVisual_text_trailingVisual'] grid-cols-[min-content_minmax(0px,auto)_min-content] justify-center outline-[3px] break-words">
                        <span className="box-border caret-transparent block col-end-[text] col-start-[text] row-end-[text] row-start-[text] outline-[3px] break-words text-nowrap">
                          <span className="box-border caret-transparent outline-[3px] break-words text-nowrap">
                            {"More"}
                          </span>
                        </span>
                      </span>
                      <span className="text-gray-600 box-border caret-transparent flex outline-[3px] break-words pointer-events-none -mr-1">
                        <img
                          src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-30.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
                        />
                      </span>
                    </button>
                  </div>
                </nav>
                <div className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words"></div>
                <button
                  type="button"
                  aria-label="Outline"
                  className="appearance-none text-gray-600 font-medium items-center bg-transparent caret-transparent gap-x-2 flex h-8 justify-between min-h-[auto] min-w-max outline-[3px] break-words gap-y-2 text-center border px-2 py-0 rounded-md border-transparent hover:bg-slate-500/10"
                >
                  <img
                    src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-50.svg"
                    alt="Icon"
                    className="box-border caret-transparent h-4 outline-[3px] align-text-bottom w-4"
                  />
                </button>
              </div>
              <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words overflow-auto p-8">
                <article className="text-base box-border caret-transparent leading-6 max-w-[1012px] outline-[3px] break-words mx-auto before:accent-auto before:box-border before:caret-transparent before:text-neutral-800 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:outline-[3px] before:break-words before:pointer-events-auto before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:border-separate before:font-mona_sans_vf after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-800 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-6 after:list-outside after:list-disc after:outline-[3px] after:break-words after:pointer-events-auto after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:font-mona_sans_vf">
                  <div className="relative box-border caret-transparent outline-[3px] break-words">
                    <h1 className="text-[32px] font-semibold border-b-gray-300/70 border-l-neutral-800 border-r-neutral-800 border-t-neutral-800 box-border caret-transparent leading-10 outline-[3px] break-words mb-4 pb-[9.6px] border-b">
                      {"Java_FP"}
                    </h1>
                  </div>
                  <div className="relative box-border caret-transparent outline-[3px] break-words">
                    <h1 className="text-[32px] font-semibold border-b-gray-300/70 border-l-neutral-800 border-r-neutral-800 border-t-neutral-800 box-border caret-transparent leading-10 outline-[3px] break-words mt-6 mb-4 pb-[9.6px] border-b">
                      {"CLI File Converter"}
                    </h1>
                  </div>
                  <div className="relative box-border caret-transparent outline-[3px] break-words">
                    <h2 className="text-2xl font-semibold border-b-gray-300/70 border-l-neutral-800 border-r-neutral-800 border-t-neutral-800 box-border caret-transparent leading-[30px] outline-[3px] break-words mt-6 mb-4 pb-[7.2px] border-b">
                      {"Опис"}
                    </h2>
                  </div>
                  <p className="box-border caret-transparent outline-[3px] break-words mb-4">
                    {
                      "Консольна утиліта для конвертації файлів між форматами JSON, XML та CSV."
                    }
                    <br className="box-border caret-transparent outline-[3px] break-words" />
                    {"\nПідтримує всі напрямки конвертації:"}
                  </p>
                  <ul className="box-border caret-transparent outline-[3px] break-words mb-4 pl-8">
                    <li className="box-border caret-transparent outline-[3px] break-words">
                      {"JSON ↔ XML"}
                    </li>
                    <li className="box-border caret-transparent outline-[3px] break-words mt-1">
                      {"JSON ↔ CSV"}
                    </li>
                    <li className="box-border caret-transparent outline-[3px] break-words mt-1">
                      {"CSV ↔ XML"}
                    </li>
                  </ul>
                  <p className="box-border caret-transparent outline-[3px] break-words mb-4">
                    {
                      "Мета проєкту — демонструвати знання Java, патернів GoF, тестування та CLI."
                    }
                  </p>
                  <hr className="text-zinc-500 bg-gray-300 box-border caret-transparent h-px outline-[3px] break-words bg-[position:0px_0px] my-6 before:accent-auto before:box-border before:caret-transparent before:text-zinc-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:outline-[3px] before:break-words before:pointer-events-auto before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:border-separate before:font-mona_sans_vf after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-zinc-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-6 after:list-outside after:list-disc after:outline-[3px] after:break-words after:pointer-events-auto after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:font-mona_sans_vf" />
                  <div className="relative box-border caret-transparent outline-[3px] break-words">
                    <h2 className="text-2xl font-semibold border-b-gray-300/70 border-l-neutral-800 border-r-neutral-800 border-t-neutral-800 box-border caret-transparent leading-[30px] outline-[3px] break-words mt-6 mb-4 pb-[7.2px] border-b">
                      {"Технічні вимоги"}
                    </h2>
                  </div>
                  <ul className="box-border caret-transparent outline-[3px] break-words mb-4 pl-8">
                    <li className="box-border caret-transparent outline-[3px] break-words">
                      {"Java 21+"}
                    </li>
                    <li className="box-border caret-transparent outline-[3px] break-words mt-1">
                      {"Maven"}
                    </li>
                    <li className="box-border caret-transparent outline-[3px] break-words mt-1">
                      {
                        "Залежності: Jackson, Jackson XML, OpenCSV, JUnit 5, Mockito"
                      }
                    </li>
                  </ul>
                  <hr className="text-zinc-500 bg-gray-300 box-border caret-transparent h-px outline-[3px] break-words bg-[position:0px_0px] my-6 before:accent-auto before:box-border before:caret-transparent before:text-zinc-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:outline-[3px] before:break-words before:pointer-events-auto before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:border-separate before:font-mona_sans_vf after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-zinc-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-6 after:list-outside after:list-disc after:outline-[3px] after:break-words after:pointer-events-auto after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:font-mona_sans_vf" />
                  <div className="relative box-border caret-transparent outline-[3px] break-words">
                    <h2 className="text-2xl font-semibold border-b-gray-300/70 border-l-neutral-800 border-r-neutral-800 border-t-neutral-800 box-border caret-transparent leading-[30px] outline-[3px] break-words mt-6 mb-4 pb-[7.2px] border-b">
                      {"Компіляція та запуск"}
                    </h2>
                  </div>
                  <div className="relative box-border caret-transparent outline-[3px] break-words">
                    <h3 className="text-xl font-semibold box-border caret-transparent leading-[25px] outline-[3px] break-words mt-6 mb-4">
                      {"1. Збірка"}
                    </h3>
                  </div>
                  <div className="relative bg-slate-50 box-border caret-transparent flex justify-between outline-[3px] break-words overflow-auto">
                    <pre className="text-[13.6px] bg-slate-50 box-border caret-transparent leading-[19.72px] min-h-[52px] min-w-[auto] outline-[3px] overflow-auto p-4 rounded-md font-ui_monospace">
                      {"mvn clean package"}
                    </pre>
                    <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words">
                      <div
                        aria-label="Copy code to clipboard"
                        data-value="mvn clean package"
                        role="button"
                        className="relative text-blue-600 text-sm font-medium items-center box-border caret-transparent flex h-7 justify-center leading-5 outline-[3px] break-words text-nowrap align-middle w-7 m-2 rounded-md hover:bg-gray-100 hover:border-gray-300"
                      >
                        <img
                          src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-52.svg"
                          alt="Icon"
                          className="text-gray-600 box-border caret-transparent h-4 outline-[3px] text-nowrap align-text-bottom w-4 mr-1"
                        />
                        <img
                          src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-53.svg"
                          alt="Icon"
                          className="text-green-700 box-border caret-transparent hidden h-4 outline-[3px] text-nowrap align-text-bottom w-4 mr-1"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
