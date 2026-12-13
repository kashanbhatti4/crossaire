import React from "react";

export default function EmergencyCallBar() {
  return (
    <div className="fixed top-20 left-0 w-full z-40 h-[76px] sm:h-[82px] bg-[#0B1726] px-4 sm:px-6 border-b border-white/10 shadow-md flex items-center">
      <div className="max-w-2xl lg:max-w-3xl w-full mx-auto grid grid-cols-2 gap-3 sm:gap-4">
        <a
          href="/request-a-quote?tab=emergency"
          className="bg-[#D62828] hover:bg-[#B91C1C] rounded-xl py-2 px-3 sm:py-2.5 sm:px-5 flex flex-col items-center justify-center text-center shadow-sm transition-colors"
        >
          <span className="inline-flex items-center gap-1.5 text-white font-bold text-[15px] sm:text-base leading-tight">
            <span className="w-2 h-2 rounded-full bg-white inline-block shrink-0" aria-hidden="true"></span>
            <span>Emergency</span>
          </span>
          <span className="text-white/90 text-xs sm:text-[13px] font-medium mt-0.5 leading-tight">
            Available 24/7
          </span>
        </a>

        <a
          href="tel:5717231406"
          className="bg-white hover:bg-slate-50 rounded-xl py-2 px-3 sm:py-2.5 sm:px-5 flex flex-col items-center justify-center text-center shadow-sm transition-colors"
        >
          <span className="inline-flex items-center gap-1.5 text-[#0C1A2B] font-bold text-[15px] sm:text-base leading-tight">
            <i className="fa-solid fa-phone text-[#1C6CCF] text-xs sm:text-sm"></i>
            <span>Call Us</span>
          </span>
          <span className="text-[#1C6CCF] text-xs sm:text-[13px] font-bold mt-0.5 leading-tight">
            571-723-1406
          </span>
        </a>
      </div>
    </div>
  );
}
