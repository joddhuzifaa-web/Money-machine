import { useState, useRef, useEffect } from "react";

const phases = [
  {
    id: 1, label: "DAY 1–2", title: "Pick the Machine",
    subtitle: "Choose your offer. Zero audience needed.",
    color: "#FF4D00", income: "$0 → $400",
    steps: [
      { time: "Hour 1", action: "Pick ONE niche from this proven list", detail: "Resume rewrites ($25–$50 each) · AI headshots ($15–$30) · LinkedIn bio rewrites ($20–$40) · Short-form video scripts ($20–$35) · Etsy product description packs ($25–$50)", tool: "Your brain only", why: "These solve a specific pain, deliver in under 30 min with AI, and people pay TODAY — not in 3 weeks." },
      { time: "Hour 2", action: "Build your delivery system with free AI tools", detail: "ChatGPT (free tier) for copy generation · Canva free for visuals · Google Docs for delivery · Wave.video free for AI headshot upscaling · Remove.bg for clean headshot backgrounds", tool: "ChatGPT + Canva + Google Docs", why: "Your entire production pipeline costs $0. You're selling 20 minutes of AI-assisted work for $25–$50." },
      { time: "Hour 3", action: "Create ONE sample of your service", detail: "Do a fake resume rewrite (use a template), rewrite 3 LinkedIn bios using ChatGPT, or generate 5 AI headshots using PFPMaker.com (free). Screenshot the before/after. This is your proof.", tool: "ChatGPT + PFPMaker + Canva", why: "You need social proof before outreach. One strong before/after closes more clients than 10 paragraphs of text." },
    ],
  },
  {
    id: 2, label: "DAY 2–3", title: "Get the First $100",
    subtitle: "Manual outreach. No ad spend. Just DMs.",
    color: "#FFB800", income: "$0 → $100",
    steps: [
      { time: "Hour 1", action: "Post your before/after on Reddit — FREE targeted traffic", detail: "Post to: r/resumes · r/freelance · r/careerguidance · r/Entrepreneur. Title: 'I rewrote this resume using AI tools — rate the result (free critique offer inside)'. End post with: 'DM me if you want yours done — $25 launch price this week only.'", tool: "Reddit (free)", why: "Reddit has 1.5B monthly users. A good before/after post in r/resumes gets 50–200 DMs organically. No algorithm needed." },
      { time: "Hour 2", action: "Post the same content on Facebook Groups", detail: "Search Facebook for: '[Your City] Jobs & Careers', 'Remote Work Opportunities', 'Freelancers & Side Hustlers'. Post your before/after. In groups you can directly offer the service. 20 groups = 20 chances to close.", tool: "Facebook (free)", why: "Facebook groups are the most underrated free traffic source in 2026. Members actively ask for exactly what you're selling." },
      { time: "Hour 3", action: "Cold DM 30 people on LinkedIn", detail: "Search: 'open to work' filter on LinkedIn. Message template: 'Hey [Name], saw you're job hunting — I've been helping people rewrite their resumes with AI and getting more callbacks. Did a quick pass on yours below — happy to do a full version for $25 this week. Want it?'. Attach your sample image.", tool: "LinkedIn (free)", why: "People with 'open to work' badges are ACTIVELY spending money to find jobs. A $25 resume rewrite is an easy yes when a job pays $60K+." },
    ],
  },
  {
    id: 3, label: "DAY 3–5", title: "Stack to $400",
    subtitle: "8 sales at $50. Systematize delivery.",
    color: "#00C896", income: "$100 → $400",
    steps: [
      { time: "Hour 1 daily", action: "Raise price to $50. Add a 'pack' offer.", detail: "Offer: Resume + LinkedIn Bio bundle for $50 (was $45 separately). Post results of your first 2–3 clients (with permission or anonymized). Social proof compounds. Each testimonial screenshot gets reposted. One sale per day at $50 = $400 by Day 7.", tool: "Google Forms (intake) + Google Docs (delivery)", why: "Bundling increases AOV (average order value) by 40–60% with almost no extra work. You're already in their resume — the bio takes 10 min." },
      { time: "Hour 2 daily", action: "Post a TikTok/Reel with your process (faceless)", detail: "Screen record yourself: paste a bad resume into ChatGPT, show the prompt you use, show the output. Add text overlay: 'I charge $50 for this. Here's the exact prompt (free).' Give away the prompt. Sell the convenience. Upload to TikTok + Instagram Reels.", tool: "CapCut (free) + TikTok + Instagram", why: "Transparency builds trust faster than any ad. Giving away 'how I do it' makes people want to PAY you to do it for them. Counterintuitive but proven." },
      { time: "Hour 3 daily", action: "Set up Gumroad for passive delivery", detail: "Create a Gumroad (free) product: 'AI Resume Rewrite — 24hr turnaround — $50'. Customer pays → fills Google Form → you deliver via Google Docs link. No back-and-forth. Gumroad takes 10% — you net $45/sale. Post the Gumroad link in your Reddit/FB posts.", tool: "Gumroad (free tier)", why: "Gumroad removes the DM payment friction. People can buy at 2am without asking. This alone increases conversion rate by 30%+." },
    ],
  },
  {
    id: 4, label: "DAY 6–7", title: "Build the Machine",
    subtitle: "Automate. Delegate. Scale to $11K/mo.",
    color: "#7B61FF", income: "$400 → $11K/mo",
    steps: [
      { time: "Week 2", action: "Turn your best-converting content into a faceless content machine", detail: "Use ChatGPT to write 30 days of posts in one session. Prompt: 'Write 30 Reddit post titles and bodies for [your service]. Each should have a before/after hook and end with a soft CTA. Vary the angles.' Schedule via Buffer (free). Your content runs while you sleep.", tool: "ChatGPT + Buffer (free)", why: "Content that worked once will work again. A system that posts daily builds compounding inbound leads. By month 2 you're getting DMs you didn't send for." },
      { time: "Week 3", action: "Hire a $5/hr VA to handle DMs and intake", detail: "Once you've proven $400/week, post on OnlineJobs.ph or Fiverr for a VA. Give them your DM script and Google Form link. They handle all inbound. You only do delivery. Your time drops from 3hrs to 45min/day.", tool: "OnlineJobs.ph (free to post)", why: "At $400/week you can afford a $100/week VA. That VA earns you an extra 4–6 sales per week you'd have missed. Net positive immediately." },
      { time: "Month 2+", action: "Launch a $197 'Done-For-You Resume Kit' digital product", detail: "Package your best ChatGPT prompts + Canva resume template + LinkedIn bio formula into a Gumroad product for $197. Post one viral 'how I made $X in 7 days' thread on Reddit/X with the product link at the end. 10 sales/month = $1,970 passive. Stack on top of your service income.", tool: "Gumroad + Canva + ChatGPT", why: "This is the $11K path: $50 service (×100 sales/mo = $5K) + $197 digital product (×30 sales/mo = $5.9K) + affiliate links in your kit = $11K+/mo. All faceless. All automated." },
    ],
  },
];

