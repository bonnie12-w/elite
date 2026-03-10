import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Curriculum", "Pricing", "Testimonials", "FAQ", "Contact"];

const STATS = [
  { value: "500+", label: "Students Trained" },
  { value: "92%", label: "Success Rate" },
  { value: "3 Yrs", label: "In The Market" },
  { value: "Nairobi", label: "Based & Trusted" },
];

const MODULES = [
  { icon: "📈", title: "Forex Fundamentals", desc: "Understand currency pairs, pips, lots, leverage, and how the global forex market operates 24/5." },
  { icon: "🕯️", title: "Chart Reading & Technical Analysis", desc: "Master candlestick patterns, support/resistance, trend lines, and key chart formations used by pros." },
  { icon: "🛡️", title: "Risk & Money Management", desc: "Learn position sizing, stop-loss strategies, and how to protect your capital like an institutional trader." },
  { icon: "🧠", title: "Trading Psychology", desc: "Overcome fear, greed, and FOMO. Build the disciplined mindset that separates profitable traders from the rest." },
  { icon: "💻", title: "MT4/MT5 Platform Mastery", desc: "Navigate MetaTrader like a pro — from setting indicators to executing trades and reading live charts." },
  { icon: "📊", title: "Live Market Sessions", desc: "Trade live alongside your mentor in real-time market conditions. See strategy in action, not just theory." },
  { icon: "📋", title: "Building Your Trading Plan", desc: "Exit EliteCamp with a personalized, tested trading plan tailored to your goals, schedule, and risk appetite." },
];

const PRICING = [
  {
    tier: "Starter",
    price: "KSh 8,500",
    badge: null,
    features: ["All 7 Core Modules", "Recorded Sessions", "PDF Study Materials", "Community WhatsApp Group", "Certificate of Completion"],
    cta: "Get Started",
  },
  {
    tier: "Pro Trader",
    price: "KSh 15,000",
    badge: "Most Popular",
    features: ["Everything in Starter", "Live Trading Sessions", "MT4/MT5 Setup Support", "2 Months Post-Camp Support", "Trading Journal Template", "Priority WhatsApp Access"],
    cta: "Enroll Now",
  },
  {
    tier: "Elite Mentorship",
    price: "KSh 28,000",
    badge: "Best Value",
    features: ["Everything in Pro", "1-on-1 Mentorship (4 sessions)", "Personal Trading Plan Review", "6 Months Ongoing Support", "Exclusive Signals Group", "Guest Trader Sessions"],
    cta: "Go Elite",
  },
];

const TESTIMONIALS = [
  { name: "Brian Otieno", role: "Full-time Trader, Kisumu", avatar: "BO", quote: "EliteCamp changed my life. Within 3 months of completing the bootcamp, I was consistently profitable. The live sessions are where the real learning happens." },
  { name: "Amina Wanjiru", role: "Part-time Trader, Nairobi", avatar: "AW", quote: "I was skeptical at first, but the mentors here are genuinely invested in your success. The risk management module alone saved my account multiple times." },
  { name: "Kevin Mutua", role: "Forex Analyst, Mombasa", avatar: "KM", quote: "The curriculum is practical and up to date. No fluff, no hype — just real skills you can apply in the markets from day one. Worth every shilling." },
  { name: "Grace Njeri", role: "Side Income Trader, Nakuru", avatar: "GN", quote: "As a beginner, I was worried I'd be lost. The instructors broke everything down step by step. Now I trade confidently every morning before work." },
];

