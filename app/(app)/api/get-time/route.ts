import { getTime } from "@/app/utils";
import { NextResponse } from "next/server";

export async function GET() {
    console.log('get-time route')
    const time = await getTime()
    return NextResponse.json({ time })
}

