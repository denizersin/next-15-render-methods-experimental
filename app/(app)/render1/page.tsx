import ClientComponentA from "@/app/components/client/ClientComponentA";
import ClientOnly from "@/app/components/client/ClientOnly";
import UserList from "@/app/components/server/UserList";
import { getUsers } from "@/app/utils";
import { Suspense } from "react";



// Mark this page as dynamic (not static) in Next.js 15
export const dynamic = "force-dynamic";

export default async function Users() {
    const users = await getUsers({ wait: 2000 });

    return (
        <div>
            <div>
                {users.map((user: any) => (
                    <div key={user.id}>{user.name}</div>
                ))}
            </div>
            <ClientComponentA />
            <ClientOnly>
                <ClientComponentA />
            </ClientOnly>
            <Suspense fallback={<div>Loading...</div>}>
                <UserList />
            </Suspense>
        </div>
    );
}