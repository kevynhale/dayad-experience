import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus, Download, Trash2, User, UserCog, RefreshCw, Loader2 } from 'lucide-react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { CreateUserModal } from '@/components/workspace/CreateUserModal';
import { Badge } from '@/components/ui/badge';
import { getWorkspaceUsers, editWorkspaceUser, bulkEditWorkspaceUsers, deleteWorkspaceUsers, resetMockWorkspaceUsers, GetUsersParams, WorkspaceUser } from '@/lib/workspaceApi';

// Helper to check mock state for an API
function isMockEnabled(apiKey: string) {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    return config[apiKey] !== undefined ? !!config[apiKey] : true;
  } catch {
    return true;
  }
}

export default function Users() {
  const [users, setUsers] = useState<WorkspaceUser[]>([]);
  const [total, setTotal] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inviteLoading, setInviteLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [tableParams, setTableParams] = useState<GetUsersParams>({
    page: 1,
    pageSize: 25,
    sortBy: "firstName",
    sortDir: "asc",
    search: "",
    filter: {},
  });
  const [selected, setSelected] = useState<WorkspaceUser[]>([]);
  const navigate = useNavigate();

  // Fetch users from API
  const fetchUsers = useCallback(async (params: GetUsersParams) => {
    setLoading(true);
    try {
      const { users, total } = await getWorkspaceUsers(params);
      setUsers(users);
      setTotal(total);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers(tableParams);
  }, [fetchUsers, tableParams]);

  // Create user (mock only, for demo)
  const handleCreateUser = async (newUser: Omit<WorkspaceUser, 'id' | 'status' | 'avatar'>) => {
    setInviteLoading(true);
    // For demo, just reset mock data and refetch
    await new Promise(res => setTimeout(res, 1200));
    resetMockWorkspaceUsers();
    setInviteLoading(false);
    setIsModalOpen(false);
    // Optionally, you could call fetchUsers(tableParams) here if you want to refresh the table after invite
    // fetchUsers(tableParams);
  };

  // Bulk actions
  async function handleDelete(usersToDelete: WorkspaceUser[]) {
    setLoading(true);
    await deleteWorkspaceUsers(usersToDelete.map(u => u.id));
    fetchUsers(tableParams);
  }
  async function handleChangeStatus(usersToChange: WorkspaceUser[]) {
    const newStatus = prompt("Enter new status (active, deactivated):", usersToChange[0]?.status || "active");
    if (!newStatus) return;
    setLoading(true);
    await bulkEditWorkspaceUsers(usersToChange.map(u => u.id), { status: newStatus });
    fetchUsers(tableParams);
  }
  async function handleChangeRole(usersToChange: WorkspaceUser[]) {
    const newRole = prompt("Enter new role:", usersToChange[0]?.role || "Support");
    if (!newRole) return;
    setLoading(true);
    await bulkEditWorkspaceUsers(usersToChange.map(u => u.id), { role: newRole });
    fetchUsers(tableParams);
  }
  function handleExport(usersToExport: WorkspaceUser[]) {
    if (usersToExport.length === 0) return;
    const csv = [
      Object.keys(usersToExport[0]).join(","),
      ...usersToExport.map(u => Object.values(u).map(v => `"${String(v ?? "")}"`).join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "workspace-users.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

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

  // Bulk actions for selection mode
  const selectActions = [
    {
      label: "Change Role",
      icon: <UserCog className="w-4 h-4" />,
      onClick: (rows: WorkspaceUser[]) => handleChangeRole(rows),
    },
    {
      label: "Change Status",
      icon: <User className="w-4 h-4" />,
      onClick: (rows: WorkspaceUser[]) => handleChangeStatus(rows),
    },
    {
      label: "Delete",
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (rows: WorkspaceUser[]) => handleDelete(rows),
    },
    {
      label: "Export",
      icon: <Download className="w-4 h-4" />,
      onClick: (rows: WorkspaceUser[]) => handleExport(rows),
    },
    {
      label: "Reset Mock Data",
      icon: <RefreshCw className="w-4 h-4" />,
      onClick: () => { resetMockWorkspaceUsers(); fetchUsers(tableParams); },
    },
  ];

  // Table event handlers
  function handleTableChange(params: Partial<GetUsersParams>) {
    setTableParams(prev => ({ ...prev, ...params }));
  }

  // Show mock badge if mock is enabled for users
  const isUsersMock = isMockEnabled("api-users");

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold">Users</h1>
          {isUsersMock && (
            <span className="ml-2 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-semibold">Mock</span>
          )}
        </div>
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
          selectActions={selectActions}
          filterableColumns={[
            { key: "role", label: "Role" },
            { key: "status", label: "Status" },
          ]}
          loading={loading}
          total={total}
          page={tableParams.page}
          pageSize={tableParams.pageSize}
          onPageChange={page => handleTableChange({ page })}
          onPageSizeChange={pageSize => handleTableChange({ pageSize })}
          onSortChange={(sortBy, sortDir) => handleTableChange({ sortBy, sortDir })}
          onSearch={search => handleTableChange({ search })}
          onFilterChange={filter => handleTableChange({ filter })}
          onSelectionChange={setSelected}
        />
      </div>
      <CreateUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateUser}
        loading={inviteLoading}
      />
    </div>
  );
}