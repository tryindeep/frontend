


import { todos } from "@/lib/todo";
import { NextResponse } from "next/server";


export const  GET = async () => {
    return NextResponse.json (todos , {status : 200})
}

export const POST = async (request : Request) => {
    const body = await request.json()

    if
}
