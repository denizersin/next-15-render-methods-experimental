import { getUsers } from "@/app/utils";
import RenderTypeIndicatorContainer from "../RenderTypeIndicator";

export default async function UserList({ page }: { page?: number }) {
  console.log('UserList rendering on server')
  const users = await getUsers({ wait: 2000, page });
  return <RenderTypeIndicatorContainer>
    {users.map((user: any) => (
      <div key={user.id}>{user.name}</div>
    ))}
  </RenderTypeIndicatorContainer>;
}