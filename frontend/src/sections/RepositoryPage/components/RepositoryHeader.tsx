import { RepositoryActions } from "@/sections/RepositoryPage/components/RepositoryActions";

export const RepositoryHeader = () => {
  return (
    <header className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words w-full px-4 md:px-8">
      <div className="box-border caret-transparent outline-[3px] break-words">
        <div className="box-border caret-transparent outline-[3px] break-words border-gray-300/70 py-4 border-b">
          <div className="items-center box-border caret-transparent gap-x-4 flex flex-wrap outline-[3px] break-words gap-y-1">
            <div className="box-border caret-transparent basis-full grow min-h-[auto] outline-[3px] break-words md:basis-[300px]">
              <div className="box-border caret-transparent outline-[3px] break-words">
                <div className="text-lg items-center box-border caret-transparent flex leading-[27px] outline-[3px] break-words md:text-xl md:leading-[30px]">
                  <img
                    alt="RomanBorys"
                    src="https://avatars.githubusercontent.com/u/186104420?s=60&v=4"
                    className="text-lg aspect-[auto_24_/_24] shadow-[rgba(31,35,40,0.15)_0px_0px_0px_1px] box-border caret-transparent shrink-0 h-6 leading-[18px] max-w-full min-h-[auto] min-w-[auto] outline-[3px] break-words w-6 overflow-hidden mr-2 rounded-[50%] md:text-xl md:leading-5"
                  />
                  <div
                    title="Java_FP"
                    className="text-lg box-border caret-transparent leading-[27px] max-w-full min-h-[auto] min-w-[auto] outline-[3px] text-clip text-wrap align-top overflow-visible mr-2 md:text-xl md:leading-[30px] md:break-words md:text-ellipsis md:text-nowrap md:overflow-hidden"
                  >
                    <strong className="text-lg font-semibold box-border caret-transparent leading-[27px] outline-[3px] text-wrap md:text-xl md:leading-[30px] md:break-words md:text-nowrap">
                      <a
                        href="/RomanBorys/Java_FP"
                        className="text-lg box-border caret-transparent leading-[27px] outline-[3px] underline-offset-[0.8px] text-wrap md:text-xl md:leading-[30px] md:break-words md:text-nowrap hover:underline"
                      >
                        {"Java_FP"}
                      </a>
                    </strong>
                  </div>
                  <span className="text-gray-600 text-xs font-medium items-center box-border caret-transparent flex h-5 leading-3 min-h-[auto] min-w-[auto] outline-[3px] break-words text-nowrap align-middle border border-gray-300/70 mr-1 px-1.5 rounded-[9999.01px] border-solid">
                    {"Public"}
                  </span>
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words">
              <RepositoryActions />
            </div>
          </div>
        </div>
        <div className="box-border caret-transparent block outline-[3px] break-words border-gray-300/70 border-b md:hidden">
          <div className="box-border caret-transparent outline-[3px] break-words overflow-hidden py-4">
            <h2 className="text-base font-semibold box-border caret-transparent leading-6 outline-[3px] break-words mb-3">
              <span className="box-border caret-transparent outline-[3px] break-words">
                {"About"}
              </span>
            </h2>
            <div className="text-gray-600 text-base italic box-border caret-transparent leading-6 outline-[3px] break-words my-3">
              <span className="box-border caret-transparent outline-[3px] break-words">
                {"No description, website, or topics provided."}
              </span>
            </div>
            <h3 className="absolute text-[32px] font-semibold box-border caret-transparent h-px leading-[48px] outline-[3px] w-px overflow-hidden">
              <span className="box-border caret-transparent outline-[3px]">
                {"Resources"}
              </span>
            </h3>
            <div className="box-border caret-transparent outline-[3px] break-words mt-2">
              <a
                href="#readme-ov-file"
                className="text-gray-600 box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px] hover:text-blue-600 hover:border-blue-600"
              >
                <img
                  src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-34.svg"
                  alt="Icon"
                  className="box-border caret-transparent inline-block h-4 outline-[3px] align-text-bottom w-4 mr-2"
                />
                <span className="box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px]">
                  {"Readme"}
                </span>
              </a>
            </div>
            <div className="box-border caret-transparent flex flex-col outline-[3px] break-words md:block md:flex-row">
              <div className="items-center box-border caret-transparent gap-x-4 flex flex-wrap min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-2 md:[align-items:normal] md:gap-x-[normal] md:block md:flex-nowrap md:min-h-0 md:min-w-0 md:gap-y-[normal]">
                <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] break-words mt-2 md:min-h-0 md:min-w-0">
                  <a
                    href="/RomanBorys/Java_FP/activity"
                    className="text-gray-600 box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px] hover:text-blue-600 hover:border-blue-600"
                  >
                    <img
                      src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-35.svg"
                      alt="Icon"
                      className="box-border caret-transparent inline-block h-4 outline-[3px] align-text-bottom w-4 mr-2"
                    />
                    <span className="box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px]">
                      {"Activity"}
                    </span>
                  </a>
                </div>
              </div>
              <div className="items-center box-border caret-transparent gap-x-4 flex flex-wrap min-h-[auto] min-w-[auto] outline-[3px] break-words gap-y-2 md:[align-items:normal] md:gap-x-[normal] md:block md:flex-nowrap md:min-h-0 md:min-w-0 md:gap-y-[normal]">
                <h3 className="absolute text-[32px] font-semibold box-border caret-transparent h-px leading-[48px] outline-[3px] w-px overflow-hidden">
                  <span className="box-border caret-transparent outline-[3px]">
                    {"Stars"}
                  </span>
                </h3>
                <div className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words mt-2 md:[align-items:normal] md:block md:min-h-0 md:min-w-0">
                  <span className="text-gray-600 box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words md:inline md:min-h-0 md:min-w-0">
                    <img
                      src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-36.svg"
                      alt="Icon"
                      className="box-border caret-transparent inline-block h-4 outline-[3px] align-text-bottom w-4 mr-2"
                    />
                    <strong className="font-semibold box-border caret-transparent outline-[3px] break-words">
                      {"0"}
                    </strong>
                    {" stars"}
                  </span>
                </div>
                <h3 className="absolute text-[32px] font-semibold box-border caret-transparent h-px leading-[48px] outline-[3px] w-px overflow-hidden">
                  <span className="box-border caret-transparent outline-[3px]">
                    {"Watchers"}
                  </span>
                </h3>
                <div className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words mt-2 md:[align-items:normal] md:block md:min-h-0 md:min-w-0">
                  <span className="text-gray-600 box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words md:inline md:min-h-0 md:min-w-0">
                    <img
                      src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-37.svg"
                      alt="Icon"
                      className="box-border caret-transparent inline-block h-4 outline-[3px] align-text-bottom w-4 mr-2"
                    />
                    <strong className="font-semibold box-border caret-transparent outline-[3px] break-words">
                      {"0"}
                    </strong>
                    {" watching"}
                  </span>
                </div>
                <h3 className="absolute text-[32px] font-semibold box-border caret-transparent h-px leading-[48px] outline-[3px] w-px overflow-hidden">
                  <span className="box-border caret-transparent outline-[3px]">
                    {"Forks"}
                  </span>
                </h3>
                <div className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] break-words mt-2 md:[align-items:normal] md:block md:min-h-0 md:min-w-0">
                  <a
                    href="/RomanBorys/Java_FP/forks"
                    className="text-gray-600 box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words underline-offset-[0.8px] md:inline md:min-h-0 md:min-w-0 hover:text-blue-600 hover:border-blue-600"
                  >
                    <img
                      src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/assets/icon-38.svg"
                      alt="Icon"
                      className="box-border caret-transparent inline-block h-4 outline-[3px] align-text-bottom w-4 mr-2"
                    />
                    <span className="box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px]">
                      <strong className="font-semibold box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px]">
                        {"0"}
                      </strong>
                    </span>
                    <span className="box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px]">
                      {" forks"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent outline-[3px] break-words mt-2">
              <a
                href="/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2FRomanBorys%2FJava_FP&report=RomanBorys+%28user%29"
                className="text-gray-600 box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px] hover:text-blue-600 hover:border-blue-600"
              >
                <span className="box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px]">
                  {"Report repository"}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent hidden outline-[3px] break-words"></div>
    </header>
  );
};
