import { NextResponse } from "next/server";
import { getRandom, wait } from "@/app/utils";

export async function GET() {
    console.log('get-random route')
    const random = await getRandom()
    return NextResponse.json({ random })
}