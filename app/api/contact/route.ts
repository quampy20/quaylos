import { getDb } from "../../../db";
import { quoteRequests } from "../../../db/schema";

const clean=(value:unknown,max=2000)=>typeof value==="string"?value.trim().slice(0,max):"";
export async function POST(request:Request){
  try{
    const body=await request.json() as Record<string,unknown>;
    if(clean(body.website)) return Response.json({ok:true},{status:201});
    const name=clean(body.name,120),email=clean(body.email,200),projectType=clean(body.projectType,100),budget=clean(body.budget,100),description=clean(body.description);
    if(!name||!email||!projectType||!budget||!description||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({error:"Please complete all required fields."},{status:400});
    const db=getDb();
    await db.insert(quoteRequests).values({name,email,business:clean(body.business,200),projectType,budget,description});
    return Response.json({ok:true},{status:201});
  }catch{return Response.json({error:"Unable to save your request."},{status:500});}
}
