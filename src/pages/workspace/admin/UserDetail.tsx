import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { WORKSPACE_USERS } from '@/data/workspaceUsersModel';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Mail, User, Briefcase, CheckCircle, XCircle } from 'lucide-react';

function getInitials(firstName: string, lastName: string) {
  const first = firstName?.[0] || "";
  const last = lastName?.[0] || "";
  return (first + last).toUpperCase();
}

export default function UserDetail() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const user = WORKSPACE_USERS.find(u => u.id === userId);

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

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Button variant="ghost" className="mb-6" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>
      <div className="flex items-center gap-6 mb-8">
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
          <div className="flex items-center gap-2 text-gray-500 mt-1">
            <Briefcase className="w-4 h-4" />
            <span className="capitalize">{user.role}</span>
          </div>
          <div className="text-sm mt-2">
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
              {user.status === 'active' ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-1 text-green-600" />
                  Active
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 mr-1 text-gray-500" />
                  {user.status}
                </>
              )}
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">User Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-gray-500 mb-1">First Name</div>
            <div className="text-base text-black">{user.firstName}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Last Name</div>
            <div className="text-base text-black">{user.lastName}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Email</div>
            <div className="text-base text-black">{user.email}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Role</div>
            <div className="text-base text-black capitalize">{user.role}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Status</div>
            <div className="text-base text-black capitalize">{user.status}</div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={() => navigate('/goto-workspace/admin/users')}>Back to users</Button>
        <Button variant="default" className="bg-black text-white">Edit User</Button>
        <Button variant="destructive">Deactivate</Button>
      </div>
    </div>
  );
}