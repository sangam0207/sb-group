import { useState } from "react";
import { SERVICES, CONTACT, FOUNDERS, LIB_PLANS, GYM_PLANS, ALL_PLANS, CLASSES, BATCHES, MATERIALS, WHATSAPP } from "../data";
import { Head, ServiceForm } from "../components/Shared";

const init = { name: "", phone: "", service: "", plan: "", batch: "", cls: "", address: "", items: [], message: "" };
const Arrow = () => <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export default function Home() {
  const [v, setV] = useState(init);
  const plan = (id) => ALL_PLANS.find((p) => p.id === id);
  const fields = [
    { name: "name", label: "Your name" }, { name: "phone", label: "Mobile number" },
    { name: "service", label: "Choose a venture", type: "select", wide: true, options: SERVICES.map((s) => ({ value: s.id, label: s.name })) },
    { name: "plan", label: "Membership plan", type: "select", showIf: (x) => ["library", "gym"].includes(x.service), wide: true, options: (v.service === "gym" ? GYM_PLANS : LIB_PLANS).map((p) => ({ value: p.id, label: `${p.name} — ₹${p.price}/month` })) },
    { name: "batch", label: "Preferred gym batch", type: "select", showIf: (x) => x.service === "gym", options: BATCHES, wide: true },
    { name: "cls", label: "Admission class", type: "select", showIf: (x) => x.service === "school", options: CLASSES, wide: true },
    { name: "address", label: "Delivery / site address", showIf: (x) => x.service === "traders", wide: true },
    { name: "items", label: "Required materials", type: "checks", showIf: (x) => x.service === "traders", wide: true, options: MATERIALS.map((m) => m.name) },
    { name: "message", label: "Message", type: "textarea", required: false, wide: true, showIf: (x) => x.service !== "traders" },
  ];
  const build = (x) => x.service === "traders"
    ? `*Shristi Traders — Material Enquiry*\nName: ${x.name}\nMobile: ${x.phone}\nSite: ${x.address}\nMaterials: ${x.items.join(", ")}\n\nPlease share current rates and availability.`
    : `*SB GROUP — Enquiry*\nName: ${x.name}\nMobile: ${x.phone}\nVenture: ${SERVICES.find((s) => s.id === x.service)?.name}${x.plan ? `\nPlan: ${plan(x.plan)?.name} (₹${plan(x.plan)?.price}/month)` : ""}${x.batch ? `\nBatch: ${x.batch}` : ""}${x.cls ? `\nClass: ${x.cls}` : ""}${x.message ? `\nMessage: ${x.message}` : ""}`;
  const setValues = (fn) => setV((old) => { const next = typeof fn === "function" ? fn(old) : fn; return next.service !== old.service ? { ...next, plan: "", batch: "", cls: "", address: "", items: [] } : next; });

  return <>
    <section className="hero-noise relative overflow-hidden bg-[#071c18] text-white">
      <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
      <div className="relative mx-auto grid min-h-[calc(100vh-74px)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div className="animate-rise">
          <div className="eyebrow"><span /> Built on brotherhood. Driven by vision.</div>
          <h1 className="mt-7 font-display text-5xl font-semibold leading-[.95] tracking-[-.04em] sm:text-7xl lg:text-[6.5rem]">One bond.<br/><em className="font-normal text-[#e0b95f]">One legacy.</em></h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/65 sm:text-lg">Three brothers, one shared dream — building meaningful ventures that empower minds, strengthen bodies and shape brighter futures.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#/services" className="btn-gold">Explore our ventures <Arrow /></a><a href="#/enquiry" className="btn-ghost">Start an enquiry</a></div>
          <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-6 text-sm text-white/50"><div className="flex -space-x-2">{FOUNDERS.map((x) => <span key={x} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#071c18] bg-[#16463b] font-semibold text-[#e0b95f]">{x[0]}</span>)}</div><span>Founded by three brothers<br/><b className="font-medium text-white/80">United by purpose</b></span></div>
        </div>
        <div className="relative mx-auto w-full max-w-xl animate-rise-delayed">
          <div className="hero-artwork">
            <img src="/images/Brothers Together_ Building Dreams.png" alt="Three brothers united around SB Group's library, school, construction and fitness ventures" fetchPriority="high" />
            <div className="hero-artwork-shine" />
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0d2b25]/90 px-5 py-2 text-[10px] font-bold uppercase tracking-[.22em] text-[#e0b95f] backdrop-blur-xl">One bond · One vision · One legacy</div>
        </div>
      </div>
    </section>

    <section id="story" className="scroll-mt-20 overflow-hidden bg-[#f6f1e7] py-24 sm:py-32"><div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.8fr_1.2fr] lg:gap-24"><div><p className="section-kicker">The story behind SB GROUP</p><h2 className="mt-5 font-display text-4xl leading-tight text-[#10231f] sm:text-6xl">Three different minds.<br/><em className="text-[#a87a24]">One shared vision.</em></h2></div><div className="text-lg leading-8 text-[#4f5c57]"><p>SB GROUP is built on the strong bond, unity, trust and shared vision of three brothers — <b className="font-semibold text-[#10231f]">Saurabh Singh, Rishabh Singh and Shreyansh Singh.</b></p><p className="mt-5">More than a business organisation, it is a promise to build something meaningful, create opportunities and establish a lasting legacy for future generations.</p><div className="mt-10 grid grid-cols-3 gap-3">{FOUNDERS.map((x, i) => <div key={x} className="border-t border-[#b49b69]/40 pt-4"><span className="font-display text-2xl text-[#b38834]">0{i+1}</span><p className="mt-2 text-sm font-semibold leading-5 text-[#10231f]">{x}</p></div>)}</div></div></div></section>

    <section id="services" className="scroll-mt-20 bg-[#0a241e] py-24 text-white sm:py-32"><div className="mx-auto max-w-7xl px-5"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="section-kicker text-[#e0b95f]">Our business ventures</p><h2 className="mt-4 max-w-2xl font-display text-4xl sm:text-6xl">Built for every side of a better life.</h2></div><p className="max-w-sm text-sm leading-6 text-white/55">Education. Fitness. Construction. Four focused ventures, united by one standard of trust and excellence.</p></div><div className="mt-14 grid gap-5 md:grid-cols-2">{SERVICES.map((s, i) => <a key={s.id} href={`#/${s.id}`} className="venture-card group"><div className="relative h-72 overflow-hidden"><img src={s.image} alt={s.imageAlt} className="h-full w-full object-cover transition duration-700 group-hover:scale-110"/><div className="absolute inset-0 bg-gradient-to-t from-[#071c18] via-transparent to-transparent"/><span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs backdrop-blur-md">0{i+1}</span></div><div className="p-6"><p className="text-xs uppercase tracking-[.2em]" style={{color:s.color}}>{s.tag}</p><h3 className="mt-3 font-display text-2xl">{s.name}</h3><p className="mt-3 text-sm leading-6 text-white/55">{s.desc}</p><span className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#e0b95f]">Discover more <Arrow/></span></div></a>)}</div></div></section>

    <section className="bg-[#f6f1e7] py-24 sm:py-32"><div className="mx-auto max-w-7xl px-5"><Head title="Simple plans. Serious value." sub="Choose a membership that fits your routine and your goals." center/><div className="mt-14 grid gap-5 lg:grid-cols-3"><div className="pricing-panel lg:col-span-2"><p className="section-kicker">The Readers Point Library</p><div className="mt-6 divide-y divide-[#153b32]/10">{LIB_PLANS.map(p=><div key={p.id} className="flex items-center justify-between gap-4 py-5 first:pt-0"><div><p className="font-display text-xl text-[#10231f]">{p.name}</p><p className="text-sm text-[#64716c]">{p.note}</p></div><p className="shrink-0 text-2xl font-semibold text-[#10231f]">₹{p.price}<span className="text-xs font-normal text-[#64716c]">/mo</span></p></div>)}</div><a href="#/library" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#8a651e]">View library & book a seat <Arrow/></a></div><div className="pricing-panel bg-[#143d34] text-white"><p className="section-kicker text-[#e0b95f]">Fitness & Combo</p>{GYM_PLANS.map(p=><div key={p.id} className="mt-6 border-b border-white/10 pb-6 last:border-0"><p className="font-display text-xl">{p.name}</p><p className="mt-2 text-3xl font-semibold text-[#e0b95f]">₹{p.price}<span className="text-xs font-normal text-white/50">/month</span></p><p className="mt-1 text-sm text-white/50">{p.note}</p></div>)}<a href="#/gym" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#e0b95f]">Explore gym plans <Arrow/></a></div></div></div></section>

    <section className="relative overflow-hidden bg-[#d8aa4b] py-24 text-[#10231f]"><div className="absolute -right-16 -top-32 font-display text-[22rem] leading-none text-white/10">SB</div><div className="relative mx-auto max-w-5xl px-5 text-center"><p className="text-xs font-bold uppercase tracking-[.25em]">Our belief</p><blockquote className="mt-6 font-display text-4xl leading-tight sm:text-6xl">“Unity creates strength, trust builds relationships, and vision creates success.”</blockquote><p className="mt-7 font-semibold">Three Brothers. One Family. One Dream. One Legacy.</p></div></section>

    <section id="enquiry" className="scroll-mt-20 bg-[#071c18] py-24 text-white"><div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:items-start"><div><p className="section-kicker text-[#e0b95f]">Let’s connect</p><h2 className="mt-5 font-display text-5xl">Ready to begin?</h2><p className="mt-5 max-w-md leading-7 text-white/55">Choose your venture and send us your enquiry directly on WhatsApp. Our team will get back to you shortly.</p><div className="mt-8 text-sm text-white/55"><p>{CONTACT.address}</p><a className="mt-3 inline-block text-[#e0b95f]" href={`https://wa.me/${WHATSAPP}`}>Chat on WhatsApp →</a></div></div><ServiceForm title="Quick enquiry" sub="Tell us what you are interested in." fields={fields} values={v} setValues={setValues} onReset={()=>setV(init)} build={build}/></div></section>
  </>;
}
