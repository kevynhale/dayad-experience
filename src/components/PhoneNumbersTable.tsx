import React, { useState } from "react";
import { Button } from "@/components/ui/button";
// ... other imports ...
import { useNavigate } from "react-router-dom";

// ... unchanged code ...

export function PhoneNumbersTable({ phoneNumbers }: { phoneNumbers: PhoneNumberRow[] }) {
  // ... unchanged state ...
  const navigate = useNavigate();

  // ... unchanged code ...

  return (
    <div className="flex flex-col h-full min-h-0 w-full">
      {/* ... filterTabs, etc ... */}
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out">
          {/* ... search/selection bar ... */}
          <div className="flex flex-col flex-1 min-h-0 pb-0 min-w-0">
            <div
              className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 900 }}>
                <thead className="sticky top-0 z-10 bg-white">
                  {/* ... unchanged ... */}
                </thead>
                <tbody>
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={columnOrder.length} className="text-center py-8 text-gray-400">
                        No phone numbers found.
                      </td>
                    </tr>
                  )}
                  {paged.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer"
                      tabIndex={0}
                      style={{ userSelect: "none" }}
                      onClick={() => navigate(`/admin/phone-system/phone-numbers/${row.id}`)}
                    >
                      {columnOrder.map((colKey) => {
                        // ... unchanged ...
                        return null;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {/* Pagination ... */}
    </div>
  );
}