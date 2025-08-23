//app/(app)/api/user/[id]/route.ts

import { getUserById } from "@/app/utils";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    console.log('get user by id api route', id);
    const user = await getUserById({ id, wait: 1000 });
    return NextResponse.json(user);
}

