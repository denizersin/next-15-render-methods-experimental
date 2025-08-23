import { getUsers } from "@/app/utils";

export default async function UserList({ page }: { page?: number }) {
  const users = await getUsers({ wait: 2000, page });
  return <div>
    {users.map((user: any) => (
      <div key={user.id}>{user.name}</div>
    ))}
  </div>;
}