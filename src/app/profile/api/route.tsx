import { NextRequest } from "next/server";
import { headers, cookies } from "next/headers";

export async function ProfileRoute(request: NextRequest) {
    const requestHeader = new Headers(request.headers)
    console.log(requestHeader.get('Authorization'));

    return new Response('<h1>Profile Route, next.js 14 API Route!</h1>');
}