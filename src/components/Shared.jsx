import { useState } from "react";
import { WHATSAPP, SERVICES } from "../data";

export const btn = "inline-flex min-h-12 items-center justify-center rounded-full bg-[#d8aa4b] px-6 py-3 text-center text-sm font-bold text-[#071c18] shadow-[0_10px_25px_rgba(216,170,75,.16)] transition hover:-translate-y-0.5 hover:bg-[#ebc66f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8aa4b] disabled:opacity-50";
export const btnLine = "inline-flex min-h-12 items-center justify-center rounded-full border border-[#143d34]/20 px-6 py-3 text-center text-sm font-bold text-[#143d34] transition hover:-translate-y-0.5 hover:border-[#b8892b] hover:text-[#8a6416]";
const input = "w-full rounded-xl border border-[#143d34]/15 bg-[#fbfaf7] px-4 py-3.5 text-sm text-stone-900 placeholder:text-stone-400 transition focus:border-[#b8892b] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#b8892b]/10";

export const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
export const sendWhatsApp = (msg) => window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
export const today = () => new Date().toISOString().slice(0, 10);

export const Head = ({ id, title, sub, light, center }) => (
  <div id={id} className={`scroll-mt-24 ${center ? "mx-auto text-center" : ""} max-w-2xl`}>
    <h2 className={`font-display text-3xl font-semibold tracking-[-.025em] md:text-5xl ${light ? "text-white" : "text-[#10231f]"}`}>{title}</h2>
    <div className={`mt-4 h-px w-16 bg-[#b8892b] ${center ? "mx-auto" : ""}`} />
    {sub && <p className={`mt-4 leading-relaxed ${light ? "text-white/70" : "text-stone-600"}`}>{sub}</p>}
  </div>
);

export const Check = ({ color = "#b8892b" }) => (
  <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" fill={color} aria-hidden><path d="M8 14.2 4.3 10.5l1.4-1.4L8 11.4l6.3-6.3 1.4 1.4z" /></svg>
);

