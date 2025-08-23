import { NextResponse } from "next/server";
import { getConstant, wait } from "@/app/utils";

export async function GET() {
    console.log('get-constant route')
    const constant = await getConstant()
    return NextResponse.json({ constant })
}