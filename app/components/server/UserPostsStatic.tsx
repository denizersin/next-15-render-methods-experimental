import { getUserPosts } from "@/app/utils";
import RenderTypeIndicatorContainer from "../RenderTypeIndicator";


export default async function UserPostsStatic({ id, wait }: { id: string, wait?: number }) {
    console.log('UserPostsStatic rendering on server')
    const posts = await getUserPosts({ id, wait });
    return <RenderTypeIndicatorContainer>
        {posts.map((post: any) => (
            <div key={post.id}>{post.title}</div>
        ))}
    </RenderTypeIndicatorContainer>;
}