const FAQS = [
  { q: "Do I need any prior trading experience?", a: "No experience needed. EliteCamp is designed to take you from complete beginner to confident, profitable trader. We start from the very basics." },
  { q: "How long is the bootcamp?", a: "The bootcamp runs for 6 weeks with sessions 3 times a week. Each session is 2 hours long, combining theory and practical exercises." },
  { q: "Is the training online or physical?", a: "We offer both! Classes are held in Nairobi (Westlands) and also streamed live online for those outside the city. Recordings are available for 30 days." },
  { q: "How do I pay? Do you accept M-Pesa?", a: "Yes! We accept M-Pesa, bank transfer, and card payments. You can also pay in two instalments. Payment details are sent after registration." },
  { q: "What platform will I learn to trade on?", a: "We train on MetaTrader 4 (MT4) and MetaTrader 5 (MT5) — the industry standard platforms used by traders worldwide." },
  { q: "When is the next cohort starting?", a: "Our next cohort kicks off on April 7, 2025. We limit each cohort to 20 students to ensure personal attention. Spots fill fast!" },
];

const CandlestickSVG = () => (
  <svg viewBox="0 0 300 120" className="w-full opacity-20" fill="none" xmlns="http://www.w3.org/2000/svg">
    {[
      { x: 20, high: 20, open: 40, close: 80, low: 95 },
      { x: 50, high: 15, open: 30, close: 70, low: 90 },
      { x: 80, high: 25, open: 65, close: 35, low: 100 },
      { x: 110, high: 10, open: 25, close: 75, low: 95 },
      { x: 140, high: 5, open: 20, close: 85, low: 100 },
      { x: 170, high: 15, open: 75, close: 40, low: 90 },
      { x: 200, high: 8, open: 22, close: 78, low: 95 },
      { x: 230, high: 3, open: 18, close: 90, low: 100 },
      { x: 260, high: 10, open: 80, close: 30, low: 95 },
    ].map((c, i) => {
      const isGreen = c.close < c.open;
      const color = isGreen ? "#F5A623" : "#e55";
      const bodyTop = Math.min(c.open, c.close);
      const bodyH = Math.abs(c.close - c.open);
      return (
        <g key={i}>
          <line x1={c.x + 7} y1={c.high} x2={c.x + 7} y2={c.low} stroke={color} strokeWidth="1.5" />
          <rect x={c.x} y={bodyTop} width="14" height={bodyH} fill={color} rx="1" />
        </g>
      );
    })}
    <polyline points="20,80 50,70 80,65 110,55 140,45 170,55 200,40 230,25 260,30" stroke="#F5A623" strokeWidth="1.5" strokeDasharray="4 2" fill="none" />
  </svg>
);