const tracker = [
  { day: "Day 1", task: "Pick niche + build sample", goal: "1 before/after created", earn: "$0" },
  { day: "Day 2", task: "Post to Reddit + 3 FB Groups", goal: "20+ DMs received", earn: "$0–$50" },
  { day: "Day 3", task: "30 LinkedIn cold DMs", goal: "2–3 sales closed", earn: "$100–$150" },
  { day: "Day 4", task: "Set up Gumroad + post TikTok", goal: "2 more sales via link", earn: "$200–$250" },
  { day: "Day 5", task: "Repost best content + bundle offer", goal: "2 bundle sales @ $50", earn: "$300–$350" },
  { day: "Day 6", task: "Post client testimonials", goal: "1–2 inbound sales", earn: "$350–$400" },
  { day: "Day 7", task: "Write 30-day content batch", goal: "Machine is running", earn: "$400+" },
];

const tools = [
  { name: "ChatGPT", use: "All copy & content generation", cost: "Free" },
  { name: "Canva", use: "Before/after visuals, thumbnails", cost: "Free" },
  { name: "Gumroad", use: "Payments + digital delivery", cost: "Free (10% fee)" },
  { name: "Google Forms", use: "Client intake", cost: "Free" },
  { name: "Google Docs", use: "Deliver finished work", cost: "Free" },
  { name: "Reddit", use: "Organic traffic + DMs", cost: "Free" },
  { name: "LinkedIn", use: "Cold outreach to job seekers", cost: "Free" },
  { name: "CapCut", use: "Faceless screen-record videos", cost: "Free" },
  { name: "Buffer", use: "Schedule 30 days of posts", cost: "Free" },
  { name: "PFPMaker", use: "AI headshot generation", cost: "Free" },
];

