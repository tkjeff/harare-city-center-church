import {init,sql} from "@/lib/cms";
export async function GET(req:Request){
 if(new URL(req.url).searchParams.get("key")!=="hcc-reset-7f3k9x2m")return Response.json({error:"no"},{status:403});
 await init();const s=sql();await s`DELETE FROM users`;
 const c=await s`SELECT COUNT(*)::int n FROM users`;
 return Response.json({ok:true,users:c[0].n,message:"Users cleared. Register Master now."});}
