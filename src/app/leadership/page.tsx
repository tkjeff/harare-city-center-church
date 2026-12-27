"use client";
import {useEffect,useState} from "react";
import {LEAD_DEF as def} from "../leadership-defaults";
function Card({x,main=false}:any){return <article className={"mx-auto w-full max-w-sm overflow-hidden rounded-3xl text-center shadow-sm ring-1 "+(main?"bg-[#0a1f44] text-white ring-amber-900":"bg-white ring-amber-100")}>
<img src={x.image||"/church.jpg"} alt={x.role} className="h-44 w-full object-cover"/><div className="p-6">
<p className={"text-xs font-black tracking-[.25em] "+(main?"text-amber-300":"text-[#c9a45c]")}>{x.role.toUpperCase()}</p>
<h3 className="mt-2 text-2xl font-black">{x.name||x.role}</h3><p className={"mt-2 leading-relaxed "+(main?"text-amber-100":"text-slate-600")}>{x.desc}</p></div></article>}
const Line=()=><div className="mx-auto h-12 w-1 bg-amber-300"/>;
export default function Leadership(){const [v,setV]=useState<any>(def);
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>{const c=j.content?.find((x:any)=>x.key==="leadership")?.value;if(c)setV({...def,...c,leaders:c.leaders?.length?c.leaders:def.leaders})}).catch(()=>{})},[]);
const by=(l:string)=>v.leaders.filter((x:any)=>x.level===l);
return <main className="bg-[#ffffff] text-[#061633]">
<section className="relative overflow-hidden"><img src={v.heroImage} alt="" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-[#061633]/95 to-[#081c3a]/40"/>
<div className="relative mx-auto max-w-[1500px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.35em] text-amber-300">SERVANT LEADERSHIP</p>
<h1 className="mt-4 text-6xl font-normal sm:text-7xl">{v.title}</h1><p className="mt-5 max-w-2xl text-xl leading-relaxed text-amber-100">{v.intro}</p></div></section>
<section className="mx-auto max-w-[1400px] px-6 py-16"><h2 className="text-center text-5xl font-normal text-[#081c3a]">Leadership Hierarchy</h2>
<div className="mt-14 grid gap-6">{by("pastor").map((x:any,i:number)=><Card key={i} x={x} main/>)}</div><Line/>
<div className="grid gap-6 md:grid-cols-3">{by("top").map((x:any,i:number)=><Card key={i} x={x}/>)}</div><Line/>
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{by("officer").map((x:any,i:number)=><Card key={i} x={x}/>)}</div><Line/>
<h3 className="text-center text-4xl font-normal text-[#081c3a]">Department Leaders</h3>
<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{by("department").map((x:any,i:number)=><Card key={i} x={x}/>)}</div>
{[["pastoral","Pastoral and Conference Positions"],["conference","Conference, Union and Division"],["institutional","Institutional and Ministry Careers"]].map(([lv,t]:any)=><div key={lv}><Line/><h3 className="text-center text-4xl font-normal text-[#081c3a]">{t}</h3><div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{by(lv).map((x:any,i:number)=><Card key={i} x={x}/>)}</div></div>)}
<div className="mx-auto mt-16 max-w-3xl rounded-3xl bg-[#0a1f44] p-9 text-center text-white"><h3 className="text-4xl font-black">Need Pastoral Help?</h3>
<p className="mt-3 text-amber-100">Request prayer, Bible study, visitation or speak to an elder.</p>
<div className="mt-6 flex flex-wrap justify-center gap-3"><a href="/prayer" className="rounded-full bg-white px-7 py-3.5 font-black text-[#0a1f44]">Request Prayer</a>
<a href="/contact" className="rounded-full bg-[#c9a45c] px-7 py-3.5 font-black text-[#061633]">Contact Leadership</a>
<a href="/visit" className="rounded-full border-2 border-white px-7 py-3.5 font-black">Plan Your Visit</a></div></div>
</section></main>}
