import CmsIntro from "../cms-intro";
const acts:any[]=[
["Counselling and Listening","https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&q=80","Marriage, family, grief, stress, anxiety, addiction or a heavy heart - you do not have to carry it alone. Sit with a trained, caring listener in a private, judgement-free space. What you share stays confidential.","Book Counselling","/contact"],
["Weekday Prayer Room","https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1200&q=80","Church is not only open on Sabbath. During the week, Center of Hope is a quiet place to pray, weep, worship and be prayed for - before work, at lunch, or on your way home.","Request Prayer","/prayer"],
["Youth Employment and Skills","https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80","CV writing, interview preparation, computer basics, job-search support, entrepreneurship guidance and mentorship for young people looking for work or starting something of their own.","Get Youth Support","/contact"],
["Scripture Union and Bible Study","https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80","Midweek Bible study, Scripture Union for school and college youth, prophecy studies and free Bible lessons for anyone who wants to know God deeper.","Join Bible Study","/beliefs"],
["Youth Mentorship","https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&q=80","Positive role models, life-skills, leadership training, Pathfinder and Master Guide values, and a safe community where young people are seen, guided and believed in.","Mentor a Young Person","/departments"],
["Community Help","https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200&q=80","Food parcels, clothing, visiting the sick and elderly, help in a crisis and practical love for neighbours in Harare city centre. We help members and non-members alike.","Ask for Help","/contact"],
["Women and Families","https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80","Support groups, parenting guidance, womens empowerment, family strengthening and a sisterhood that prays, learns and rises together.","Join a Group","/departments"],
["Health and Wellness","https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80","Health talks, wellness days, lifestyle guidance and wholistic living - body, mind and spirit - following the Adventist health message in a practical, caring way.","Health Programs","/events"],
["School Support","https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&q=80","Homework help, exam prayer, study skills, career guidance and encouragement for learners who need someone in their corner.","Support a Learner","/contact"],
["Recovery and New Beginnings","https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200&q=80","For anyone fighting addiction, shame or a broken past: grace, accountability, prayer and a community that believes your story is not over.","Start Again","/prayer"]];
export default function CenterOfHope(){return <main className="relative text-[#081c3a]"><CmsIntro k="page_center_of_hope" title="Center of Hope"/>
<section className="relative w-full overflow-hidden"><img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1800&q=80" alt="Center of Hope community help" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-[#061633]/95 via-[#081c3a]/80 to-transparent"/>
<div className="relative mx-auto max-w-[1300px] px-6 py-32 text-white sm:px-10"><p className="font-extrabold tracking-[.35em] text-amber-300">HARARE CITY CENTER SDA CHURCH</p>
<h1 className="mt-5 max-w-3xl text-6xl font-normal leading-tight sm:text-7xl">Center of Hope</h1>
<p className="mt-6 max-w-2xl text-xl leading-relaxed text-amber-100">Open during the week. Open to everyone. A place of prayer, counselling, practical help and new beginnings in the heart of Harare.</p>
<div className="mt-9 flex flex-wrap gap-4"><a href="/prayer" className="rounded-full bg-[#c9a45c] px-8 py-4 font-black text-[#061633]">I Need Prayer</a><a href="/contact" className="rounded-full border-2 border-white px-8 py-4 font-black text-white">I Need Help</a><a href="/giving" className="rounded-full border-2 border-[#c9a45c] px-8 py-4 font-black text-[#e8cf9a]">Partner With Us</a></div></div></section>

<section className="mx-auto max-w-4xl px-6 py-20 text-center"><p className="font-extrabold tracking-[.3em] text-[#b8912f]">WHAT IS CENTER OF HOPE?</p>
<h2 className="mt-4 text-5xl font-normal leading-tight">The Church, Open All Week For The Community</h2>
<p className="mt-7 text-lg leading-loose text-slate-600">Center of Hope is the community ministry of Harare City Center SDA Church (HCCC). On Sabbath we worship together. During the week, Center of Hope keeps the doors open for the city around us.</p>
<p className="mt-5 text-lg leading-loose text-slate-600">It is where a stressed worker can come and pray at lunch, where a young person without a job can get help with a CV and a mentor, where a family in crisis can find counselling, where learners gather for Scripture Union, and where anyone - member or not, Adventist or not - can find food, friendship, prayer and hope.</p>
<p className="mt-5 text-lg font-bold leading-loose text-[#0a1f44]">We do not only preach hope. We practice it, every week, person by person.</p>
<p className="mt-6 font-serif text-2xl italic text-[#b8912f]">"Come to me, all you who are weary and burdened, and I will give you rest." - Matthew 11:28</p></section>

<section className="bg-[#ffffff]/90 py-16"><div className="mx-auto max-w-[1400px] px-6">
<div className="text-center"><p className="font-extrabold tracking-[.3em] text-[#b8912f]">WHAT HAPPENS HERE</p><h2 className="mt-3 text-5xl font-normal">Activities and Support</h2></div>
<div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{acts.map((a:any)=><article key={a[0]} className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
<img src={a[1]} alt={a[0]} className="h-56 w-full object-cover"/><div className="p-7"><h3 className="text-2xl text-[#0a1f44]">{a[0]}</h3>
<p className="mt-3 leading-relaxed text-slate-600">{a[2]}</p><a href={a[4]} className="mt-5 inline-block rounded-full bg-[#b8912f] px-6 py-3 font-black text-white">{a[3]}</a></div></article>)}</div></div></section>

<section className="relative w-full overflow-hidden"><img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1800&q=80" alt="Community together" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-[#061633]/85"/><div className="relative mx-auto max-w-4xl px-6 py-24 text-center text-white">
<h2 className="text-5xl font-normal">You Are Welcome Here, Any Day Of The Week</h2>
<p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-amber-100">Need prayer, counselling, help for your youth, or a place to serve? Come as you are. Or partner with us so Center of Hope can help more families in Harare.</p>
<div className="mt-9 flex flex-wrap justify-center gap-4"><a href="/visit" className="rounded-full bg-white px-8 py-4 font-black text-[#b8912f]">Plan Your Visit</a><a href="/contact" className="rounded-full bg-[#c9a45c] px-8 py-4 font-black text-[#061633]">Contact Center of Hope</a><a href="/giving" className="rounded-full border-2 border-white px-8 py-4 font-black">Give / Volunteer</a></div>
</div></section></main>}
