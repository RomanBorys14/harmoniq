export const ReleasesPanel = () => {
  return (
    <div className="border-b-neutral-800 border-l-neutral-800 border-r-neutral-800 border-t-gray-300 box-border caret-transparent min-h-[auto] outline-[3px] break-words overflow-hidden py-4 border-t">
      <h2 className="text-base font-semibold box-border caret-transparent leading-6 outline-[3px] break-words mb-3">
        <span className="items-center box-border caret-transparent inline-flex outline-[3px] break-words">
          <a
            href="/RomanBorys/Java_FP/releases"
            className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] break-words underline-offset-[0.8px] hover:text-blue-600 hover:border-blue-600"
          >
            <span className="box-border caret-transparent outline-[3px] break-words underline-offset-[0.8px]">
              {"Releases"}
            </span>
          </a>
        </span>
      </h2>
      <div className="text-gray-600 text-xs box-border caret-transparent leading-[18px] outline-[3px] break-words">
        <span className="box-border caret-transparent outline-[3px] break-words">
          {"No releases published"}
        </span>
      </div>
    </div>
  );
};
