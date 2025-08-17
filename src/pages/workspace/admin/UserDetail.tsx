import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { WORKSPACE_USERS } from '@/data/workspaceUsersModel';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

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
    <div className="p-8 max-w-xl mx-auto">
      <Button variant="ghost" className="mb-6" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>
      <div className="flex items-center gap-6 mb-8">
        {user.avatar ? (
          <img src={user.avatar} alt={user.firstName} className="w-20 h-20 rounded-full object-cover" />
        ) : (
          <span className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold text-gray-600">
            {user.firstName[0]}
            {user.lastName[0]}
          </span>
        )}
        <div>
          <h1 className="text-3xl font-bold">{user.firstName} {user.lastName}</h1>
          <div className="text-gray-500">{user.email}</div>
          <div className="text-gray-500 capitalize">{user.role}</div>
          <div className="text-sm mt-1">
            <span className={`inline-block px-2 py-1 rounded-full ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
              {user.status}
            </span>
          </div>
        </div>
      </div>
      {/* Additional user details can go here */}
      <div className="text-gray-600">More user details and actions will be available soon.</div>
    </div>
  );
}