import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { WORKSPACE_USERS, WorkspaceUser, WorkspaceUserRole } from '@/data/workspaceUsersModel';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ChevronRight } from 'lucide-react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const ROLES: WorkspaceUserRole[] = ['Product', 'UX & Research', 'Training', 'Support', 'Sales', 'Admin'];

export default function UserDetail() {
  const { userId } = useParams<{ userId: string }>();
  const userOrig = WORKSPACE_USERS.find(u => u.id === userId);

  // Local state for role, status, and activation/deactivation date
  const [user, setUser] = useState(() => {
    if (!userOrig) return null;
    // Add activation/deactivation date if not present
    return {
      ...userOrig,
      status: userOrig.status,
      role: userOrig.role,
      activationDate: userOrig.status === 'active' ? new Date() : undefined,
      deactivationDate: userOrig.status === 'deactivated' ? new Date() : undefined,
    };
  });

  if (!user) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold">User not found</h1>
        <Link to="/goto-workspace/admin/users" className="text-blue-600 hover:underline mt-4 inline-block">
          &larr; Back to Users
        </Link>
      </div>
    );
  }

  // Breadcrumbs: Only show "Users > John Doe"
  // (No app or left nav item)
  return (
    <div className="p-8">
      <div className="flex items-center text-sm text-gray-500 mb-4">
        <Link to="/goto-workspace/admin/users" className="hover:underline">Users</Link>
        <ChevronRight className="w-4 h-4 mx-1" />
        <span className="text-gray-700">{user.firstName} {user.lastName}</span>
      </div>

      <div className="flex items-center gap-6 mb-8">
        <Avatar className="w-24 h-24 text-4xl">
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{getInitials(`${user.firstName} ${user.lastName}`)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-4xl font-bold">{user.firstName} {user.lastName}</h1>
          <p className="text-lg text-gray-500">{user.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-600 mb-2">Role</h3>
          <Select value={user.role} onValueChange={role => setUser(u => u ? { ...u, role } : u)}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg flex flex-col gap-2">
          <h3 className="font-semibold text-gray-600 mb-2">Status</h3>
          <div className="flex items-center gap-3">
            <Badge variant={user.status === 'active' ? 'default' : 'secondary'} className={user.status === 'active' ? 'bg-green-100 text-green-800' : ''}>
              {user.status}
            </Badge>
            {user.status === 'active' ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setUser(u => u ? { ...u, status: 'deactivated', deactivationDate: new Date() } : u)}
              >
                Deactivate
              </Button>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setUser(u => u ? { ...u, status: 'active', activationDate: new Date() } : u)}
              >
                Activate
              </Button>
            )}
          </div>
          <div className="text-sm text-gray-500 mt-2">
            {user.status === 'active' && user.activationDate && (
              <>Activated: {user.activationDate.toLocaleString()}</>
            )}
            {user.status === 'deactivated' && user.deactivationDate && (
              <>Deactivated: {user.deactivationDate.toLocaleString()}</>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}