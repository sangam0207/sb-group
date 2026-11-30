import { useState } from "react";
import { SERVICES, GYM_PLANS, FREE_SEATS, BATCHES } from "../data";
import { ServicePage, ServiceForm, PlanCard, Head, go, today } from "../components/Shared";

const s = SERVICES[1];
const init = { name: "", phone: "", gender: "", plan: "gym", batch: "", goal: "", date: "", seat: "" };
const FEATURES = [["Unisex facility", "Ladies aur gents dono ke liye surakshit aur comfortable space."], ["Modern equipment", "Strength aur cardio training ki poori range."], ["Personal training", "Aapke goal ke hisaab se trainer aur plan."], ["Result driven", "Progress track hota hai, sirf attendance nahi."]];

export default function Gym() {
  const [v, setV] = useState(init);
  const plan = GYM_PLANS.find((p) => p.id === v.plan);
  const fields = [
    { name: "name", label: "Poora naam" },
    { name: "phone", label: "Mobile number" },
    { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"] },
    { name: "plan", label: "Plan", type: "select", options: GYM_PLANS.map((p) => ({ value: p.id, label: `${p.name} — ₹${p.price}` })) },
    { name: "batch", label: "Batch", type: "select", options: BATCHES },
    { name: "goal", label: "Aapka goal", type: "select", options: ["Weight loss", "Muscle gain", "General fitness", "Personal training"] },
    { name: "date", label: "Shuru hone ki date", type: "date", min: today() },
    { name: "seat", label: "Library seat (combo ke liye)", type: "select", showIf: (x) => x.plan === "combo", options: FREE_SEATS.map((n) => ({ value: String(n), label: `Seat ${n}` })) },
  ];
  return (
    <ServicePage s={s} facts={s.points} intro="A modern unisex gym built for strength, consistency and real progress. Choose gym-only access or combine fitness with focused study for ₹999 per month.">
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Head title="Gym mein kya milega" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-[#143d34]/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ borderTop: `3px solid ${s.color}` }}>
              <h3 className="font-display text-lg font-semibold text-stone-900">{t}</h3><p className="mt-2 text-sm leading-relaxed text-stone-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#143d34]/10 bg-[#eee8dc] py-20">
        <div className="mx-auto max-w-4xl px-5">
          <Head title="Gym plans" sub="Sirf gym ya gym + library combo." />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {GYM_PLANS.map((p) => <PlanCard key={p.id} p={p} active={v.plan === p.id} onPick={(id) => { setV({ ...v, plan: id }); go("form"); }} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <ServiceForm id="form" title="Gym joining form" sub="Details bharein, submit karte hi WhatsApp par aapki request khul jayegi."
          fields={fields} values={v} setValues={setV} onReset={() => setV(init)} price={() => plan.price}
          build={(x) => `*SB Group - Gym Joining*\nNaam: ${x.name}\nMobile: ${x.phone}\nGender: ${x.gender}\nPlan: ${plan.name} (₹${plan.price}/month)\nBatch: ${x.batch}\nGoal: ${x.goal}${x.plan === "combo" ? `\nLibrary seat: ${x.seat || "Baad me batayenge"}` : ""}\nShuru hone ki date: ${x.date}`} />
      </section>
    </ServicePage>
  );
}
