# SB Group Website (React + Tailwind CSS v4 + Vite)

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production build -> dist/

## Pages (hash routing, extra library nahi chahiye)
- `#/`         Home: sewayein + sab services ka ek quick enquiry form + contact
- `#/library`  Library: seat map, plans, booking form
- `#/gym`      Gym: features, plans (gym / combo), joining form
- `#/school`   Shemford School: admission enquiry form
- `#/traders`  Shristi Traders: material enquiry form

## Zaroori badlav (src/data.js)
- `WHATSAPP`  : jis number par saari requests jayengi (91 + 10 digit)
- `PLANS`, `OCCUPIED` seats, `CONTACT` : abhi placeholder, apna asli data daalein

## Backend jodte waqt
Har form `ServiceForm` (src/components/Shared.jsx) se bana hai. `submit` mein `sendWhatsApp(msg)` ke saath API call (POST) bhi laga sakte hain.
