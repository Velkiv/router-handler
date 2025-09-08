import { NextRequest } from "next/server";
import { data } from "./data";

export async function GET(request: NextRequest) {
    const searchParam = request.nextUrl.searchParams;
    const query = searchParam.get('query');
    const filteredData = query ? data.filter((data) => data.name.includes(query)) 
    : data;
    return Response.json(filteredData)
}

export async function POST(request: Request) {
    //Mengambil data dari body request
    const item = await request.json();
    // Menambahkan data baru ke dalam body request
    const newItem = {
        id: data.length + 1,
        name: item.name,
    }
    // Mendorong data baru ke dalam body request
    data.push(newItem);

    return new Response(JSON.stringify(newItem), {
        headers : {'Content-Type': 'application/json'},
        status: 201,});
}