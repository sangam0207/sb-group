import { useState } from "react";
import { SERVICES, MATERIALS } from "../data";
import { ServicePage, ServiceForm, Head, go } from "../components/Shared";

const s = SERVICES[3];
const init = { name: "", address: "", items: [] };

export default function Traders() {
  const [v, setV] = useState(init);
  const fields = [
    { name: "name", label: "Your name" },
    { name: "address", label: "Delivery / site address", placeholder: "Village, locality or city" },
    { name: "items", label: "Select the material you need", type: "checks", wide: true, options: MATERIALS.map((m) => m.name) },
  ];
  const pick = (name) => { setV((p) => ({ ...p, items: p.items.includes(name) ? p.items : [...p.items, name] })); go("form"); };
  return (
    <ServicePage s={s} facts={s.points} cta="Ask on WhatsApp" intro="Reliable construction materials for homes, shops and building projects. Select what you need and ask us directly on WhatsApp for current rates and availability.">
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Head title="Our building materials" sub="Choose a material to start your WhatsApp enquiry." />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIALS.map((m) => (
            <div key={m.name} className="flex flex-col rounded-2xl border border-[#143d34]/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ borderTop: `3px solid ${s.color}` }}>
              <h3 className="font-display text-xl font-semibold text-stone-900">{m.name}</h3>
              <p className="mt-2 flex-1 text-sm text-stone-600">{m.desc}</p>
              <button onClick={() => pick(m.name)} className="mt-4 text-left text-sm font-semibold text-[#2f7a52] underline underline-offset-4">Ask on WhatsApp</button>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 pb-16">
        <ServiceForm id="form" title="What do you need?" sub="Enter your name and site address, then select the required material. WhatsApp will open with your enquiry."
          fields={fields} values={v} setValues={setV} onReset={() => setV(init)}
          cta="Ask on WhatsApp"
          build={(x) => `*Shristi Traders - Material Enquiry*\nName: ${x.name}\nDelivery / site address: ${x.address}\nMaterial: ${x.items.join(", ")}\n\nPlease share the current rate and availability.`} />
      </section>
    </ServicePage>
  );
}
