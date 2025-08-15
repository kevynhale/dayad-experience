import { UserGroupsTable } from "@/components/UserGroupsTable";
import { useAccount } from "@/context/AccountContext";

export default function UserGroups() {
  const { data } = useAccount();
  return <UserGroupsTable initialGroups={data.userGroups} initialUsers={data.users} />;
}