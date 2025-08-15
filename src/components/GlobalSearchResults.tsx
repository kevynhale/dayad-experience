import React from "react";
import { useAccount } from "@/context/AccountContext";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// Helper to get initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Helper to highlight matching text
function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const regex = new RegExp(`(${query})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <span key={i} className="bg-yellow-200 rounded-sm px-0.5">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

type GlobalSearchResultsProps = {
  query: string;
  onClose: () => void;
};

export function GlobalSearchResults({ query }: GlobalSearchResultsProps) {
  const { data } = useAccount();
  const users = data.users || [];

  const filteredUsers = React.useMemo(() => {
    if (!query) return [];
    const lowerCaseQuery = query.toLowerCase();
    return users
      .filter(
        (user) =>
          user.name.toLowerCase().includes(lowerCaseQuery) ||
          user.email.toLowerCase().includes(lowerCaseQuery) ||
          user.extension.includes(lowerCaseQuery)
      )
      .slice(0, 5); // Limit to 5 results for the dropdown
  }, [query, users]);

  const totalMatches = React.useMemo(() => {
    if (!query) return 0;
    const lowerCaseQuery = query.toLowerCase();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(lowerCaseQuery) ||
        user.email.toLowerCase().includes(lowerCaseQuery) ||
        user.extension.includes(lowerCaseQuery)
    ).length;
  }, [query, users]);

  if (filteredUsers.length === 0) {
    return (
        <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 z-50 overflow-hidden">
            <div className="p-4 text-center text-gray-500">No results found.</div>
        </div>
    );
  }

  return (
    <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 z-50 overflow-hidden">
      <div className="p-4">
        <h3 className="text-xs font-semibold text-gray-500 mb-2 px-2">Contacts</h3>
        <ul>
          {filteredUsers.map((user, index) => (
            <li key={user.id}>
              <button className="w-full text-left flex items-center gap-3 p-2 rounded-md hover:bg-gray-100">
                <Avatar className="w-9 h-9">
                  {user.avatar ? (
                    <AvatarImage src={user.avatar} alt={user.name} />
                  ) : (
                    <AvatarFallback className="bg-teal-500 text-white">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-black truncate">
                    <Highlight text={user.name} query={query} />
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    <Highlight text={user.email} query={query} /> | <Highlight text={user.extension} query={query} />
                  </div>
                </div>
              </button>
              {index < filteredUsers.length - 1 && <div className="border-b border-gray-100 my-1" />}
            </li>
          ))}
        </ul>
      </div>
      {totalMatches > 5 && (
        <div className="border-t border-gray-200">
          <button className="w-full text-center py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            View more results ({totalMatches - 5})
          </button>
        </div>
      )}
    </div>
  );
}