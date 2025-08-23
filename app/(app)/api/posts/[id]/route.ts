//app/(app)/api/posts/[id]/route.ts

import { getUserPosts } from "@/app/utils";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    console.log("getting user post route", id);
    const posts = await getUserPosts({ id, wait: 1000 });
    return NextResponse.json(posts);
}