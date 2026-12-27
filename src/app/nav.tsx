"use client";import {usePathname} from "next/navigation";import {useState} from "react";import {useSettings} from "./site-settings";
const DEF=[["About Us","/churches"],["Plan Your Visit","/visit"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Giving","/giving"],["Prayer","/prayer"],["Contact","/contact"]];
export default function Nav(){const s=useSettings();const path=usePathname();const [open,setOpen]=useState(false);
const links=s.menuLinks?String(s.menuLinks).split("\n").map((l:string)=>l.split("|").map(x=>x.trim())).filter((l:any)=>l[0]&&l[1]):DEF;
const size=Number(s.navSize||15),style=s.navStyle||"pill";
const btn=(active:boolean)=>"px-6 py-3 font-black tracking-wide transition "+(style==="text"?(active?"underline underline-offset-8":""):style==="outline"?"rounded-full border-2":"rounded-full "+(active?"shadow-md":"hover:bg-white"));
const btnStyle=(active:boolean):any=>({fontSize:size,color:active?(s.navActiveText||"#ffffff"):(s.navTextColor||"#081c3a"),background:active&&style!=="text"?(s.navActiveBg||"#b8912f"):"transparent",borderColor:s.navActiveBg||"#b8912f"});
return <nav className="relative flex items-center gap-2" style={{fontSize:size}}>
<a href="/" style={btnStyle(path==="/")} className={btn(path==="/")}>{s.homeLabel||"HOME"}</a>
<button onClick={()=>setOpen(!open)} className={btn(open||links.some((l:any)=>path.startsWith(l[1])))+" cursor-pointer"} style={btnStyle(open||links.some((l:any)=>path.startsWith(l[1])))}>{open?"CLOSE":(s.menuLabel||"MENU")}</button>
<a href="/login" style={{background:s.loginBg||"#ffffff",color:s.loginText||"#b8912f",borderColor:s.loginText||"#b8912f"}} className={style==="text"?"px-6 py-3 font-black tracking-wide text-[#b8912f]":"rounded-full border-2 border-[#b8912f] px-6 py-2.5 font-black tracking-wide text-[#b8912f] transition hover:bg-[#b8912f] hover:text-white"}>{s.loginLabel||"LOGIN"}</a>
{open&&<div className="absolute right-0 top-[calc(100%+14px)] z-[90] w-[min(92vw,560px)] overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-amber-100">
<div style={{background:s.menuPanelBg||"#0a1f44"}} className="px-7 py-5 text-white"><b className="text-xl">{s.menuTitle||"Harare City Center SDA Church"}</b><p className="text-sm text-amber-200">{s.menuSubtitle||"Growing in Faith. Living in Hope. Sharing Gods Love."}</p></div>
<div className="grid gap-1 p-4 sm:grid-cols-2">{links.map((l:any)=>
<a key={l[0]+l[1]} href={l[1]} onClick={()=>setOpen(false)} className={"rounded-2xl px-5 py-3.5 font-extrabold transition "+(path.startsWith(l[1])?"bg-[#b8912f] text-white":"text-[#081c3a] hover:bg-white")}>{l[0]}</a>)}
</div>
<div className="grid grid-cols-2 gap-3 bg-[#ffffff] p-4">
<a href="/visit" className="rounded-full bg-white px-5 py-3 text-center font-black text-[#0a1f44]">Plan Visit</a>
<a href="/prayer" className="rounded-full bg-[#c9a45c] px-5 py-3 text-center font-black text-[#061633]">Request Prayer</a></div>
</div>}
</nav>}

