import { getUsers } from "@/app/utils";
import { NextRequest, NextResponse } from "next/server";





export async function GET(request: NextRequest) {
    console.log('user route')
    const { searchParams } = new URL(request.url);
    const wait = searchParams.get("wait");
    const users = await getUsers({ wait: wait ? parseInt(wait) : 0 });
    return NextResponse.json(users);
}



