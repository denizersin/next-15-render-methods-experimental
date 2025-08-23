import ClientOnly from "@/app/components/client/ClientOnly";
import HydrationIndicator, { ClientOnlyHydrationIndicator } from "@/app/components/client/HydrationIndicator";
import { detectRenderEnv, getTime, getUsers, isServer } from "@/app/utils";

export const dynamic = "force-static";

export default async function SSG() {
    console.log('SSG component rendering...', isServer())
    const users = await getUsers({ wait: 2000 });

    const time = await getTime()

    const renderEnv = detectRenderEnv()
    console.log('renderEnv', renderEnv)

    return <div>
        {users.map((user: any) => (
            <div key={user.id}>{user.name}</div>
        ))}

        server rendered time: {isServer() == 'server' ? new Date().toISOString() : 'not rendered on server'}
        <HydrationIndicator />

        <ClientOnlyHydrationIndicator />
        <div>now: {new Date().toISOString()}</div>
    </div>
}