import {init,sql,hash,sign} from "@/lib/cms";
export async function POST(req:Request){await init();const b=await req.json();const s=sql();
if(b.action==="register"){const c=await s`SELECT COUNT(*)::int n FROM users`;
const setupOk=!!process.env.MASTER_SETUP_CODE&&b.setupCode===process.env.MASTER_SETUP_CODE;
if(c[0].n>0&&!setupOk)return Response.json({error:"Registration closed. Master setup code required."},{status:403});const role="master";
if(setupOk&&c[0].n>0){const r=await s`INSERT INTO users(name,email,password,role) VALUES(${b.name},${b.email.toLowerCase()},${hash(b.password)},'master') ON CONFLICT(email) DO UPDATE SET name=EXCLUDED.name,password=EXCLUDED.password,role='master' RETURNING id,role`;
return new Response(JSON.stringify({ok:true,role:"master"}),{headers:{"Content-Type":"application/json","Set-Cookie":`harare-city-center_session=${sign(r[0].id,r[0].role)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`}})}
try{const r=await s`INSERT INTO users(name,email,password,role) VALUES(${b.name},${b.email.toLowerCase()},${hash(b.password)},${role}) RETURNING id,role`;
return new Response(JSON.stringify({ok:true,role}),{headers:{"Content-Type":"application/json","Set-Cookie":`harare-city-center_session=${sign(r[0].id,r[0].role)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`}})}catch{return Response.json({error:"Email already registered"},{status:400})}}
const r=await s`SELECT * FROM users WHERE email=${b.email.toLowerCase()} AND password=${hash(b.password)}`;
if(!r.length)return Response.json({error:"Wrong email or password"},{status:401});
return new Response(JSON.stringify({ok:true,role:r[0].role}),{headers:{"Content-Type":"application/json","Set-Cookie":`harare-city-center_session=${sign(r[0].id,r[0].role)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`}})}

