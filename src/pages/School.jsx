import { useState } from "react";
import { SERVICES, CLASSES } from "../data";
import { ServicePage, ServiceForm, Head } from "../components/Shared";

const s = SERVICES[2];
const init = { name: "", phone: "", child: "", cls: "", visit: "", message: "" };
const HIGHLIGHTS = [["Strong foundations", "Clear concepts and a strong academic base from the early years."], ["Modern infrastructure", "A safe and engaging environment designed for young learners."], ["Holistic development", "Balanced growth through academics, activities and essential life skills."]];

export default function School() {
  const [v, setV] = useState(init);
  const fields = [
    { name: "name", label: "Parent's name" },
    { name: "phone", label: "Mobile number" },
    { name: "child", label: "Child's name" },
    { name: "cls", label: "Admission class", type: "select", options: CLASSES },
    { name: "visit", label: "Preferred time for a school visit", type: "select", required: false, wide: true, options: ["Morning", "Afternoon", "Evening"] },
    { name: "message", label: "Question or message", type: "textarea", required: false, wide: true },
  ];
  return (
    <ServicePage s={s} facts={s.points} intro="A caring primary school for children from Nursery to Class 5, focused on strong foundations, confident learning and all-round development.">
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Head title="Why choose our school" />
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {HIGHLIGHTS.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-[#143d34]/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ borderTop: `3px solid ${s.color}` }}>
              <h3 className="font-display text-lg font-semibold text-stone-900">{t}</h3><p className="mt-2 text-sm leading-relaxed text-stone-600">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 pb-16">
        <ServiceForm id="form" title="Admission enquiry form" sub="Submit karte hi WhatsApp par aapki enquiry khul jayegi."
          fields={fields} values={v} setValues={setV} onReset={() => setV(init)}
          build={(x) => `*Shemford School - Admission Enquiry*\nParent: ${x.name}\nMobile: ${x.phone}\nBachche ka naam: ${x.child}\nClass: ${x.cls}${x.visit ? `\nVisit samay: ${x.visit}` : ""}${x.message ? `\nMessage: ${x.message}` : ""}`} />
      </section>
    </ServicePage>
  );
}
