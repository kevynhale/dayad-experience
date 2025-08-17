import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { WORKSPACE_USERS, WorkspaceUser, generateWorkspaceUsers } from '@/data/workspaceUsersModel';
import { CreateUserModal } from '@/components/workspace/CreateUserModal';
import { faker } from '@faker-js/faker';
import { Badge } from '@/components/ui/badge';

export default function Users() {
  const [users, setUsers] = useState<WorkspaceUser[]>(WORKSPACE_USERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleCreateUser = (newUser: Omit<WorkspaceUser, 'id' | 'status' | 'avatar'>) => {
    const user: WorkspaceUser = {
      ...newUser,
      id: faker.string.uuid(),
      status: 'active',
      avatar: faker.image.avatar(),
    };
    setUsers(prev => [user, ...prev]);
  };

  const columns: ColumnDef<WorkspaceUser>[] = useMemo(() => [
    {
      accessorKey: 'firstName',
      header: 'Name',
      cell: (row) => `${row.firstName} ${row.lastName}`,
    },
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'role',
      header: 'Role',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (row) => (
        <Badge variant={row.status === 'active' ? 'default' : 'secondary'} className={row.status === 'active' ? 'bg-green-100 text-green-800' : ''}>
          {row.status}
        </Badge>
      ),
    },
  ], []);

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Users</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Invite User
        </Button>
      </div>
      <div className="flex-1 overflow-hidden">
        <SharedTable
          data={users}
          columns={columns}
          onRowClick={(user) => navigate(`/goto-workspace/admin/users/${user.id}`)}
        />
      </div>
      <CreateUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateUser}
      />
    </div>
  );
}