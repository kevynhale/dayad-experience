import React from "react";

type PhoneListLayoutProps = {
  sidebar: React.ReactNode;
  list: React.ReactNode;
  details: React.ReactNode;
};

export function PhoneListLayout({ sidebar, list, details }: PhoneListLayoutProps) {
  return (
    <div className="flex h-full min-h-0 w-full bg-white">
      {/* Sidebar (left) */}
      <div className="flex flex-col min-w-[260px] max-w-[320px] w-[320px] border-r border-gray-200 bg-[#f7f7f7]">
        {sidebar}
      </div>
      {/* List (middle) */}
      <div className="flex-1 min-w-0 border-r border-gray-200 bg-white flex flex-col">
        {list}
      </div>
      {/* Details (right) */}
      <div className="min-w-[340px] max-w-[400px] w-[360px] bg-[#fafbfc] flex flex-col">
        {details}
      </div>
    </div>
  );
}