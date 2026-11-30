import { useState } from "react";
import { SERVICES, LIB_PLANS } from "../data";
import SeatMap from "../components/SeatMap";
import { ServicePage, ServiceForm, PlanCard, Head, go, today } from "../components/Shared";

const s = SERVICES[0];
const init = { name: "", phone: "", plan: "lib6", date: "", seat: null };

export default function Library() {
  const [v, setV] = useState(init);
  const plan = LIB_PLANS.find((p) => p.id === v.plan);
  const fields = [
    { name: "name", label: "Poora naam" },
    { name: "phone", label: "Mobile number" },
    { name: "plan", label: "Plan", type: "select", options: LIB_PLANS.map((p) => ({ value: p.id, label: `${p.name} — ₹${p.price}` })) },
    { name: "date", label: "Shuru hone ki date", type: "date", min: today() },
  ];
  return (
    <ServicePage s={s} facts={s.points} intro="A calm, disciplined study space designed for focused learning. Choose a flexible membership or reserve your own seat with a personal locker.">
      <section className="mx-auto max-w-4xl px-5 py-16">
        <Head id="seats" title="Seat chuniye" sub="Seat par hover karke dekhein ki wo free hai ya occupied. Free seat par click karke select karein." />
        <div className="mt-8"><SeatMap selected={v.seat} onSelect={(n) => setV({ ...v, seat: n })} /></div>
      </section>

      <section className="border-y border-[#143d34]/10 bg-[#eee8dc] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Head title="Library memberships" sub="Choose 6 hours, 9 hours, or your own reserved seat with locker." />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {LIB_PLANS.map((p) => <PlanCard key={p.id} p={p} active={v.plan === p.id} onPick={(id) => { setV({ ...v, plan: id }); go("form"); }} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <ServiceForm id="form" title="Library booking form" sub="Details bharein, submit karte hi WhatsApp par aapki request khul jayegi."
          fields={fields} values={v} setValues={setV} onReset={() => setV(init)} price={() => plan.price}
          validate={(x) => (!x.seat ? "Pehle upar seat map se apni seat chuniye." : "")}
          note={v.seat ? <>Chuni hui seat: <b className="text-[#8a6416]">Seat {v.seat}</b></> : "Seat abhi select nahi hui. Upar seat map se chuniye."}
          build={(x) => `*SB Group - Library Booking*\nNaam: ${x.name}\nMobile: ${x.phone}\nPlan: ${plan.name} (₹${plan.price}/month)\nSeat: ${x.seat}\nShuru hone ki date: ${x.date}`} />
      </section>
    </ServicePage>
  );
}
