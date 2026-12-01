import { NextRequest } from "next/server";

export async function GET(request:NextRequest) {
    return Response.json({
        name:"Ayan",
        age:21
    })
}

export async function POST(request:NextRequest) {
    const {name,role}=await request.json()
    return Response.json({
        name,
        role
    })
}