function Field({ f, values, set }) {
  const v = values[f.name] ?? (f.type === "checks" ? [] : "");
  const opts = (f.options || []).map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const label = <span className="mb-1.5 block text-sm font-medium text-stone-700">{f.label}{f.required === false ? <span className="font-normal text-stone-400"> (optional)</span> : <span className="text-[#b8892b]"> *</span>}</span>;
  const wrap = f.wide ? "sm:col-span-2" : "";
  if (f.type === "checks") return (
    <fieldset className={wrap}>
      <legend className="mb-1.5 text-sm font-medium text-stone-700">{f.label} <span className="text-[#b8892b]">*</span></legend>
      <div className="flex flex-wrap gap-2">
        {opts.map((o) => {
          const on = v.includes(o.value);
          return (
            <label key={o.value} className={`min-h-11 cursor-pointer rounded-md border px-4 py-2.5 text-sm transition ${on ? "border-[#b8892b] bg-[#b8892b]/10 font-semibold text-[#8a6416]" : "border-stone-300 text-stone-700 hover:border-[#b8892b]"}`}>
              <input type="checkbox" className="sr-only" checked={on} onChange={() => set(f.name, on ? v.filter((x) => x !== o.value) : [...v, o.value])} />{o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
  return (
    <label className={`block ${wrap}`}>
      {label}
      {f.type === "select" ? (
        <select required={f.required !== false} className={input} value={v} onChange={(e) => set(f.name, e.target.value)}>
          <option value="">Chuniye</option>{opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : f.type === "textarea" ? (
        <textarea rows={3} required={f.required !== false} className={input} placeholder={f.placeholder} value={v} onChange={(e) => set(f.name, e.target.value)} />
      ) : (
        <input required={f.required !== false} type={f.type || "text"} min={f.min} inputMode={f.name === "phone" ? "numeric" : undefined} maxLength={f.name === "phone" ? 10 : undefined}
          className={input} placeholder={f.placeholder} value={v} onChange={(e) => set(f.name, f.name === "phone" ? e.target.value.replace(/\D/g, "") : e.target.value)} />
      )}
    </label>
  );
}

/* Har service ka form isi se bante hain. Submit par WhatsApp khulta hai. */
export function ServiceForm({ id, title, sub, fields, values, setValues, validate, build, price, note, onReset, cta = "WhatsApp par bhejein" }) {
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(null);
  const set = (k, val) => setValues((p) => ({ ...p, [k]: val }));
  const vis = fields.filter((f) => !f.showIf || f.showIf(values));
  const amount = price?.(values);

  const submit = (e) => {
    e.preventDefault();
    const phoneRequired = vis.some((f) => f.name === "phone" && f.required !== false);
    if (phoneRequired && !/^[6-9]\d{9}$/.test(values.phone || "")) return setErr("Please enter a valid 10-digit mobile number.");
    for (const f of vis) if (f.type === "checks" && !(values[f.name] || []).length) return setErr(`${f.label}: kam se kam ek chuniye.`);
    const problem = validate?.(values);
    if (problem) return setErr(problem);
    setErr("");
    const msg = build(values);
    setSent(msg);
    sendWhatsApp(msg);
  };

  return (
    <div id={id} className="min-w-0 scroll-mt-24 rounded-[1.75rem] border border-[#143d34]/10 bg-white p-5 shadow-[0_24px_70px_rgba(6,30,24,.1)] sm:p-7 md:p-9">
      <h3 className="font-display text-2xl font-semibold text-stone-900">{title}</h3>
      {sub && <p className="mt-1 text-sm text-stone-600">{sub}</p>}
      {sent ? (
        <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center">
          <p className="font-display text-xl font-semibold text-emerald-900">Aapki request WhatsApp par taiyar hai</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-emerald-900/80">WhatsApp mein message bhej dijiye, hum jaldi confirm karenge. Agar WhatsApp nahi khula to neeche button dabayein.</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <button className={btn} onClick={() => sendWhatsApp(sent)}>WhatsApp dobara kholein</button>
            <button className={btnLine} onClick={() => { setSent(null); onReset?.(); }}>Nayi request</button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2">{vis.map((f) => <Field key={f.name} f={f} values={values} set={set} />)}</div>
          {note && <div className="mt-5 rounded-lg bg-stone-50 px-4 py-3 text-sm text-stone-700">{note}</div>}
          {err && <p role="alert" className="mt-4 text-sm font-medium text-red-600">{err}</p>}
          <div className="mt-6 flex flex-col items-stretch gap-4 border-t border-stone-200 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            {amount ? <p className="text-3xl font-semibold text-stone-900">₹{amount}<span className="text-sm font-normal text-stone-500"> / month</span></p> : <span />}
            <button type="submit" className={btn}>{cta}</button>
          </div>
        </form>
      )}
    </div>
  );
}

/* Service page ka common layout: breadcrumb + header band + baaki services ki strip */
export function ServicePage({ s, intro, facts, children, cta = "Fill the form" }) {
  return (
    <>
      <div className="hero-noise relative overflow-hidden bg-[#071c18]" style={{ borderTop: `3px solid ${s.color}` }}>
        <div className="mx-auto grid max-w-6xl items-center gap-9 px-4 py-12 sm:px-5 md:grid-cols-[1.08fr_.92fr] md:gap-12 md:py-16 lg:gap-16 lg:py-20">
          <div className="min-w-0">
            <nav className="text-sm text-white/50" aria-label="Breadcrumb"><a href="#/" className="hover:text-white">Home</a> <span className="mx-1">/</span> <span className="text-white/80">{s.short}</span></nav>
            <p className="mt-6 text-sm font-semibold" style={{ color: s.color === "#2b5f9e" ? "#7fb2ea" : s.color === "#2f7a52" ? "#6cc596" : s.color === "#b4472f" ? "#ee8d75" : "#d9b05a" }}>{s.tag}</p>
            <h1 className="mt-1 break-words font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">{s.name}</h1>
            <p className="mt-2 font-display text-lg italic text-white/60">{s.tagline}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{intro}</p>
            <div className="mt-6 flex flex-wrap gap-2">{facts.map((x) => <span key={x} className="rounded-full border border-white/20 px-3.5 py-1 text-sm text-white/80">{x}</span>)}</div>
            <button onClick={() => go("form")} className={`${btn} mt-8 w-full sm:w-auto`}>{cta}</button>
          </div>
          <div className="relative order-first h-60 overflow-hidden rounded-[2rem] border border-white/10 bg-stone-900 shadow-[0_30px_80px_rgba(0,0,0,.35)] sm:h-80 md:order-last md:h-[26rem] lg:h-[30rem]">
            <img src={s.image} alt={s.imageAlt} fetchPriority="high" className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071c18]/45 via-transparent to-white/5" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
        </div>
      </div>
      {children}
      <section className="border-t border-[#143d34]/10 bg-[#eee8dc] py-16">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-display text-xl font-semibold text-stone-900">Explore our other services</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {SERVICES.filter((x) => x.id !== s.id).map((x) => (
              <a key={x.id} href={`#/${x.id}`} className="rounded-2xl border border-[#143d34]/10 bg-white px-5 py-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ borderTop: `3px solid ${x.color}` }}>
                <p className="font-semibold text-stone-900">{x.name}</p><p className="mt-0.5 text-sm text-stone-500">{x.tagline}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function PlanCard({ p, onPick, cta = "Ye plan chunein", active }) {
  return (
    <div className={`flex flex-col rounded-[1.5rem] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${active ? "border-2 border-[#b8892b] shadow-[0_18px_50px_rgba(184,137,43,.13)]" : "border border-[#143d34]/10 shadow-sm"}`}>
      <p className="h-5 text-xs font-semibold text-[#b8892b]">{p.badge || ""}</p>
      <h3 className="font-display text-lg font-semibold text-stone-900">{p.name}</h3>
      <p className="mt-3 text-3xl font-semibold text-stone-900">₹{p.price}<span className="text-xs font-normal text-stone-500"> /month</span></p>
      <p className="mt-2 text-sm text-stone-600">{p.note}</p>
      <ul className="mt-4 flex-1 space-y-2 text-sm text-stone-700">{p.perks.map((x) => <li key={x} className="flex gap-2"><Check />{x}</li>)}</ul>
      <button onClick={() => onPick(p.id)} className={`${active ? btn : btnLine} mt-6 w-full`}>{cta}</button>
    </div>
  );
}