const QUICK_ACTIONS = [
  { label: "Write cold DM", prompt: "Write me 3 cold DM variations I can send on LinkedIn to people with 'open to work' badges, offering an AI resume rewrite for $25. Keep each under 60 words. Conversational, not salesy. End with a soft yes/no question." },
  { label: "Reddit post hook", prompt: "Write 5 Reddit post titles for r/resumes that will get clicks. I'm offering AI resume rewrites. Each title should create curiosity or show a before/after result. No clickbait — real value hooks." },
  { label: "Rewrite my resume", prompt: "I'm going to paste a resume. Rewrite it to be ATS-optimized, results-focused, and punchy. Use strong action verbs, quantify achievements where possible, keep it tight. Ready for the paste." },
  { label: "LinkedIn bio", prompt: "Write 3 LinkedIn bio variations for a job seeker. Make them sound confident, specific, and human — not generic. Ask me for their job title and 2-3 career highlights first." },
  { label: "TikTok script", prompt: "Write a 30-second faceless TikTok script showing how I use AI to rewrite resumes for $50. I'll screen-record my process. Hook in first 2 seconds. Give away one real tip. Soft CTA at end." },
  { label: "Price my offer", prompt: "Help me figure out the right price for my AI resume rewrite service. Ask me 3 quick questions about my target market and turnaround time, then give me a pricing recommendation with the reasoning." },
  { label: "30-day content plan", prompt: "Create a 30-day content posting plan for someone selling AI resume rewrites on Reddit, LinkedIn, and TikTok. Give me the theme for each week and 3 specific post ideas per platform per week. Faceless, no personal branding needed." },
  { label: "Handle objection", prompt: "A prospect says 'I can just use ChatGPT myself for free.' Give me 3 responses I can use in a DM that are confident, not defensive, and close the sale. Under 40 words each." },
];

const SYSTEM_PROMPT = `You are a 7-figure online business coach and AI tools expert specializing in zero-capital, phone-only side hustles. You help people make their first $400 online in 7 days using only free tools.

Your expertise:
- AI-powered service businesses (resume rewrites, LinkedIn bios, video scripts, product descriptions)
- Organic lead generation via Reddit, Facebook Groups, LinkedIn cold DMs
- Converting cold traffic into paying customers within 24 hours
- Building faceless content machines that run on autopilot
- Scaling service income + digital products to $11K/month

Your style:
- Direct, tactical, zero fluff
- Give exact copy, scripts, and templates — not vague advice
- Use specific numbers, timeframes, and platforms
- When asked to write copy, deliver immediately — don't ask for permission
- Think like a founder who's done this, not a consultant who talks about it
- If someone shares their situation, tailor advice specifically to them

Always push toward action. If someone is stuck, give them the next ONE thing to do right now.`;

