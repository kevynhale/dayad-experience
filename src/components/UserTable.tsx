import React, { useState, useRef, useLayoutEffect } from "react";
import { UserType } from "@/pages/Users";
import { Link } from "react-router-dom";

// Move PAGE_SIZE_OPTIONS to the top before any usage
const PAGE_SIZE_OPTIONS = [25, 50, 100];

type UserTableProps = {
  users: UserType[];
  sideNavExpanded?: boolean;
  onOpenTablePanel?: (props: any) => void;
  roles: { name: string }[];
  setUsers: React.Dispatch<React.SetStateAction<UserType[]>>;
};

function UserTable({
  users: usersProp,
  sideNavExpanded = true,
  onOpenTablePanel,
  roles,
  setUsers,
}: UserTableProps) {
  // Default users to empty array if undefined
  const users = usersProp ?? [];

  // Minimal rendering for demonstration
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Users</h1>
      <table className="min-w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center py-4 text-gray-500">
                No users found.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td className="border px-4 py-2">
                  <Link
                    to={`/people/users/${user.id}`}
                    className="text-blue-700 hover:underline"
                  >
                    {user.name}
                  </Link>
                </td>
                <td className="border px-4 py-2">{user.email}</td>
                <td className="border px-4 py-2">{user.status}</td>
                <td className="border px-4 py-2">{user.role}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export { UserTable };