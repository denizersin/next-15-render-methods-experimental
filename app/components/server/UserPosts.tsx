import { getUserPosts } from "@/app/utils";

export default async function UserPosts({ id, wait }: { id: string, wait?: number }) {
    const posts = await getUserPosts({ id, wait });
    return <div>
        {posts.map((post: any) => (
            <div key={post.id}>{post.title}</div>
        ))}
    </div>;
}