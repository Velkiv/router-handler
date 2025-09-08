import { data } from "../data";

export async function GET(
    _request:Request, 
    { params }:{ params: Promise<{id:string}> }
) {
    const { id } = await params;
    const item = data.find((data)=> data.id === parseInt(id));
    return Response.json(item)
}

export async function PATCH(
    request:Request, 
    { params }:{ params: Promise<{id:string}> }
) {
    const { id } = await params;
    const body = await request.json();
    const { name } = body;

    const index =data.findIndex((data)=> data.id === parseInt(id));
    data[index].name = name;
    return Response.json(data[index]);

}

export async function DELETE(
    request:Request,
    { params } : { params: Promise<{id:string}> }
) {
    const { id } = await params;
    const index =data.findIndex((data)=> data.id === parseInt(id));
    const deletedItem = data[index];
    data.splice(index,1);
    return Response.json(deletedItem)
}