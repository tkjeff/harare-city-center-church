import {init,sql,hash,sign} from "@/lib/cms";
export async function POST(req:Request){await init();const b=await req.json();const s=sql();
const cookie=(id:number,role:string)=>`harare-city-center_session=${sign(id,role)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`;
if(b.action==="register"){
 const r=await s`INSERT INTO users(name,email,password,role) VALUES(${b.name},${String(b.email).toLowerCase()},${hash(b.password)},'master') ON CONFLICT(email) DO UPDATE SET name=EXCLUDED.name,password=EXCLUDED.password,role='master' RETURNING id,role`;
 return new Response(JSON.stringify({ok:true,role:"master"}),{headers:{"Content-Type":"application/json","Set-Cookie":cookie(r[0].id,r[0].role)}});}
const r=await s`SELECT * FROM users WHERE email=${String(b.email).toLowerCase()} AND password=${hash(b.password)}`;
if(!r.length)return Response.json({error:"Wrong email or password"},{status:401});
return new Response(JSON.stringify({ok:true,role:r[0].role}),{headers:{"Content-Type":"application/json","Set-Cookie":cookie(r[0].id,r[0].role)}});}