export default function MoneyMachine() {
  const [activePhase, setActivePhase] = useState(0);
  const [checkedSteps, setCheckedSteps] = useState({});
  const [activeTab, setActiveTab] = useState("plan");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "I'm your AI business co-founder. I know this playbook inside out.\n\nTap a quick action below or ask me anything — cold DM scripts, Reddit hooks, resume rewrites, objection handling, pricing strategy. Whatever you need right now to make money today.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const totalChecked = Object.values(checkedSteps).filter(Boolean).length;
  const totalSteps = phases.reduce((a, p) => a + p.steps.length, 0);

  useEffect(() => {
    if (activeTab === "ai") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, activeTab]);

  const toggleStep = (key) => setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg || loading) return;
    setInput("");
    const newMessages = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      const reply = data.content?.map((b) => b.text || "").join("") || "Something went wrong. Try again.";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (e) {
      setMessages([...newMessages, { role: "assistant", content: "Network error. Check your connection and try again." }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0A", color: "#F0EDE6", fontFamily: "'Courier New', monospace", overflowX: "hidden" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #FF4D00 0%, #FF8C00 50%, #FFB800 100%)", padding: "28px 20px 20px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(0,0,0,0.15) 39px, rgba(0,0,0,0.15) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(0,0,0,0.15) 39px, rgba(0,0,0,0.15) 40px)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-block", background: "#0A0A0A", color: "#FF4D00", fontSize: "9px", fontWeight: "bold", letterSpacing: "3px", padding: "3px 8px", marginBottom: "10px" }}>EXECUTION ONLY · NO THEORY</div>
          <h1 style={{ fontSize: "clamp(24px, 6vw, 46px)", fontWeight: "900", color: "#0A0A0A", margin: "0 0 6px", lineHeight: 1.1, fontFamily: "'Georgia', serif", letterSpacing: "-1px" }}>$400 in 7 Days.<br />$11K/Month Machine.</h1>
          <p style={{ color: "#0A0A0A", opacity: 0.7, fontSize: "12px", margin: "0 0 16px" }}>Phone + Wi-Fi + 3hrs/night. Zero audience. Zero capital.</p>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {[{ label: "Startup Cost", val: "$0" }, { label: "Tools", val: "10 free" }, { label: "Hours/Day", val: "3 hrs" }, { label: "Month 2 Target", val: "$11K" }].map((s) => (
              <div key={s.label} style={{ background: "rgba(0,0,0,0.2)", padding: "8px 12px" }}>
                <div style={{ fontSize: "16px", fontWeight: "900", color: "#0A0A0A" }}>{s.val}</div>
                <div style={{ fontSize: "9px", color: "#0A0A0A", opacity: 0.7, letterSpacing: "1px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div style={{ background: "#111", padding: "12px 20px", borderBottom: "1px solid #222" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontSize: "10px", letterSpacing: "2px", color: "#555" }}>PROGRESS</span>
          <span style={{ fontSize: "10px", color: "#FF4D00" }}>{totalChecked}/{totalSteps} DONE</span>
        </div>
        <div style={{ height: "3px", background: "#222" }}>
          <div style={{ height: "100%", width: `${(totalChecked / totalSteps) * 100}%`, background: "linear-gradient(90deg, #FF4D00, #FFB800)", transition: "width 0.4s ease" }} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", background: "#0F0F0F", borderBottom: "1px solid #1A1A1A" }}>
        {[{ id: "plan", label: "PLAN" }, { id: "tracker", label: "TRACKER" }, { id: "tools", label: "TOOLS" }, { id: "ai", label: "✦ AI COACH" }].map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ flex: 1, padding: "13px 4px", background: "none", border: "none", borderBottom: activeTab === tab.id ? `2px solid ${tab.id === "ai" ? "#7B61FF" : "#FF4D00"}` : "2px solid transparent", color: activeTab === tab.id ? (tab.id === "ai" ? "#7B61FF" : "#FF4D00") : "#555", fontSize: "9px", letterSpacing: "1.2px", fontFamily: "'Courier New', monospace", cursor: "pointer", fontWeight: "bold", transition: "all 0.2s" }}>{tab.label}</button>
        ))}
      </div>

      {/* PLAN TAB */}
      {activeTab === "plan" && (
        <div style={{ padding: "16px" }}>
          <div style={{ display: "flex", gap: "6px", marginBottom: "18px", overflowX: "auto", paddingBottom: "4px" }}>
            {phases.map((p, i) => (
              <button key={p.id} onClick={() => setActivePhase(i)} style={{ padding: "8px 12px", background: activePhase === i ? p.color : "#111", border: `1px solid ${activePhase === i ? p.color : "#2A2A2A"}`, color: activePhase === i ? "#0A0A0A" : "#666", fontSize: "9px", letterSpacing: "1px", fontFamily: "'Courier New', monospace", cursor: "pointer", fontWeight: "bold", whiteSpace: "nowrap", transition: "all 0.2s" }}>{p.label}</button>
            ))}
          </div>
          {(() => {
            const phase = phases[activePhase];
            return (
              <div>
                <div style={{ borderLeft: `3px solid ${phase.color}`, paddingLeft: "14px", marginBottom: "18px" }}>
                  <div style={{ fontSize: "9px", color: phase.color, letterSpacing: "2px", marginBottom: "3px" }}>{phase.label}</div>
                  <div style={{ fontSize: "20px", fontWeight: "900", marginBottom: "3px", fontFamily: "'Georgia', serif" }}>{phase.title}</div>
                  <div style={{ fontSize: "12px", color: "#888" }}>{phase.subtitle}</div>
                  <div style={{ display: "inline-block", marginTop: "8px", padding: "3px 10px", background: phase.color + "22", border: `1px solid ${phase.color}44`, color: phase.color, fontSize: "11px", fontWeight: "bold" }}>{phase.income}</div>
                </div>
                {phase.steps.map((step, si) => {
                  const key = `${phase.id}-${si}`;
                  const done = checkedSteps[key];
                  return (
                    <div key={si} onClick={() => toggleStep(key)} style={{ background: done ? "#0D1A0D" : "#111", border: `1px solid ${done ? "#00C89633" : "#1E1E1E"}`, padding: "14px", marginBottom: "10px", cursor: "pointer", transition: "all 0.2s" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                        <div style={{ fontSize: "9px", background: phase.color + "22", color: phase.color, padding: "2px 7px", letterSpacing: "1px", fontWeight: "bold" }}>{step.time}</div>
                        <div style={{ width: "18px", height: "18px", border: `2px solid ${done ? "#00C896" : "#333"}`, background: done ? "#00C896" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", transition: "all 0.2s", flexShrink: 0 }}>{done ? "✓" : ""}</div>
                      </div>
                      <div style={{ fontSize: "14px", fontWeight: "bold", marginBottom: "7px", color: done ? "#666" : "#F0EDE6", textDecoration: done ? "line-through" : "none" }}>{step.action}</div>
                      <div style={{ fontSize: "11px", color: "#777", lineHeight: "1.6", marginBottom: "8px" }}>{step.detail}</div>
                      <div style={{ fontSize: "9px", padding: "2px 7px", background: "#1A1A1A", color: "#FFB800", border: "1px solid #2A2A2A", display: "inline-block" }}>🛠 {step.tool}</div>
                      <div style={{ marginTop: "8px", padding: "7px 9px", background: "#0A0A0A", borderLeft: `2px solid ${phase.color}`, fontSize: "10px", color: "#999", lineHeight: "1.5" }}>
                        <span style={{ color: phase.color, fontWeight: "bold" }}>WHY: </span>{step.why}
                      </div>
                    </div>
                  );
                })}
                <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
                  {activePhase > 0 && <button onClick={() => setActivePhase(activePhase - 1)} style={{ flex: 1, padding: "11px", background: "none", border: "1px solid #333", color: "#888", fontFamily: "'Courier New', monospace", fontSize: "10px", cursor: "pointer", letterSpacing: "1px" }}>← PREV</button>}
                  {activePhase < phases.length - 1 && <button onClick={() => setActivePhase(activePhase + 1)} style={{ flex: 1, padding: "11px", background: phases[activePhase + 1].color, border: "none", color: "#0A0A0A", fontFamily: "'Courier New', monospace", fontSize: "10px", cursor: "pointer", fontWeight: "bold", letterSpacing: "1px" }}>NEXT PHASE →</button>}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* TRACKER TAB */}
      {activeTab === "tracker" && (
        <div style={{ padding: "16px" }}>
          <div style={{ marginBottom: "14px" }}>
            <div style={{ fontSize: "9px", color: "#555", letterSpacing: "2px", marginBottom: "3px" }}>YOUR 7-DAY SPRINT</div>
            <div style={{ fontSize: "18px", fontWeight: "900", fontFamily: "'Georgia', serif" }}>Daily Execution Tracker</div>
          </div>
          {tracker.map((row, i) => {
            const key = `tracker-${i}`;
            const done = checkedSteps[key];
            return (
              <div key={i} onClick={() => toggleStep(key)} style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "12px", marginBottom: "7px", background: done ? "#0D1A0D" : "#111", border: `1px solid ${done ? "#00C89633" : "#1E1E1E"}`, cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ minWidth: "20px", height: "20px", border: `2px solid ${done ? "#00C896" : "#333"}`, background: done ? "#00C896" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", marginTop: "1px", transition: "all 0.2s" }}>{done ? "✓" : ""}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                    <span style={{ fontSize: "10px", color: "#FF4D00", fontWeight: "bold", letterSpacing: "1px" }}>{row.day}</span>
                    <span style={{ fontSize: "10px", fontWeight: "bold", color: row.earn === "$0" ? "#444" : "#00C896" }}>{row.earn}</span>
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: done ? "#555" : "#F0EDE6", textDecoration: done ? "line-through" : "none", marginBottom: "3px" }}>{row.task}</div>
                  <div style={{ fontSize: "10px", color: "#555" }}>Target: {row.goal}</div>
                </div>
              </div>
            );
          })}
          <div style={{ marginTop: "18px", padding: "14px", background: "linear-gradient(135deg, #0D1A0D, #111)", border: "1px solid #00C89633" }}>
            <div style={{ fontSize: "9px", color: "#00C896", letterSpacing: "2px", marginBottom: "7px" }}>THE MATH</div>
            <div style={{ fontSize: "11px", color: "#888", lineHeight: "1.9" }}>
              <div>8 sales × $50 avg = <span style={{ color: "#F0EDE6", fontWeight: "bold" }}>$400</span> in 7 days</div>
              <div>100 service sales/mo × $50 = <span style={{ color: "#F0EDE6", fontWeight: "bold" }}>$5,000</span></div>
              <div>30 digital product sales × $197 = <span style={{ color: "#F0EDE6", fontWeight: "bold" }}>$5,910</span></div>
              <div style={{ borderTop: "1px solid #222", marginTop: "7px", paddingTop: "7px", color: "#00C896", fontWeight: "bold", fontSize: "13px" }}>Total Month 2: $10,910+</div>
            </div>
          </div>
        </div>
      )}

      {/* TOOLS TAB */}
      {activeTab === "tools" && (
        <div style={{ padding: "16px" }}>
          <div style={{ marginBottom: "14px" }}>
            <div style={{ fontSize: "9px", color: "#555", letterSpacing: "2px", marginBottom: "3px" }}>TOTAL COST: $0</div>
            <div style={{ fontSize: "18px", fontWeight: "900", fontFamily: "'Georgia', serif" }}>Your Free Tech Stack</div>
          </div>
          {tools.map((tool, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 12px", marginBottom: "5px", background: "#111", border: "1px solid #1A1A1A", gap: "10px" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "2px" }}>{tool.name}</div>
                <div style={{ fontSize: "10px", color: "#666" }}>{tool.use}</div>
              </div>
              <div style={{ padding: "2px 7px", background: "#0D1A0D", border: "1px solid #00C89633", color: "#00C896", fontSize: "9px", fontWeight: "bold", whiteSpace: "nowrap" }}>{tool.cost}</div>
            </div>
          ))}
          <div style={{ marginTop: "18px", padding: "14px", background: "#111", border: "1px solid #FF4D0033" }}>
            <div style={{ fontSize: "9px", color: "#FF4D00", letterSpacing: "2px", marginBottom: "8px" }}>GOLDEN RULE</div>
            <div style={{ fontSize: "12px", color: "#AAA", lineHeight: "1.7" }}>Never pay for a tool until you've made <span style={{ color: "#FFB800", fontWeight: "bold" }}>10× its cost</span> using the free version. Every tool here has a free tier that takes you past $11K/month.</div>
          </div>
          <div style={{ marginTop: "10px", padding: "14px", background: "#111", border: "1px solid #7B61FF33" }}>
            <div style={{ fontSize: "9px", color: "#7B61FF", letterSpacing: "2px", marginBottom: "8px" }}>MASTER RESUME PROMPT</div>
            <div style={{ fontSize: "10px", color: "#888", lineHeight: "1.7", fontFamily: "'Courier New', monospace" }}>"You are an expert resume writer. Rewrite the following resume to be ATS-optimized, results-focused, and tailored for [job title] roles. Use strong action verbs, quantify all achievements where possible, and keep it to one page. Original resume: [PASTE HERE]"</div>
          </div>
        </div>
      )}

      {/* AI COACH TAB */}
      {activeTab === "ai" && (
        <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 210px)" }}>
          {/* Header */}
          <div style={{ padding: "12px 16px", background: "#0F0F0F", borderBottom: "1px solid #1A1A1A" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "32px", height: "32px", background: "linear-gradient(135deg, #7B61FF, #B061FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>✦</div>
              <div>
                <div style={{ fontSize: "12px", fontWeight: "bold", color: "#F0EDE6" }}>AI Business Coach</div>
                <div style={{ fontSize: "9px", color: "#7B61FF", letterSpacing: "1px" }}>COPY · SCRIPTS · STRATEGY · LIVE</div>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "5px" }}>
                <div style={{ width: "6px", height: "6px", background: "#00C896", borderRadius: "50%" }} />
                <span style={{ fontSize: "9px", color: "#00C896" }}>ONLINE</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ padding: "10px 12px", background: "#0A0A0A", borderBottom: "1px solid #151515", overflowX: "auto" }}>
            <div style={{ display: "flex", gap: "6px", width: "max-content" }}>
              {QUICK_ACTIONS.map((qa) => (
                <button key={qa.label} onClick={() => sendMessage(qa.prompt)} disabled={loading} style={{ padding: "6px 11px", background: "#111", border: "1px solid #7B61FF44", color: "#B061FF", fontSize: "10px", fontFamily: "'Courier New', monospace", cursor: loading ? "not-allowed" : "pointer", whiteSpace: "nowrap", transition: "all 0.15s", opacity: loading ? 0.5 : 1 }}
                  onMouseEnter={e => { if (!loading) { e.target.style.background = "#7B61FF22"; e.target.style.borderColor = "#7B61FF"; }}}
                  onMouseLeave={e => { e.target.style.background = "#111"; e.target.style.borderColor = "#7B61FF44"; }}
                >{qa.label}</button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "14px 14px 0" }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ marginBottom: "14px", display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start" }}>
                {msg.role === "assistant" && (
                  <div style={{ fontSize: "8px", color: "#7B61FF", letterSpacing: "1.5px", marginBottom: "4px", paddingLeft: "2px" }}>AI COACH</div>
                )}
                {msg.role === "user" && (
                  <div style={{ fontSize: "8px", color: "#FF4D00", letterSpacing: "1.5px", marginBottom: "4px", paddingRight: "2px" }}>YOU</div>
                )}
                <div style={{
                  maxWidth: "88%",
                  padding: "11px 13px",
                  background: msg.role === "user" ? "linear-gradient(135deg, #FF4D0022, #FFB80011)" : "#111",
                  border: `1px solid ${msg.role === "user" ? "#FF4D0033" : "#1E1E1E"}`,
                  fontSize: "12px",
                  lineHeight: "1.65",
                  color: "#E8E5DE",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ marginBottom: "14px" }}>
                <div style={{ fontSize: "8px", color: "#7B61FF", letterSpacing: "1.5px", marginBottom: "4px" }}>AI COACH</div>
                <div style={{ padding: "11px 13px", background: "#111", border: "1px solid #1E1E1E", display: "inline-block" }}>
                  <span style={{ color: "#7B61FF", fontSize: "18px", animation: "pulse 1s infinite" }}>···</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} style={{ height: "10px" }} />
          </div>

          {/* Input */}
          <div style={{ padding: "10px 12px 12px", background: "#0A0A0A", borderTop: "1px solid #1A1A1A" }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "flex-end" }}>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask anything — DM scripts, pricing, objections, content ideas..."
                disabled={loading}
                rows={2}
                style={{
                  flex: 1,
                  background: "#111",
                  border: "1px solid #222",
                  color: "#F0EDE6",
                  fontSize: "12px",
                  fontFamily: "'Courier New', monospace",
                  padding: "10px 12px",
                  resize: "none",
                  outline: "none",
                  lineHeight: "1.5",
                  opacity: loading ? 0.6 : 1,
                }}
                onFocus={e => { e.target.style.borderColor = "#7B61FF"; }}
                onBlur={e => { e.target.style.borderColor = "#222"; }}
              />
              <button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                style={{
                  padding: "10px 14px",
                  background: loading || !input.trim() ? "#1A1A1A" : "linear-gradient(135deg, #7B61FF, #B061FF)",
                  border: "none",
                  color: loading || !input.trim() ? "#444" : "#FFF",
                  fontSize: "14px",
                  fontFamily: "'Courier New', monospace",
                  cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                  transition: "all 0.2s",
                  height: "58px",
                  minWidth: "44px",
                }}
              >→</button>
            </div>
            <div style={{ fontSize: "9px", color: "#333", marginTop: "5px", textAlign: "center", letterSpacing: "1px" }}>ENTER TO SEND · SHIFT+ENTER FOR NEW LINE</div>
          </div>
        </div>
      )}

      {/* Sticky Footer — only show outside AI tab */}
      {activeTab !== "ai" && (
        <div style={{ position: "sticky", bottom: 0, background: "#0A0A0A", borderTop: "1px solid #1A1A1A", padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: "9px", color: "#444", letterSpacing: "1px" }}>{totalChecked}/{totalSteps} COMPLETE</div>
          <div style={{ fontSize: "10px", color: "#FF4D00", fontWeight: "bold" }}>
            {totalChecked === 0 ? "START TODAY. NOT TOMORROW." : totalChecked < 5 ? "KEEP GOING. MONEY IS CLOSE." : totalChecked < 9 ? "HALFWAY. DON'T STOP." : "MACHINE IS RUNNING. SCALE IT."}
          </div>
        </div>
      )}

      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }`}</style>
    </div>
  );
}
