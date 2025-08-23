import RenderTypeIndicatorContainer from "@/app/components/RenderTypeIndicator";
import UserPosts from "@/app/components/server/UserPosts";
import UserList from "@/app/components/server/UserList";
import { getUserById } from "@/app/utils";
import Link from "next/link";
import { Suspense } from "react";

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const user = await getUserById({ id, wait: 1000 });
    return <div>
        <div>
            User id: {id} name: {user.name}
        </div>
        <div className="flex flex-col gap-2">

            <Link href="/users/1">User 1(Link)</Link>
            <Link href="/users/2">User 2(Link)</Link>
            <Link href="/users/3">User 3(Link)</Link>
        </div>
        <Suspense fallback={<div>Loading...</div>}>
            <UserPosts id={id} wait={3000} />
        </Suspense>
    </div>;
}   