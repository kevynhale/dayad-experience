import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { WORKSPACE_USERS, WorkspaceUserRole } from '@/data/workspaceUsersModel';
import { Button } from '@/components/ui/button';
import { SIDENAV_WIDTH, TERTIARYNAV_WIDTH } from '@/components/ui/footerOffsets';
import { NavigationGuard } from '@/components/workspace/NavigationGuard';
import { Mail } from 'lucide-react';

function getInitials(firstName: string, lastName: string) {
  const first = firstName?.[0] || "";
  const last = lastName?.[0] || "";
  return (first + last).toUpperCase();
}

const ROLES: WorkspaceUserRole[] = ['Product', 'UX & Research', 'Training', 'Support', 'Sales', 'Admin'];

type WorkspaceUserDetailLayoutProps = {
  children: React.ReactNode;
  userName: string;
};

function WorkspaceUserDetailLayout({ children, userName }: WorkspaceUserDetailLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <span className="hover:underline cursor-pointer" onClick={() => window.history.back()}>Users</span>
        <span>&gt;</span>
        <span className="text-black">{userName}</span>
      </div>
      {children}
    </div>
  );
}

export default function UserDetail() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const user = WORKSPACE_USERS.find(u => u.id === userId);

  // For demo: allow role change and status change in local state
  const [role, setRole] = useState<WorkspaceUserRole>(user?.role || 'Support');
  const [status, setStatus] = useState(user?.status || 'active');
  const [deactivatedAt, setDeactivatedAt] = useState<Date | null>(
    status === 'deactivated' ? new Date() : null
  );
  const [dirty, setDirty] = useState(false);

  if (!user) {
    return (
      <div className="p-8">
        <div className="text-lg text-gray-500">User not found.</div>
        <Button className="mt-4" onClick={() => navigate('/goto-workspace/admin/users')}>
          Back to users
        </Button>
      </div>
    );
  }

  // Handlers
  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRole(e.target.value as WorkspaceUserRole);
    setDirty(true);
  };

  const handleActivate = () => {
    setStatus('active');
    setDeactivatedAt(null);
    setDirty(true);
  };

  const handleDeactivate = () => {
    setStatus('deactivated');
    setDeactivatedAt(new Date());
    setDirty(true);
  };

  const handleDiscard = () => {
    setRole(user.role);
    setStatus(user.status);
    setDeactivatedAt(user.status === 'deactivated' ? new Date() : null);
    setDirty(false);
  };

  const handleSave = () => {
    // In a real app, save changes here
    setDirty(false);
  };

  // Footer width calculation
  const leftOffset = SIDENAV_WIDTH + TERTIARYNAV_WIDTH;

  return (
    <WorkspaceUserDetailLayout userName={`${user.firstName} ${user.lastName}`}>
      {/* Header: Avatar, Name, Email */}
      <div className="flex items-center gap-6 px-8 pt-2 pb-8">
        {user.avatar ? (
          <img src={user.avatar} alt={user.firstName} className="w-20 h-20 rounded-full object-cover" />
        ) : (
          <span className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold text-gray-600">
            {getInitials(user.firstName, user.lastName)}
          </span>
        )}
        <div>
          <h1 className="text-3xl font-bold">{user.firstName} {user.lastName}</h1>
          <div className="flex items-center gap-2 text-gray-500 mt-1">
            <Mail className="w-4 h-4" />
            <span>{user.email}</span>
          </div>
        </div>
      </div>
      {/* Main content: two cards side by side */}
      <div className="flex flex-row gap-8 px-8">
        {/* Role card */}
        <div className="bg-gray-50 rounded-lg p-6 w-full max-w-xs flex flex-col">
          <div className="text-sm font-medium mb-2">Role</div>
          <select
            className="border border-gray-300 rounded px-3 py-2 text-base"
            value={role}
            onChange={handleRoleChange}
          >
            {ROLES.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        {/* Status card */}
        <div className="bg-gray-50 rounded-lg p-6 w-full max-w-xs flex flex-col">
          <div className="text-sm font-medium mb-2">Status</div>
          <div className="flex items-center gap-3 mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
              {status}
            </span>
            {status === 'deactivated' && (
              <Button size="sm" className="h-7 px-4" onClick={handleActivate}>
                Activate
              </Button>
            )}
            {status === 'active' && (
              <Button size="sm" variant="outline" className="h-7 px-4" onClick={handleDeactivate}>
                Deactivate
              </Button>
            )}
          </div>
          {status === 'deactivated' && deactivatedAt && (
            <div className="text-xs text-gray-500">
              Deactivated: {deactivatedAt.toLocaleString()}
            </div>
          )}
        </div>
      </div>
      {/* Sticky save footer with animation and correct padding/width */}
      <div
        className={`fixed bottom-0 z-50 bg-white border-t border-gray-200 flex justify-end items-center transition-all duration-300
          ${dirty ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-full pointer-events-none'}`}
        style={{
          left: leftOffset,
          right: 0,
          width: `calc(100vw - ${leftOffset}px)`,
          borderRadius: 0,
          boxShadow: 'none',
          margin: 0,
          padding: 0,
        }}
      >
        <div className="flex justify-end items-center gap-2 px-8 py-4 w-full">
          <Button variant="outline" className="mr-2" onClick={handleDiscard} disabled={!dirty}>
            Discard
          </Button>
          <Button onClick={handleSave} disabled={!dirty}>
            Save
          </Button>
        </div>
      </div>
      {/* Navigation guard for unsaved changes */}
      <NavigationGuard
        when={dirty}
        onSave={handleSave}
        onDiscard={handleDiscard}
      />
    </WorkspaceUserDetailLayout>
  );
}