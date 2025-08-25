import { getUserPosts } from "@/app/utils";
import RenderTypeIndicatorContainer from "../RenderTypeIndicator";

export default async function UserPosts({ id, wait }: { id: string, wait?: number }) {
    const posts = await getUserPosts({ id, wait });
    return <RenderTypeIndicatorContainer>
        {posts.map((post: any) => (
            <div key={post.id}>{post.title}</div>
        ))}
    </RenderTypeIndicatorContainer>;
}