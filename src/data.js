export const WHATSAPP = "916392684291";
export const CONTACT = { address: "Bansgaon - Kaudiram Road, Gorakhpur - 273403", phones: ["6392684291", "8587972542", "7307720098", "7398577921"] };
export const FOUNDERS = ["Saurabh Singh", "Rishabh Singh", "Shreyansh Singh"];

export const SERVICES = [
  { id: "library", name: "The Readers Point Library", short: "Library", tag: "Focus & Learning", color: "#d6a84b", image: "/images/library-candidate-a.jpg", imageAlt: "A focused Indian student reading in a quiet study space", tagline: "Your space to focus, learn and grow.", desc: "A calm, disciplined and comfortable study environment created for serious learners.", points: ["Quiet study zone", "Flexible time plans", "Reserved seat", "Personal locker"] },
  { id: "gym", name: "The Fitness Frek Gym", short: "Gym", tag: "Strength & Fitness", color: "#ea7456", image: "/images/gym-v2.jpg", imageAlt: "Premium modern gym with strength and cardio equipment", tagline: "Build strength. Build discipline. Build yourself.", desc: "An energetic fitness space with modern equipment and a community that keeps you moving.", points: ["Modern equipment", "Unisex facility", "Expert guidance", "Result focused"] },
  { id: "school", name: "Shemford Futuristic School", short: "School", tag: "Education & Future", color: "#65a7e5", image: "/images/school.webp", imageAlt: "Children learning together in a bright classroom", tagline: "Strong foundations for a brighter future.", desc: "A nurturing learning environment focused on curiosity, confidence and all-round development.", points: ["Nursery to Class 5", "Modern learning", "Safe environment", "Holistic growth"] },
  { id: "traders", name: "Shristi Traders", short: "Materials", tag: "Construction & Supply", color: "#55a878", image: "/images/traders-v2.jpg", imageAlt: "Cement bags ready for construction supply", tagline: "Strong material. Strong foundation.", desc: "Reliable cement, saria, balu and gitti for homes, shops and construction projects.", points: ["Cement", "Saria", "Balu", "Gitti"] },
];

export const LIB_PLANS = [
  { id: "lib6", name: "6 Hours Membership", price: 400, note: "Focused study, every day", perks: ["6 hours daily access", "Quiet study environment", "Wi-Fi access"] },
  { id: "lib9", name: "9 Hours Membership", price: 600, note: "More time for bigger goals", perks: ["9 hours daily access", "Quiet study environment", "Wi-Fi access"], badge: "Most Popular" },
  { id: "reserved", name: "Reserved Seat + Locker", price: 700, note: "Your own dedicated space", perks: ["Personal reserved seat", "Private locker", "Extended study comfort"], badge: "Premium" },
];
export const GYM_PLANS = [
  { id: "gym", name: "Gym Membership", price: 500, note: "Complete monthly fitness access", perks: ["Modern equipment", "Trainer guidance", "Unisex facility"] },
  { id: "combo", name: "Library + Gym Combo", price: 999, note: "A sharper mind and a stronger body", perks: ["Library membership", "Full gym access", "Save with one membership"], badge: "Best Value" },
];
export const ALL_PLANS = [...LIB_PLANS, ...GYM_PLANS];
export const TOTAL_SEATS = 60;
export const OCCUPIED = [2, 3, 7, 9, 12, 15, 16, 21, 22, 27, 30, 33, 34, 38, 41, 45, 46, 52, 55, 58];
export const FREE_SEATS = Array.from({ length: TOTAL_SEATS }, (_, i) => i + 1).filter((n) => !OCCUPIED.includes(n));
export const CLASSES = ["Nursery", "LKG", "UKG", ...Array.from({ length: 5 }, (_, i) => `Class ${i + 1}`)];
export const BATCHES = ["Morning", "Afternoon", "Evening"];
export const MATERIALS = [
  { name: "Cement", desc: "Trusted cement supply for homes, slabs, boundaries and general construction." },
  { name: "Saria", desc: "Quality TMT reinforcement bars available in the sizes your project needs." },
  { name: "Balu", desc: "Construction sand for masonry, plastering and concrete work." },
  { name: "Gitti", desc: "Strong stone aggregate for concrete foundations and structural work." },
];
