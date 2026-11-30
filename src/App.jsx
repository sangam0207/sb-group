import { useEffect, useState } from "react";
import { SERVICES, CONTACT, WHATSAPP } from "./data";
import Home from "./pages/Home";
import Library from "./pages/Library";
import Gym from "./pages/Gym";
import School from "./pages/School";
import Traders from "./pages/Traders";

const PAGES = { library: Library, gym: Gym, school: School, traders: Traders };
const ANCHORS = { enquiry: "enquiry", contact: "enquiry", services: "services", story: "story" };
const NAV = [["Home", ""], ["Our Story", "story"], ...SERVICES.map((s) => [s.short, s.id])];
const getRoute = () => (window.location.hash.replace(/^#\/?/, "").split("/")[0] || "");

export default function App() {
  const [route, setRoute] = useState(getRoute());
  const [menu, setMenu] = useState(false);
  useEffect(() => { const on = () => setRoute(getRoute()); window.addEventListener("hashchange", on); return () => window.removeEventListener("hashchange", on); }, []);
  useEffect(() => {
    setMenu(false);
    const target = ANCHORS[route];
    requestAnimationFrame(() => target ? document.getElementById(target)?.scrollIntoView({ behavior: "smooth" }) : window.scrollTo({ top: 0 }));
    const s = SERVICES.find((x) => x.id === route);
    document.title = s ? `${s.name} | SB GROUP` : "SB GROUP | Three Brothers. One Legacy.";
  }, [route]);
  const Page = PAGES[route] || Home;
  const active = (id) => id === "" ? !PAGES[route] && !ANCHORS[route] : route === id;

  return <div className="min-h-screen bg-[#f6f1e7] font-sans text-stone-800 antialiased">
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071c18]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#/" className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8aa4b]/50 font-display text-lg font-bold text-[#e0b95f]">SB</span><span><b className="block font-display text-lg leading-none">SB GROUP</b><small className="text-[9px] uppercase tracking-[.2em] text-white/45">Built for generations</small></span></a>
        <nav className="hidden items-center gap-1 text-sm font-medium lg:flex" aria-label="Main">{NAV.map(([l,id])=><a key={l} href={`#/${id}`} aria-current={active(id)?"page":undefined} className={`rounded-md px-3 py-2 transition ${active(id)?"text-[#e0b95f]":"text-white/60 hover:text-white"}`}>{l}</a>)}</nav>
        <a href="#/enquiry" className="hidden rounded-full bg-[#d8aa4b] px-5 py-2.5 text-sm font-semibold text-[#071c18] hover:bg-[#ebc66f] lg:inline-flex">Enquire now</a>
        <button className="min-h-11 min-w-16 rounded border border-white/20 px-3 py-2 text-sm lg:hidden" onClick={()=>setMenu(!menu)} aria-expanded={menu}>{menu?"Close":"Menu"}</button>
      </div>
      {menu && <nav className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-white/10 px-5 py-2 lg:hidden">{[...NAV,["Enquire now","enquiry"]].map(([l,id])=><a key={l} href={`#/${id}`} className="flex min-h-11 items-center py-2.5 text-white/75">{l}</a>)}</nav>}
    </header>
    <main><Page/></main>
    <footer className="border-t border-white/10 bg-[#051511] py-14 text-white/60"><div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3"><div><p className="font-display text-2xl font-bold text-white">SB GROUP</p><p className="mt-2 font-display italic text-[#d9b05a]">United by Blood. Driven by Vision.</p></div><div><p className="font-semibold text-white">Our ventures</p><ul className="mt-3 space-y-2 text-sm">{SERVICES.map(s=><li key={s.id}><a href={`#/${s.id}`} className="hover:text-white">{s.name}</a></li>)}</ul></div><div className="text-sm"><p className="font-semibold text-white">Contact</p><p className="mt-3">{CONTACT.address}</p><p className="mt-2">{CONTACT.phones[0]} · {CONTACT.phones[1]}</p><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[#d9b05a] hover:underline">Message on WhatsApp →</a></div></div><p className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-5 pt-5 text-xs text-white/35">© 2026 SB GROUP · Three Brothers. One Legacy.</p></footer>
  </div>;
}
