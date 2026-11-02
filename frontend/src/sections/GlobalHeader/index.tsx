import { MobileNavigationControls } from "@/sections/GlobalHeader/components/MobileNavigationControls";
import { GlobalNavigation } from "@/sections/GlobalHeader/components/GlobalNavigation";

export const GlobalHeader = () => {
  return (
    <header
      role="banner"
      className="relative text-white text-base bg-black box-border caret-transparent leading-6 outline-[3px] break-words w-full z-[99]"
    >
      <h2 className="absolute text-2xl font-semibold box-border caret-transparent h-px leading-9 outline-[3px] break-words text-nowrap w-px overflow-hidden">
        {"Navigation Menu"}
      </h2>
      <div className="items-center box-border caret-transparent flex flex-col h-full min-h-0 outline-[3px] break-words w-auto z-[1] mx-0 px-0 md:flex-row md:min-h-[68px] md:w-full md:mx-auto md:px-4">
        <MobileNavigationControls />
        <GlobalNavigation />
      </div>
      <div className="absolute border-b-zinc-900 box-border caret-transparent outline-[3px] break-words pointer-events-none translate-y-[100.0%] z-0 border-t-white border-x-white border-b bottom-0 inset-x-0"></div>
    </header>
  );
};
