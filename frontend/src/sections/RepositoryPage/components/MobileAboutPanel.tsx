export const MobileAboutPanel = () => {
  return (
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
  );
};
