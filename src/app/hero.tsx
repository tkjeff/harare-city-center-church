"use client";
import {useEffect,useState} from "react";
export default function Hero(){
 const [cms,setCms]=useState<any>({});
 useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setCms(j.content?.find((c:any)=>c.key==="home")?.value||{})).catch(()=>{})},[]);
 const img=cms.heroImage||"/hero.jpg";
 const cards=[
  [cms.heroCard1Kicker||"Sabbath School",cms.heroCard1Time||"9:00",cms.heroCard1Text||"Saturdays\nStudy - Fellowship - Community","/visit"],
  [cms.heroCard2Kicker||"Divine Worship",cms.heroCard2Time||"11:00",cms.heroCard2Text||"Saturdays\nWorship - Word - Prayer","/visit"],
  [cms.heroCard3Kicker||"THIS SABBATH",cms.heroCard3Quote||"Come to me, all who are weary, and I will give you rest.",cms.heroCard3Text||"Matthew 11:28\nAll are welcome here.","/prayer"]];
 return <section className="relative min-h-screen overflow-hidden bg-[#061633]">
  <style>{`/* hero-full-bg */ header{position:fixed!important;top:0;left:0;right:0;background:linear-gradient(to bottom,rgba(6,22,51,.88),rgba(6,22,51,.45),transparent)!important;box-shadow:none!important;backdrop-filter:blur(2px)}`}</style>
  {cms.heroVideo?<video src={cms.heroVideo} autoPlay muted loop playsInline className="hero-drift absolute inset-0 h-full w-full object-cover"/>:
  <img data-edit="heroImage" src={img} alt="" className="hero-drift absolute inset-0 h-full w-full object-cover object-[72%_center] hero-drift"/>}
  <div className="absolute inset-0 bg-gradient-to-r from-[#061633]/95 via-[#061633]/65 to-[#061633]/10"/>
  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#061633] to-transparent"/>
  <div className="relative mx-auto max-w-[1500px] px-6 pb-10 pt-32 sm:pt-36">
   <p className="flex items-center gap-4 font-extrabold tracking-[.45em] text-[#c9a45c]">{cms.heroKicker||"WELCOME TO"}<span className="h-px w-24 bg-[#c9a45c]/70"/></p>
   <h1 data-edit="heroTitle" className="mt-5 font-serif text-6xl leading-[.95] text-white sm:text-7xl lg:text-8xl">
    <span className="italic text-[#e8cf9a]">{cms.heroTitleA||"Harare City Center"}</span><br/>{cms.heroTitleB||"SDA Church"}</h1>
   <p data-edit="heroSubtitle" className="mt-7 max-w-md text-lg leading-relaxed text-slate-100">{cms.heroSubtitle||"A place of grace, faith, and community - where we worship together, grow in His Word, and share His love with the world."}</p>
   <div className="mt-8 flex flex-wrap gap-4">
    <a href={cms.heroBtn1Link||"/visit"} className="rounded-full bg-[#c9a45c] px-8 py-4 font-black text-[#061633] shadow-xl hover:-translate-y-0.5">{cms.heroBtn1Label||"Plan Your Visit"} ?</a>
    <a href={cms.heroBtn2Link||"/resources"} className="rounded-full border border-[#c9a45c]/70 bg-white/10 px-8 py-4 font-black text-white backdrop-blur hover:-translate-y-0.5">{cms.heroBtn2Label||"Watch Sermons"}</a>
    <a href={cms.heroBtn3Link||"/events"} className="rounded-full border border-white/40 bg-white/5 px-8 py-4 font-black text-white backdrop-blur hover:-translate-y-0.5">{cms.heroBtn3Label||"OneVoice27"}</a></div>
   <div className="mt-8 border-l-2 border-[#c9a45c] pl-4 text-slate-100">
    <p className="italic">"{cms.heroVerse||"I will refresh the weary and satisfy the faint."}"</p>
    <p className="mt-1 text-sm font-bold">- {cms.heroVerseRef||"Jeremiah 31:25"}</p></div>
   <div className="mt-12 grid gap-5 md:grid-cols-3">
    {cards.map((c:any,i:number)=><a key={i} href={c[3]} className="rounded-[28px] border border-[#c9a45c]/35 bg-[#0a1f44]/55 p-7 text-white shadow-xl backdrop-blur-md transition hover:-translate-y-1">
     <p className="font-extrabold tracking-[.25em] text-[#c9a45c]">{i===2?c[0]:""}</p>
     <h3 className="font-serif text-3xl text-white">{i===2?"":c[0]}</h3>
     <p className={i===2?"mt-2 font-serif text-2xl italic leading-snug text-[#e8cf9a]":"mt-1 font-serif text-6xl text-white"}>{i===2?'"'+c[1]+'"':c[1]}</p>
     <p className="mt-4 whitespace-pre-line border-t border-[#c9a45c]/30 pt-4 leading-relaxed text-slate-200">{c[2]}</p>
     <span className="mt-3 block text-right font-black text-[#c9a45c]">?</span></a>)}
   </div>
   <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm font-bold text-slate-100">
    <span>?? {cms.heroAddress||"Harare City Center, Harare, Zimbabwe"}</span>
    <span>?? {cms.heroServices||"Sabbath Services Every Saturday"}</span>
    <span className="hidden sm:inline">? SCROLL</span>
    <span>{cms.heroChurchLine||"?entity-Seventh-day Adventist Church?canonical_name=Seventh-day Adventist Church?"} ?</span></div>
  </div></section>;
}