export default function EliteCamp() {
  const [activeNav, setActiveNav] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState({});
  const sectionRefs = useRef({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setVisible((v) => ({ ...v, [e.target.id]: true })); }),
      { threshold: 0.15 }
    );
    document.querySelectorAll("[data-animate]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Barlow', sans-serif", background: "#070B1A", color: "#fff", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Playfair+Display:wght@700;800&family=Barlow+Condensed:wght@700;800&display=swap" rel="stylesheet" />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #070B1A; } ::-webkit-scrollbar-thumb { background: #F5A623; border-radius: 2px; }
        .gold { color: #F5A623; }
        .gold-bg { background: #F5A623; }
        .fade-up { opacity: 0; transform: translateY(40px); transition: all 0.7s cubic-bezier(.4,0,.2,1); }
        .fade-up.visible { opacity: 1; transform: translateY(0); }
        .fade-up-2 { transition-delay: 0.15s; } .fade-up-3 { transition-delay: 0.3s; } .fade-up-4 { transition-delay: 0.45s; }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(245,166,35,0.15); }
        .btn-gold { background: #F5A623; color: #070B1A; font-weight: 700; padding: 14px 32px; border-radius: 4px; border: none; cursor: pointer; font-family: 'Barlow Condensed', sans-serif; font-size: 1rem; letter-spacing: 1px; text-transform: uppercase; transition: all 0.2s; display: inline-block; text-decoration: none; }
        .btn-gold:hover { background: #ffc04a; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(245,166,35,0.4); }
        .btn-outline { background: transparent; color: #F5A623; font-weight: 700; padding: 13px 32px; border-radius: 4px; border: 2px solid #F5A623; cursor: pointer; font-family: 'Barlow Condensed', sans-serif; font-size: 1rem; letter-spacing: 1px; text-transform: uppercase; transition: all 0.2s; display: inline-block; text-decoration: none; }
        .btn-outline:hover { background: rgba(245,166,35,0.1); transform: translateY(-2px); }
        .noise { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E"); }
        @media (max-width: 768px) { .hide-mobile { display: none !important; } .mobile-stack { flex-direction: column !important; } .full-mobile { width: 100% !important; } }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(7,11,26,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(245,166,35,0.15)" : "none",
        transition: "all 0.3s ease",
        padding: "0 5%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "72px"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "#F5A623", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Barlow Condensed'", fontWeight: 800, color: "#070B1A", fontSize: "1.1rem" }}>E</div>
          <span style={{ fontFamily: "'Barlow Condensed'", fontWeight: 800, fontSize: "1.4rem", letterSpacing: "2px", textTransform: "uppercase" }}>Elite<span className="gold">Camp</span></span>
        </div>
        <div className="hide-mobile" style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {NAV_LINKS.map((l) => (
            <button key={l} onClick={() => scrollTo(l)} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontFamily: "'Barlow'", fontSize: "0.9rem", letterSpacing: "0.5px", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#F5A623"} onMouseLeave={e => e.target.style.color = "#ccc"}>{l}</button>
          ))}
          <button className="btn-gold" style={{ padding: "10px 24px", fontSize: "0.85rem" }} onClick={() => scrollTo("Pricing")}>Enroll Now</button>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: "#fff", fontSize: "1.5rem", cursor: "pointer" }} className="mobile-menu-btn">☰</button>
      </nav>

      {/* HERO */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "120px 5% 80px" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 50%, rgba(245,166,35,0.08) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(245,166,35,0.05) 0%, transparent 50%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "200px" }}>
          <CandlestickSVG />
        </div>
        <div style={{ maxWidth: "680px", position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(245,166,35,0.12)", border: "1px solid rgba(245,166,35,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "28px" }}>
            <span style={{ width: "6px", height: "6px", background: "#F5A623", borderRadius: "50%", display: "inline-block" }} />
            <span style={{ color: "#F5A623", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase" }}>Next Cohort: April 7, 2025 — Only 20 Spots</span>
          </div>
          <h1 style={{ fontFamily: "'Barlow Condensed'", fontSize: "clamp(3rem, 7vw, 5.5rem)", fontWeight: 800, lineHeight: 1.0, marginBottom: "24px", textTransform: "uppercase", letterSpacing: "-1px" }}>
            Master the<br /><span className="gold">Forex Markets.</span><br />Trade With<br />Confidence.
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#9ca3af", lineHeight: 1.7, marginBottom: "40px", maxWidth: "520px" }}>
            EliteCamp is Nairobi's most practical forex trading bootcamp — turning ambitious Kenyans into disciplined, profitable traders in just 6 weeks.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button className="btn-gold" onClick={() => scrollTo("Pricing")}>Enroll Now →</button>
            <button className="btn-outline" onClick={() => scrollTo("Curriculum")}>View Curriculum</button>
          </div>
        </div>
        <div style={{ position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)", width: "380px", display: "none" }} className="hide-mobile" />
      </section>

      {/* STATS */}
      <section style={{ background: "#0D1426", borderTop: "1px solid rgba(245,166,35,0.2)", borderBottom: "1px solid rgba(245,166,35,0.2)", padding: "40px 5%" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", textAlign: "center" }}>
          {STATS.map((s, i) => (
            <div key={i}>
              <div style={{ fontFamily: "'Barlow Condensed'", fontSize: "2.5rem", fontWeight: 800, color: "#F5A623", letterSpacing: "-1px" }}>{s.value}</div>
              <div style={{ color: "#6b7280", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1px", marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* COHORT DETAILS */}
      <section style={{ padding: "80px 5%" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", background: "linear-gradient(135deg, #0D1426 0%, #111827 100%)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: "16px", padding: "60px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }}>
          <div>
            <p style={{ color: "#F5A623", textTransform: "uppercase", letterSpacing: "3px", fontSize: "0.8rem", marginBottom: "16px", fontWeight: 600 }}>Next Cohort</p>
            <h2 style={{ fontFamily: "'Barlow Condensed'", fontSize: "2.4rem", fontWeight: 800, textTransform: "uppercase", lineHeight: 1.1, marginBottom: "24px" }}>April 7, 2025<br /><span className="gold">Cohort Opening</span></h2>
            <p style={{ color: "#9ca3af", lineHeight: 1.7, marginBottom: "32px" }}>Spots are strictly limited to 20 students per cohort to maintain quality mentorship and personal attention.</p>
            <button className="btn-gold" onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}>Secure Your Spot →</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[["📅", "Start Date", "April 7, 2025"], ["⏱️", "Duration", "6 Weeks"], ["📍", "Location", "Westlands, Nairobi + Online"], ["👥", "Class Size", "20 Students Max"], ["🕐", "Schedule", "Mon, Wed, Fri — 7PM–9PM"]].map(([icon, label, val], i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "40px", height: "40px", background: "rgba(245,166,35,0.1)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>{icon}</div>
                <div>
                  <div style={{ color: "#6b7280", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px" }}>{label}</div>
                  <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 5%", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <div data-animate id="about-text" className={`fade-up ${visible["about-text"] ? "visible" : ""}`}>
            <p style={{ color: "#F5A623", textTransform: "uppercase", letterSpacing: "3px", fontSize: "0.8rem", marginBottom: "16px", fontWeight: 600 }}>About EliteCamp</p>
            <h2 style={{ fontFamily: "'Barlow Condensed'", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, textTransform: "uppercase", marginBottom: "24px" }}>
              Built for Kenyans.<br />Built for <span className="gold">Real Results.</span>
            </h2>
            <p style={{ color: "#9ca3af", lineHeight: 1.8, marginBottom: "20px" }}>
              EliteCamp was founded by professional forex traders who saw too many Kenyans lose money chasing tips and signals without proper education. We built the bootcamp we wish existed when we started.
            </p>
            <p style={{ color: "#9ca3af", lineHeight: 1.8, marginBottom: "32px" }}>
              Our mission is simple: give every Kenyan the skills, mindset, and community to trade forex profitably — whether as a side income or a full-time career.
            </p>
            <div style={{ display: "flex", gap: "40px" }}>
              {[["6 Weeks", "Intensive Training"], ["Live Markets", "Real Trades"], ["Nairobi HQ", "& Online"]].map(([a, b], i) => (
                <div key={i}>
                  <div style={{ fontFamily: "'Barlow Condensed'", fontSize: "1.2rem", fontWeight: 700, color: "#F5A623" }}>{a}</div>
                  <div style={{ color: "#6b7280", fontSize: "0.8rem" }}>{b}</div>
                </div>
              ))}
            </div>
          </div>
          <div data-animate id="about-grid" className={`fade-up fade-up-2 ${visible["about-grid"] ? "visible" : ""}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {[["🎯", "Goal-Driven", "Every module is tied to one goal: making you a profitable trader."],
              ["🤝", "Community", "Join a network of 500+ Kenyan traders supporting each other."],
              ["🔴", "Live Trading", "We trade real markets together — no simulations, real stakes."],
              ["📱", "Always Access", "WhatsApp support, recorded sessions, and ongoing mentorship."]].map(([icon, title, desc], i) => (
              <div key={i} className="card-hover" style={{ background: "#0D1426", border: "1px solid rgba(245,166,35,0.1)", borderRadius: "8px", padding: "24px" }}>
                <div style={{ fontSize: "1.8rem", marginBottom: "12px" }}>{icon}</div>
                <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: "1rem", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>{title}</div>
                <div style={{ color: "#6b7280", fontSize: "0.82rem", lineHeight: 1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section id="curriculum" style={{ padding: "100px 5%", background: "#0A0F20" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }} data-animate id="curr-head" className={`fade-up ${visible["curr-head"] ? "visible" : ""}`}>
            <p style={{ color: "#F5A623", textTransform: "uppercase", letterSpacing: "3px", fontSize: "0.8rem", marginBottom: "16px", fontWeight: 600 }}>The Curriculum</p>
            <h2 style={{ fontFamily: "'Barlow Condensed'", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, textTransform: "uppercase" }}>What You'll <span className="gold">Learn</span></h2>
            <p style={{ color: "#6b7280", marginTop: "16px", maxWidth: "500px", margin: "16px auto 0" }}>7 battle-tested modules designed to build a complete, professional forex trader.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {MODULES.map((m, i) => (
              <div key={i} className="card-hover" data-animate id={`mod-${i}`} style={{ background: "#070B1A", border: "1px solid rgba(245,166,35,0.12)", borderRadius: "8px", padding: "28px", transition: "all 0.3s", opacity: visible[`mod-${i}`] ? 1 : 0, transform: visible[`mod-${i}`] ? "translateY(0)" : "translateY(30px)", transitionDelay: `${i * 0.08}s` }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                  <div style={{ width: "44px", height: "44px", background: "rgba(245,166,35,0.1)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", flexShrink: 0 }}>{m.icon}</div>
                  <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Module {i + 1}</div>
                </div>
                <h3 style={{ fontFamily: "'Barlow Condensed'", fontSize: "1.2rem", fontWeight: 700, marginBottom: "10px" }}>{m.title}</h3>
                <p style={{ color: "#6b7280", fontSize: "0.87rem", lineHeight: 1.7 }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: "100px 5%", background: "#0A0F20" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <p style={{ color: "#F5A623", textTransform: "uppercase", letterSpacing: "3px", fontSize: "0.8rem", marginBottom: "16px", fontWeight: 600 }}>Pricing</p>
            <h2 style={{ fontFamily: "'Barlow Condensed'", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, textTransform: "uppercase" }}>Choose Your <span className="gold">Path</span></h2>
            <p style={{ color: "#6b7280", marginTop: "12px" }}>All plans include M-Pesa payment. Pay in full or in two instalments.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {PRICING.map((p, i) => (
              <div key={i} className="card-hover" style={{
                background: i === 1 ? "linear-gradient(145deg, #1a1f35, #131826)" : "#070B1A",
                border: i === 1 ? "2px solid #F5A623" : "1px solid rgba(245,166,35,0.15)",
                borderRadius: "12px", padding: "36px", position: "relative", overflow: "hidden"
              }}>
                {p.badge && <div style={{ position: "absolute", top: "16px", right: "16px", background: "#F5A623", color: "#070B1A", fontSize: "0.7rem", fontWeight: 700, padding: "4px 12px", borderRadius: "100px", textTransform: "uppercase", letterSpacing: "1px" }}>{p.badge}</div>}
                <div style={{ color: "#6b7280", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "8px" }}>{p.tier}</div>
                <div style={{ fontFamily: "'Barlow Condensed'", fontSize: "2.4rem", fontWeight: 800, color: "#F5A623", marginBottom: "32px" }}>{p.price}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "36px" }}>
                  {p.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.87rem", color: "#d1d5db" }}>
                      <span style={{ color: "#F5A623", flexShrink: 0, marginTop: "2px" }}>✓</span>{f}
                    </div>
                  ))}
                </div>
                <button className={i === 1 ? "btn-gold" : "btn-outline"} style={{ width: "100%", textAlign: "center" }}>{p.cta}</button>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", color: "#4b5563", marginTop: "32px", fontSize: "0.85rem" }}>💚 M-Pesa accepted · Instalment plans available · All prices in Kenyan Shillings</p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{ padding: "100px 5%" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <p style={{ color: "#F5A623", textTransform: "uppercase", letterSpacing: "3px", fontSize: "0.8rem", marginBottom: "16px", fontWeight: 600 }}>Testimonials</p>
            <h2 style={{ fontFamily: "'Barlow Condensed'", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, textTransform: "uppercase" }}>What Our <span className="gold">Traders Say</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card-hover" style={{ background: "#0D1426", border: "1px solid rgba(245,166,35,0.12)", borderRadius: "12px", padding: "32px" }}>
                <div style={{ color: "#F5A623", fontSize: "1.8rem", marginBottom: "16px", lineHeight: 1 }}>"</div>
                <p style={{ color: "#d1d5db", lineHeight: 1.8, marginBottom: "24px", fontStyle: "italic", fontSize: "0.95rem" }}>{t.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "44px", height: "44px", background: "#F5A623", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Barlow Condensed'", fontWeight: 800, color: "#070B1A", fontSize: "0.9rem", flexShrink: 0 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{t.name}</div>
                    <div style={{ color: "#6b7280", fontSize: "0.8rem" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTRUCTOR */}
      <section style={{ padding: "80px 5%", background: "#0A0F20" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center", marginBottom: "48px" }}>
          <p style={{ color: "#F5A623", textTransform: "uppercase", letterSpacing: "3px", fontSize: "0.8rem", marginBottom: "16px", fontWeight: 600 }}>Your Mentors</p>
          <h2 style={{ fontFamily: "'Barlow Condensed'", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, textTransform: "uppercase" }}>Learn From <span className="gold">The Best</span></h2>
        </div>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
          {[
            { init: "JK", name: "James Kariuki", title: "Lead Instructor & Head Trader", exp: "8+ Years Trading Forex", bio: "Former Equity Bank analyst turned full-time forex trader. James has trained over 300 students and manages a personal portfolio of $200K+. Specializes in price action and institutional trading concepts." },
            { init: "SM", name: "Sarah Mwenda", title: "Risk Management Specialist", exp: "6+ Years in Financial Markets", bio: "CFA Level 2 candidate and certified forex trader. Sarah's systematic approach to risk management has made her the go-to mentor for students wanting to protect their accounts while growing consistently." },
          ].map((m, i) => (
            <div key={i} className="card-hover" style={{ background: "#070B1A", border: "1px solid rgba(245,166,35,0.15)", borderRadius: "12px", padding: "36px", display: "flex", gap: "24px", alignItems: "flex-start" }}>
              <div style={{ width: "64px", height: "64px", background: "linear-gradient(135deg, #F5A623, #c07d10)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Barlow Condensed'", fontWeight: 800, fontSize: "1.3rem", color: "#070B1A", flexShrink: 0 }}>{m.init}</div>
              <div>
                <h3 style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: "1.2rem", marginBottom: "4px" }}>{m.name}</h3>
                <div style={{ color: "#F5A623", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px" }}>{m.title}</div>
                <div style={{ color: "#6b7280", fontSize: "0.78rem", marginBottom: "12px" }}>{m.exp}</div>
                <p style={{ color: "#9ca3af", fontSize: "0.85rem", lineHeight: 1.7 }}>{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ padding: "100px 5%" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <p style={{ color: "#F5A623", textTransform: "uppercase", letterSpacing: "3px", fontSize: "0.8rem", marginBottom: "16px", fontWeight: 600 }}>FAQ</p>
            <h2 style={{ fontFamily: "'Barlow Condensed'", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, textTransform: "uppercase" }}>Got <span className="gold">Questions?</span></h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {FAQS.map((f, i) => (
              <div key={i} style={{ background: "#0D1426", border: `1px solid ${openFaq === i ? "rgba(245,166,35,0.4)" : "rgba(245,166,35,0.1)"}`, borderRadius: "8px", overflow: "hidden", transition: "border-color 0.2s" }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", padding: "20px 24px", background: "none", border: "none", color: "#fff", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left", fontFamily: "'Barlow'", fontSize: "0.95rem", fontWeight: 600 }}>
                  {f.q}
                  <span style={{ color: "#F5A623", fontSize: "1.2rem", flexShrink: 0, marginLeft: "16px", transition: "transform 0.2s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
                </button>
                {openFaq === i && <div style={{ padding: "0 24px 20px", color: "#9ca3af", lineHeight: 1.7, fontSize: "0.9rem" }}>{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: "100px 5%", background: "linear-gradient(135deg, #0D1220 0%, #111827 100%)", position: "relative", overflow: "hidden", textAlign: "center" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(245,166,35,0.07) 0%, transparent 70%)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "600px", margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(245,166,35,0.12)", border: "1px solid rgba(245,166,35,0.3)", borderRadius: "100px", padding: "6px 16px", marginBottom: "28px" }}>
            <span style={{ width: "6px", height: "6px", background: "#ef4444", borderRadius: "50%", display: "inline-block", animation: "pulse 1.5s infinite" }} />
            <span style={{ color: "#F5A623", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "1px" }}>🔥 Only 20 Spots Per Cohort</span>
          </div>
          <h2 style={{ fontFamily: "'Barlow Condensed'", fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 800, textTransform: "uppercase", lineHeight: 1.1, marginBottom: "20px" }}>
            Your Trading Journey<br />Starts <span className="gold">April 7th.</span>
          </h2>
          <p style={{ color: "#9ca3af", marginBottom: "40px", lineHeight: 1.7 }}>Don't sit on the sidelines while others build trading income. Join EliteCamp and get the skills, mentors, and community to trade forex with real confidence.</p>
          <button className="btn-gold" style={{ fontSize: "1.1rem", padding: "18px 48px" }}>Claim Your Spot Now →</button>
          <p style={{ color: "#4b5563", marginTop: "20px", fontSize: "0.82rem" }}>M-Pesa accepted · Instalment plans available · 100% practical training</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" style={{ background: "#04060F", borderTop: "1px solid rgba(245,166,35,0.1)", padding: "60px 5% 32px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "60px", marginBottom: "48px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <div style={{ width: "32px", height: "32px", background: "#F5A623", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Barlow Condensed'", fontWeight: 800, color: "#070B1A" }}>E</div>
                <span style={{ fontFamily: "'Barlow Condensed'", fontWeight: 800, fontSize: "1.3rem", letterSpacing: "2px", textTransform: "uppercase" }}>Elite<span className="gold">Camp</span></span>
              </div>
              <p style={{ color: "#6b7280", fontSize: "0.88rem", lineHeight: 1.7, maxWidth: "320px", marginBottom: "24px" }}>Nairobi's leading forex trading bootcamp. Turning ambition into profitable trading skills since 2022.</p>
              <div style={{ display: "flex", gap: "12px" }}>
                {["📸", "🐦", "💬", "▶️"].map((icon, i) => (
                  <div key={i} style={{ width: "36px", height: "36px", background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.2)", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "0.9rem" }}>{icon}</div>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "16px", fontSize: "0.9rem" }}>Quick Links</h4>
              {NAV_LINKS.map((l) => (
                <div key={l} style={{ marginBottom: "10px" }}>
                  <button onClick={() => scrollTo(l)} style={{ background: "none", border: "none", color: "#6b7280", cursor: "pointer", fontSize: "0.87rem", transition: "color 0.2s", fontFamily: "'Barlow'" }}
                    onMouseEnter={e => e.target.style.color = "#F5A623"} onMouseLeave={e => e.target.style.color = "#6b7280"}>{l}</button>
                </div>
              ))}
            </div>
            <div>
              <h4 style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "16px", fontSize: "0.9rem" }}>Contact</h4>
              {[["📍", "Westlands, Nairobi, Kenya"], ["📧", "hello@elitecamp.co.ke"], ["📞", "+254 700 000 000"], ["💬", "WhatsApp: +254 700 000 000"]].map(([icon, val], i) => (
                <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "12px", color: "#6b7280", fontSize: "0.85rem", alignItems: "flex-start" }}>
                  <span>{icon}</span><span>{val}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <p style={{ color: "#374151", fontSize: "0.82rem" }}>© 2025 EliteCamp. All rights reserved. Nairobi, Kenya.</p>
            <p style={{ color: "#374151", fontSize: "0.82rem" }}>Trading involves risk. Past performance does not guarantee future results.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
