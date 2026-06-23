import { useState, useEffect } from "react";

const theme = {
  bg: "#0A0A0F",
  surface: "#111118",
  card: "#16161F",
  gold: "#E8B400",
  orange: "#FF4D00",
  text: "#F5F5F5",
  muted: "#888899",
  border: "#2A2A3A",
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #0A0A0F; color: #F5F5F5; font-family: 'Inter', sans-serif; overflow-x: hidden; }

  @keyframes beam-pulse {
    0%, 100% { opacity: 0; }
    30%, 70% { opacity: 1; }
  }
  @keyframes ground-pulse {
    0%, 100% { opacity: 0.6; }
    50% { opacity: 1; }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .beam-left {
    position: absolute; bottom: 38%; left: 30%;
    width: 3px; height: 55vh; opacity: 0; border-radius: 2px;
    filter: blur(6px); transform-origin: bottom center;
    background: linear-gradient(to top, rgba(232,180,0,0.9), transparent);
    transform: rotate(-18deg);
    animation: beam-pulse 4s ease-in-out infinite;
  }
  .beam-right {
    position: absolute; bottom: 38%; right: 30%;
    width: 3px; height: 55vh; opacity: 0; border-radius: 2px;
    filter: blur(6px); transform-origin: bottom center;
    background: linear-gradient(to top, rgba(232,180,0,0.9), transparent);
    transform: rotate(18deg);
    animation: beam-pulse 4s ease-in-out 0.3s infinite;
  }
  .ground-glow {
    position: absolute; bottom: 10%; left: 50%; transform: translateX(-50%);
    width: min(600px, 80vw); height: 40px;
    background: radial-gradient(ellipse, rgba(232,180,0,0.25) 0%, transparent 70%);
    filter: blur(10px);
    animation: ground-pulse 3s ease-in-out infinite;
  }
  .hero-animate { animation: fadeInUp 0.8s ease both; }
  .hero-animate-2 { animation: fadeInUp 0.8s 0.15s ease both; }
  .hero-animate-3 { animation: fadeInUp 0.8s 0.3s ease both; }

  .service-card {
    background: #16161F; padding: 40px 32px;
    position: relative; overflow: hidden;
    transition: background 0.25s; cursor: default;
    border-left: 3px solid transparent;
    transition: background 0.25s, border-color 0.3s;
  }
  .service-card:hover { background: #1c1c28; border-left-color: #E8B400; }

  .stat-block {
    background: #16161F; padding: 36px 28px;
    border-bottom: 3px solid transparent;
    transition: border-color 0.2s;
  }
  .stat-block:hover { border-bottom-color: #E8B400; }

  .gallery-cards { display: flex; gap: 2px; overflow-x: auto; padding: 0 60px; scrollbar-width: none; }
  .gallery-cards::-webkit-scrollbar { display: none; }

  .form-input, .form-select, .form-textarea {
    background: #16161F; border: 1px solid #2A2A3A;
    color: #F5F5F5; padding: 12px 16px;
    font-family: 'Inter', sans-serif; font-size: 0.9rem;
    border-radius: 2px; outline: none; width: 100%;
    transition: border-color 0.2s;
  }
  .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: #E8B400; }
  .form-select option { background: #16161F; }
  .form-textarea { resize: vertical; min-height: 130px; }

  .btn-primary {
    background: #FF4D00; color: #fff;
    padding: 14px 36px; font-family: 'Rajdhani', sans-serif;
    font-size: 1rem; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; text-decoration: none;
    border-radius: 2px; transition: background 0.2s, transform 0.15s;
    display: inline-block; border: none; cursor: pointer;
  }
  .btn-primary:hover { background: #e04400; transform: translateY(-2px); }

  .btn-secondary {
    background: transparent; color: #E8B400;
    padding: 14px 36px; font-family: 'Rajdhani', sans-serif;
    font-size: 1rem; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; text-decoration: none;
    border: 1px solid #E8B400; border-radius: 2px;
    transition: background 0.2s; display: inline-block;
  }
  .btn-secondary:hover { background: rgba(232,180,0,0.08); }

  .nav-link { color: #888899; text-decoration: none; transition: color 0.2s; font-family: 'Rajdhani', sans-serif; font-weight: 500; font-size: 0.9rem; letter-spacing: 0.1em; text-transform: uppercase; }
  .nav-link:hover { color: #E8B400; }
  .nav-link.active { color: #E8B400; }

  .social-link {
    width: 36px; height: 36px; background: #16161F;
    border: 1px solid #2A2A3A; border-radius: 2px;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem; text-decoration: none; color: #888899;
    transition: border-color 0.2s, background 0.2s;
  }
  .social-link:hover { border-color: #E8B400; background: rgba(232,180,0,0.08); color: #E8B400; }

  .why-feature { display: flex; align-items: flex-start; gap: 14px; padding: 16px 0; border-bottom: 1px solid #2A2A3A; font-size: 0.95rem; color: #c0c0d0; }
  .why-feature:last-child { border-bottom: none; }

  @media (max-width: 900px) {
    .gallery-cards { padding: 0 24px; }
    .hide-mobile { display: none !important; }
    .stack-mobile { flex-direction: column !important; gap: 48px !important; }
    .grid-1-mobile { grid-template-columns: 1fr !important; gap: 48px !important; }
  }
  @media (prefers-reduced-motion: reduce) {
    .beam-left, .beam-right, .ground-glow { animation: none; opacity: 0.5; }
  }
`;

// ── Data ──────────────────────────────────────────────────────────────────────
const SERVICES = [
  { icon: "📱", name: "Android Player Installation", desc: "Expert fitting of Android head units with seamless integration of Bluetooth, GPS, backup cameras, and your vehicle's existing controls." },
  { icon: "💡", name: "Vehicle Lightning Systems", desc: "Custom interior and exterior lighting upgrades — underbody kits, ambient lighting, DRL retrofits, and complete headlight system overhauls." },
  { icon: "🚿", name: "Body Wash", desc: "Professional-grade exterior washing using pH-balanced products that protect paintwork while delivering a showroom-clean finish." },
  { icon: "✨", name: "Cut and Polish", desc: "Machine-cut paint correction and hand-finished polishing to remove swirl marks, oxidation, and scratches — restoring your car's original depth of color." },
  { icon: "🔌", name: "Domestic Wiring", desc: "Reliable and safe electrical wiring for automotive accessories, auxiliary systems, and in-vehicle power distribution setups." },
  { icon: "🔦", name: "Pixel Programming", desc: "Advanced pixel LED programming for dynamic lighting sequences — custom patterns, color chases, and animated effects for a truly unique look." },
  { icon: "🪧", name: "LED Name Board", desc: "Design and fabrication of custom LED name boards and illuminated signage for businesses and showrooms — built to last outdoors." },
  { icon: "🔊", name: "Car Audio & Vehicle Modification", desc: "High-performance audio builds — subwoofers, amplifiers, component speakers, and custom enclosures — plus full vehicle exterior and interior modification packages." },
];

const STATS = [
  { number: "800+", label: "Vehicles Serviced" },
  { number: "8",    label: "Services Offered" },
  { number: "5★",   label: "Customer Rating" },
  { number: "10+",  label: "Years Experience" },
];

const FEATURES = [
  "Experienced team of certified auto-tech specialists",
  "Premium-brand components sourced and stocked in-house",
  "Clean, professional workshop environment",
  "Transparent pricing — no hidden charges",
  "Warranty on all installations and electrical work",
];

const GALLERY = [
  { label: "Custom Audio Build",   bg: "linear-gradient(135deg,#1a1020,#3d1a5c)" },
  { label: "Pixel LED Strip",      bg: "linear-gradient(135deg,#0d1a2e,#0a3060)" },
  { label: "Android Head Unit",    bg: "linear-gradient(135deg,#1a0a00,#5c2200)" },
  { label: "Cut & Polish",         bg: "linear-gradient(135deg,#001a10,#004d2e)" },
  { label: "LED Name Board",       bg: "linear-gradient(135deg,#1a1000,#5c3d00)" },
  { label: "Vehicle Modification", bg: "linear-gradient(135deg,#1a0010,#5c003c)" },
];

// ── Sub-components ────────────────────────────────────────────────────────────
function Navbar({ activeSection }) {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "18px 60px",
      background: "rgba(10,10,15,0.9)", backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${theme.border}`,
    }}>
      <a href="#home" style={{
  display: "flex", alignItems: "center", gap: "10px",
  textDecoration: "none",
}}>
  <img
  src="/TronixN002.png"
  alt="Tronix Logo"
  style={{
    height: "45px",
    width: "auto",
    objectFit: "contain",
  }}
/>
  <span style={{
    fontFamily: "'Rajdhani',sans-serif", fontSize: "1.6rem", fontWeight: 700,
    letterSpacing: "0.08em", color: theme.gold,
  }}>
    TRONIX Car Audio(PVT)LTD<span style={{ color: theme.orange }}>.</span>
  </span>
</a>

      <ul className="hide-mobile" style={{ display: "flex", gap: 36, listStyle: "none" }}>
        {["services", "about", "contact"].map(s => (
          <li key={s}>
            <a href={`#${s}`} className={`nav-link${activeSection === s ? " active" : ""}`}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </a>
          </li>
        ))}
        <li>
          <a href="#contact" className="btn-primary" style={{ padding: "8px 20px", fontSize: "0.9rem" }}>
            Book Now
          </a>
        </li>
      </ul>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden", paddingTop: 80,
      background: theme.bg,
    }}>
      {/* Radial bg */}
      <div style={{
        position: "absolute", inset: 0,
        background: `
          radial-gradient(ellipse 60% 40% at 50% 70%, rgba(232,180,0,0.08) 0%, transparent 70%),
          radial-gradient(ellipse 30% 20% at 20% 50%, rgba(255,77,0,0.06) 0%, transparent 60%),
          radial-gradient(ellipse 30% 20% at 80% 50%, rgba(255,77,0,0.06) 0%, transparent 60%)
        `,
      }} />

      <div className="beam-left" />
      <div className="beam-right" />

     
{} <svg style={{
        position: "absolute", bottom: "12%", left: "50%", transform: "translateX(-50%)",
        width: "min(700px,90vw)", opacity: 0.18,
        filter: "drop-shadow(0 0 30px rgba(232,180,0,0.4))",
      }} viewBox="0 0 700 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 140 L80 140 L80 155 L620 155 L620 140 L650 140 L650 130 L620 130 L600 100 L560 80 L480 65 L380 60 L280 65 L200 80 L160 100 L120 120 L80 130 L50 130 Z" fill="#E8B400"/>
        <circle cx="170" cy="158" r="28" fill="#E8B400"/>
        <circle cx="170" cy="158" r="16" fill="#0A0A0F"/>
        <circle cx="530" cy="158" r="28" fill="#E8B400"/>
        <circle cx="530" cy="158" r="16" fill="#0A0A0F"/>
        <path d="M200 100 L230 72 L420 68 L480 100 Z" fill="#0A0A0F" opacity="0.6"/>
        <rect x="88" y="118" width="30" height="14" rx="2" fill="#FF4D00" opacity="0.7"/>
        <rect x="582" y="118" width="30" height="14" rx="2" fill="#FF4D00" opacity="0.7"/>
      </svg>

{/* {}  <img
  src="/ferari.png"
  alt="Tronix Car"
  style={{
    position: "absolute",
    bottom: "5%",
    left: "50%",
    width: "min(1500px, 105vw)",
height: "500px",        // fixed height
objectFit: "contain",   // keeps proportions

    transform: "translateX(-50%)",
 
    opacity: 0.9,
    filter: "drop-shadow(0 0 40px rgba(232,180,0,0.4))",
  }}
/> */}


      <div className="ground-glow" />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 800, padding: "0 24px" }}>
        <div className="hero-animate" style={{
          fontFamily: "'Rajdhani',sans-serif", fontSize: "0.8rem", fontWeight: 600,
          letterSpacing: "0.25em", textTransform: "uppercase", color: theme.gold,
          marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
        }}>
          <span style={{ width: 40, height: 1, background: theme.gold, opacity: 0.5, display: "inline-block" }} />
          Sri Lanka's Premier Auto Specialists
          <span style={{ width: 40, height: 1, background: theme.gold, opacity: 0.5, display: "inline-block" }} />
        </div>

        <h1 className="hero-animate-2" style={{
          fontFamily: "'Rajdhani',sans-serif",
          fontSize: "clamp(3rem,8vw,6rem)", fontWeight: 700,
          lineHeight: 1.0, letterSpacing: "0.02em", marginBottom: 8,
        }}>
          <span style={{ color: theme.gold }}>TRONIX</span><br />
          <span style={{ color: theme.orange }}>CAR AUDIO</span>
        </h1>

        <p style={{
          fontFamily: "'Rajdhani',sans-serif",
          fontSize: "clamp(1rem,2.5vw,1.4rem)", fontWeight: 500,
          letterSpacing: "0.15em", textTransform: "uppercase",
          color: theme.muted, marginBottom: 32,
        }}>
          Pvt (Ltd) — Sound · Style · Performance
        </p>

        <p className="hero-animate-3" style={{
          fontSize: "1rem", color: "#aaaabc", maxWidth: 480,
          margin: "0 auto 48px", lineHeight: 1.7,
        }}>
          Professional car audio, lighting, and vehicle modification specialists. We bring precision craftsmanship to every installation and every finish.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#services" className="btn-primary">Our Services</a>
          <a href="#contact" className="btn-secondary">Get a Quote</a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" style={{ padding: "100px 60px", background: theme.surface }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: theme.orange, marginBottom: 12 }}>What We Do</div>
        <h2 style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, marginBottom: 16 }}>Our Services</h2>
        <p style={{ color: theme.muted, maxWidth: 520, margin: "0 auto 56px", fontSize: "0.95rem", lineHeight: 1.7 }}>
          From cutting-edge audio installations to custom lighting and vehicle care — handled by experienced technicians who take pride in every detail.
        </p>
      </div>

      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
        gap: 2, maxWidth: 1200, margin: "0 auto",
      }}>
        {SERVICES.map(s => (
          <div key={s.name} className="service-card">
            <span style={{ fontSize: "2.2rem", marginBottom: 20, display: "block" }}>{s.icon}</span>
            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "1.25rem", fontWeight: 700, letterSpacing: "0.05em", marginBottom: 10 }}>{s.name}</div>
            <p style={{ fontSize: "0.88rem", color: theme.muted, lineHeight: 1.65 }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="about" style={{ padding: "100px 60px", background: theme.bg }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="grid-1-mobile">
        <div>
          <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: theme.orange, marginBottom: 12 }}>Why Choose Us</div>
          <h2 style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, marginBottom: 16, lineHeight: 1.1 }}>Precision in Every<br />Detail</h2>
          <p style={{ color: theme.muted, fontSize: "0.95rem", lineHeight: 1.7, marginBottom: 8 }}>
            At Tronix Car Audio, we don't just install — we engineer. Every fitment is measured twice, every wire is routed cleanly, and every finish is inspected before the job is called done.
          </p>
          <ul style={{ listStyle: "none", marginTop: 32 }}>
            {FEATURES.map(f => (
              <li key={f} className="why-feature">
                <span style={{ color: theme.gold, fontSize: "1.1rem", marginTop: 2, flexShrink: 0 }}>◆</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
          {STATS.map(s => (
            <div key={s.label} className="stat-block">
              <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "3rem", fontWeight: 700, color: theme.gold, lineHeight: 1, marginBottom: 4 }}>{s.number}</div>
              <div style={{ fontSize: "0.85rem", color: theme.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <div style={{ background: theme.surface, padding: "80px 0", overflow: "hidden" }}>
      <div style={{ padding: "0 60px", textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: theme.orange, marginBottom: 12 }}>Our Work</div>
        <h2 style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, marginBottom: 12 }}>Built with Pride</h2>
        <p style={{ color: theme.muted, fontSize: "0.9rem" }}>A glimpse of installations and finishes from our workshop floor.</p>
      </div>
      <div className="gallery-cards">
        {GALLERY.map(g => (
          <div key={g.label} style={{
            minWidth: 280, height: 200, borderRadius: 2,
            display: "flex", alignItems: "flex-end", padding: 20,
            position: "relative", overflow: "hidden", flexShrink: 0,
            background: g.bg,
          }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }} />
            <span style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#fff", position: "relative", zIndex: 1 }}>
              {g.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", service: "", message: "" });

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
  e.preventDefault();

  const number = "94760481856"; // ← your number here, no + or spaces
                                 // Sri Lanka: 94 + number (e.g. 94771234567)

  const text = 
    `*New Enquiry - Tronix Car Audio*%0A` +
    `----------------------------%0A` +
    `*Name:* ${form.firstName} ${form.lastName}%0A` +
    `*Phone:* ${form.phone}%0A` +
    `*Service:* ${form.service || "Not selected"}%0A` +
    `*Message:* ${form.message || "No message"}`;

  window.open(`https://wa.me/${number}?text=${text}`, "_blank");

  setSubmitted(true);
  setForm({ firstName: "", lastName: "", phone: "", service: "", message: "" });
  setTimeout(() => setSubmitted(false), 5000);
};

  return (
    <section id="contact" style={{ padding: "100px 60px", background: theme.bg }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }} className="grid-1-mobile">

        {/* Info */}
        <div>
          <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: theme.orange, marginBottom: 12 }}>Get in Touch</div>
          <h2 style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, marginBottom: 16, lineHeight: 1.1 }}>Book a Service<br />or Get a Quote</h2>
          <p style={{ color: theme.muted, fontSize: "0.95rem", lineHeight: 1.7, marginBottom: 40 }}>
            Tell us what you need and we'll get back to you promptly with pricing and availability.
          </p>

          {[
            { icon: "📍", label: "Location", value: "Tronix Car Audio Pvt (Ltd)\nAuradhapura Road,Balalla,Sri Lanka" },
            { icon: "📞", label: "Phone",    value: "+94 77 271 9769" },
          ].map(c => (
            <div key={c.label} style={{ display: "flex", gap: 18, alignItems: "flex-start", marginBottom: 28 }}>
              <div style={{ width: 44, height: 44, background: theme.card, border: `1px solid ${theme.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0, borderRadius: 2 }}>{c.icon}</div>
              <div>
                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: theme.gold, marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontSize: "0.95rem", whiteSpace: "pre-line" }}>{c.value}</div>
              </div>
            </div>
          ))}

          <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
            <div style={{ width: 44, height: 44, background: theme.card, border: `1px solid ${theme.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0, borderRadius: 2 }}>🕐</div>
            <div>
              <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: theme.gold, marginBottom: 8 }}>Opening Hours</div>
              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "4px 16px", fontSize: "0.88rem" }}>
                <span style={{ color: theme.muted }}>Mon – Fri</span><span>8:00 AM – 6:00 PM</span>
                <span style={{ color: theme.muted }}>Saturday</span><span>8:00 AM – 4:00 PM</span>
                <span style={{ color: theme.muted }}>Sunday</span><span>Closed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", gap: 16 }}>
            {[["firstName","First Name","Kamal"], ["lastName","Last Name","Perera"]].map(([name, label, ph]) => (
              <div key={name} style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
                <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: theme.muted }}>{label}</label>
                <input className="form-input" name={name} value={form[name]} onChange={handleChange} placeholder={ph} required />
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: theme.muted }}>Phone Number</label>
            <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+94 77 000 0000" required />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: theme.muted }}>Service Needed</label>
            <select className="form-select" name="service" value={form.service} onChange={handleChange}>
              <option value="">Select a service…</option>
              {SERVICES.map(s => <option key={s.name}>{s.name}</option>)}
              <option>Multiple / Other</option>
            </select>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: theme.muted }}>Vehicle & Message</label>
            <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} placeholder="Tell us your vehicle make/model and what you're looking for…" />
          </div>

          <button type="submit" className="btn-primary" style={{ width: "100%", fontSize: "1rem" }}>
            Send Enquiry
          </button>

          {submitted && (
            <div style={{ color: theme.gold, fontFamily: "'Rajdhani',sans-serif", fontSize: "0.95rem", letterSpacing: "0.05em", padding: "12px 0", textAlign: "center" }}>
              ✔ Your enquiry has been sent! We'll be in touch soon.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#060608", borderTop: `1px solid ${theme.border}`, padding: "48px 60px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "1.4rem", fontWeight: 700, letterSpacing: "0.08em", color: theme.gold }}>
          TRONIX<span style={{ color: theme.orange }}>.</span>
          <div style={{ fontSize: "0.75rem", color: theme.muted, fontWeight: 400, letterSpacing: "0.1em" }}>CAR AUDIO PVT (LTD)</div>
        </div>
        <div style={{ fontSize: "0.82rem", color: theme.muted, textAlign: "center" }}>
          © 2025 Tronix Car Audio Pvt (Ltd). All rights reserved.<br />
          <span style={{ fontSize: "0.75rem" }}>Sound · Style · Performance</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[["f","Facebook"], ["in","Instagram"], ["w","WhatsApp"]].map(([label, title]) => (
            <a key={title} href="#" className="social-link" title={title}>{label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function TronixCarAudio() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    // Inject global styles
    const style = document.createElement("style");
    style.textContent = globalStyles;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const sections = ["home", "services", "about", "contact"];
    const handler = () => {
      let current = "home";
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) current = id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ background: theme.bg, minHeight: "100vh" }}>
      <Navbar activeSection={activeSection} />
      <Hero />
      <Services />
      <WhyUs />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
