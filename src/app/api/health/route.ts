import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        console.log("Health endpoint payload: ", body)

        return NextResponse.json(
            {
            status: "ok",
            },
            {
                status: 200
            }
        )
    } catch (error) {
        console.error("Health endpoint error:", error);

        return NextResponse.json(
            {
                status: 'error',
                message: 'Invalid request payload'
            },
            {
                status: 400
            }
        )
    }
}