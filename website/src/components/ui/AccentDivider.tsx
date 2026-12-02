import React from "react";

export default function AccentDivider() {
  return (
    <div className="flex items-center gap-2 my-3.5 select-none" aria-hidden="true">
      <span className="w-10 h-1 rounded-full bg-gradient-to-r from-[#064E3B] to-[#10B981]" />
      <span className="w-2 h-2 rotate-45 rounded-[2px] bg-[#D97706] shadow-2xs" />
      <span className="w-14 h-[1.5px] rounded-full bg-gradient-to-r from-[#10B981]/45 to-transparent" />
    </div>
  );
}

