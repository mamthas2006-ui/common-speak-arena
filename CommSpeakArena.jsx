
/* ═══════════════════════════════════════════════════════════════════════════
   COMMSPEAK ARENA — Production-Grade Communication Training Platform
   Built for: College / Adult learners
   Skills: Public Speaking · Debate & Argumentation · Writing & Grammar
   Design: Dark editorial with amber/teal accents, Playfair + JetBrains Mono
   ═══════════════════════════════════════════════════════════════════════════ */

// ─── GLOBAL STYLES ──────────────────────────────────────────────────────────
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,900;1,600;1,700&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:ital,wght@0,400;0,500;1,400&display=swap');

:root {
  --bg:       #070709;
  --surface:  #0e0e14;
  --elevated: #141420;
  --border:   #1f1f30;
  --border2:  #2a2a40;
  --amber:    #e8a020;
  --amber-d:  #b87a10;
  --amber-l:  #f5c050;
  --teal:     #20c8b0;
  --rose:     #e84060;
  --violet:   #9060f0;
  --text:     #f0f0f8;
  --text-2:   #9090b8;
  --text-3:   #50507a;
  --green:    #40d090;
  --ff-head:  'Playfair Display', Georgia, serif;
  --ff-body:  'Outfit', sans-serif;
  --ff-mono:  'JetBrains Mono', monospace;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--ff-body);
  font-size: 15px;
  line-height: 1.6;
  min-height: 100vh;
  overflow-x: hidden;
}

body::before {
  content: '';
  position: fixed;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 40% at 80% 10%, rgba(232,160,32,0.06) 0%, transparent 60%),
    radial-gradient(ellipse 50% 35% at 10% 90%, rgba(32,200,176,0.05) 0%, transparent 55%);
  pointer-events: none;
  z-index: 0;
}

#root { position: relative; z-index: 1; }

::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 99px; }

/* ── Keyframes ── */
@keyframes fadeUp   { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
@keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
@keyframes slideIn  { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
@keyframes pulse    { 0%,100% { opacity:1; } 50% { opacity:.45; } }
@keyframes shimmer  { 0% { background-position:200% 0; } 100% { background-position:-200% 0; } }
@keyframes spin     { to { transform:rotate(360deg); } }
@keyframes glow     { 0%,100% { opacity:.6; } 50% { opacity:1; } }
@keyframes ticker   { 0% { transform:translateY(100%); opacity:0; } 15%,85% { transform:translateY(0); opacity:1; } 100% { transform:translateY(-100%); opacity:0; } }
@keyframes pop      { 0% { transform:scale(.8); opacity:0; } 60% { transform:scale(1.08); } 100% { transform:scale(1); opacity:1; } }
@keyframes barFill  { from { width:0; } to { width:var(--w); } }
@keyframes scanline { 0% { top:-5%; } 100% { top:105%; } }
@keyframes borderAnim { 0%,100% { border-color:var(--amber); } 50% { border-color:var(--teal); } }
@keyframes float    { 0%,100% { transform:translateY(0px); } 50% { transform:translateY(-8px); } }

/* ── Utility classes ── */
.fade-up   { animation: fadeUp .5s cubic-bezier(.22,1,.36,1) both; }
.fade-in   { animation: fadeIn .35s ease both; }
.slide-in  { animation: slideIn .4s cubic-bezier(.22,1,.36,1) both; }
.pop       { animation: pop .4s cubic-bezier(.22,1,.36,1) both; }

.delay-1 { animation-delay:.08s; }
.delay-2 { animation-delay:.16s; }
.delay-3 { animation-delay:.24s; }
.delay-4 { animation-delay:.32s; }
.delay-5 { animation-delay:.40s; }

/* ── Card ── */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  position: relative;
  overflow: hidden;
}
.card::after {
  content:'';
  position:absolute;
  inset:0;
  background: linear-gradient(135deg, rgba(255,255,255,.015) 0%, transparent 50%);
  pointer-events:none;
  border-radius:inherit;
}

/* ── Buttons ── */
.btn {
  cursor: pointer;
  border: none;
  font-family: var(--ff-body);
  font-weight: 600;
  letter-spacing: .3px;
  transition: all .2s cubic-bezier(.22,1,.36,1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 10px;
  user-select: none;
}
.btn:active { transform: scale(.96); }
.btn-primary {
  background: linear-gradient(135deg, var(--amber) 0%, var(--amber-d) 100%);
  color: #0a0802;
  font-weight: 700;
  padding: 14px 28px;
  font-size: 15px;
  box-shadow: 0 4px 20px rgba(232,160,32,.25);
}
.btn-primary:hover:not(:disabled) {
  background: linear-gradient(135deg, var(--amber-l) 0%, var(--amber) 100%);
  box-shadow: 0 6px 28px rgba(232,160,32,.4);
  transform: translateY(-2px);
}
.btn-primary:disabled { opacity:.4; cursor:not-allowed; transform:none; }
.btn-ghost {
  background: transparent;
  color: var(--text-2);
  border: 1px solid var(--border2);
  padding: 10px 18px;
  font-size: 13px;
}
.btn-ghost:hover { background: var(--elevated); color: var(--text); border-color: var(--border2); }
.btn-icon {
  background: var(--elevated);
  border: 1px solid var(--border);
  color: var(--text-2);
  width: 38px;
  height: 38px;
  border-radius: 10px;
  padding: 0;
  font-size: 16px;
}
.btn-icon:hover { color: var(--text); border-color: var(--border2); }

/* ── Textarea ── */
.textarea {
  width: 100%;
  background: var(--bg);
  border: 1.5px solid var(--border);
  border-radius: 12px;
  color: var(--text);
  font-family: var(--ff-mono);
  font-size: 13.5px;
  line-height: 1.8;
  padding: 18px 20px;
  resize: vertical;
  transition: border-color .25s, box-shadow .25s;
}
.textarea:focus { outline:none; border-color: var(--amber); box-shadow: 0 0 0 3px rgba(232,160,32,.1); }
.textarea::placeholder { color: var(--text-3); font-style: italic; }

/* ── Tag / Badge ── */
.badge {
  display:inline-flex; align-items:center; gap:5px;
  padding: 3px 10px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .5px;
  text-transform: uppercase;
}

/* ── Progress ── */
.progress-track {
  background: var(--border);
  border-radius: 99px;
  overflow: hidden;
  height: 6px;
}
.progress-fill {
  height: 100%;
  border-radius: 99px;
  transition: width 1s cubic-bezier(.22,1,.36,1);
}

/* ── Score ring ── */
.score-ring { position:relative; display:inline-flex; align-items:center; justify-content:center; }

/* ── Noise overlay ── */
.noise {
  position:absolute; inset:0; pointer-events:none; opacity:.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 180px;
}

/* ── Loading spinner ── */
.spinner {
  width:20px; height:20px;
  border:2px solid rgba(232,160,32,.2);
  border-top-color:var(--amber);
  border-radius:50%;
  animation:spin .7s linear infinite;
  flex-shrink:0;
}

/* ── Tab bar ── */
.tab-bar { display:flex; gap:4px; background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:4px; }
.tab {
  flex:1; cursor:pointer; border:none; background:transparent; color:var(--text-2);
  font-family:var(--ff-body); font-weight:600; font-size:13px; padding:9px 16px;
  border-radius:9px; transition:all .2s; display:flex; align-items:center; justify-content:center; gap:6px;
}
.tab.active { background:var(--elevated); color:var(--text); box-shadow: 0 1px 8px rgba(0,0,0,.4); }
.tab:hover:not(.active) { color:var(--text); background:rgba(255,255,255,.04); }

/* ── Tooltip ── */
.tip-box {
  background: var(--elevated);
  border: 1px solid var(--amber);
  border-left: 3px solid var(--amber);
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 13px;
  color: var(--text-2);
  line-height: 1.65;
}

/* ── Scanline effect on hero ── */
.scanline-container { position:relative; overflow:hidden; }
.scanline-container::after {
  content:'';
  position:absolute;
  left:0; right:0; height:2px;
  background:linear-gradient(90deg,transparent,rgba(232,160,32,.15),transparent);
  animation:scanline 4s linear infinite;
  pointer-events:none;
}

/* ── Feedback card accent lines ── */
.feedback-strength { border-left:3px solid var(--green); }
.feedback-improve  { border-left:3px solid var(--rose); }
.feedback-rewrite  { border-left:3px solid var(--teal); }
`;

// ─── DATA LAYER ─────────────────────────────────────────────────────────────

const MODES = {
  speaking: {
    key: "speaking",
    label: "Public Speaking",
    icon: "🎙",
    color: "#e8a020",
    colorVar: "var(--amber)",
    desc: "Craft compelling speeches, pitches, and presentations under real-world pressure",
    gradient: "linear-gradient(135deg,#e8a020,#b87a10)",
  },
  debate: {
    key: "debate",
    label: "Debate & Argumentation",
    icon: "⚔",
    color: "#e84060",
    colorVar: "var(--rose)",
    desc: "Construct iron-clad arguments, dismantle counterpoints, and win audiences",
    gradient: "linear-gradient(135deg,#e84060,#a02040)",
  },
  writing: {
    key: "writing",
    label: "Writing & Grammar",
    icon: "✍",
    color: "#20c8b0",
    colorVar: "var(--teal)",
    desc: "Write with precision, clarity, and professional authority in any context",
    gradient: "linear-gradient(135deg,#20c8b0,#109880)",
  },
};

const CHALLENGES = {
  speaking: [
    {
      id: "s1", title: "The 60-Second Executive Intro",
      difficulty: "Starter", xp: 80,
      prompt: "You're entering a room with three C-suite executives who have exactly 60 seconds before their next meeting. Introduce yourself in a way that makes them want to continue the conversation. Write your exact words — focus on clarity, magnetism, and leaving an impression.",
      tip: "The golden rule: lead with impact, not biography. Start with what you've done, not who you are.",
      criteria: ["Clarity & structure", "Confidence of voice", "Hook within first 2 sentences", "Memorable closing"],
    },
    {
      id: "s2", title: "Crisis Spokesperson Statement",
      difficulty: "Intermediate", xp: 110,
      prompt: "Your company's platform went down for 8 hours, affecting 500,000 users during a critical business day. As spokesperson, write the public statement you'll deliver live on camera. It must be transparent, reassuring, and drive action — in under 120 words.",
      tip: "Structure: Acknowledge → Own it → Explain (briefly) → What you're doing → What users should do. Never use passive voice ('mistakes were made').",
      criteria: ["Accountability language", "No deflection", "Action steps included", "Empathetic tone", "Conciseness"],
    },
    {
      id: "s3", title: "Investor Elevator Pitch",
      difficulty: "Advanced", xp: 130,
      prompt: "You're in an elevator with a partner at a top-tier VC firm. You have 45 seconds. Pitch your EdTech startup — a platform that uses AI to personalize learning for underserved students in rural areas. Write the exact words you'd say. Make them want to hand you a card.",
      tip: "Problem → Solution → Traction/Vision → Ask. Use a number or stat. End with a question that forces engagement.",
      criteria: ["Problem clarity", "Solution differentiation", "Vision scale", "Compelling hook", "Clean CTA"],
    },
    {
      id: "s4", title: "Town Hall Motivational Close",
      difficulty: "Advanced", xp: 120,
      prompt: "Your team just endured a brutal Q3 — missed targets, two layoffs, and low morale. You're closing the company town hall. Write a 90-second closing that honestly acknowledges the pain, but leaves everyone walking out energized and aligned for Q4.",
      tip: "Don't fake positivity. Acknowledge the real pain first — that's what earns trust. Then pivot with conviction.",
      criteria: ["Emotional authenticity", "Honesty without despair", "Forward momentum", "Rallying call"],
    },
  ],
  debate: [
    {
      id: "d1", title: "AI Jobs Debate — Affirmative",
      difficulty: "Intermediate", xp: 110,
      prompt: "Motion: 'Artificial Intelligence will create more jobs than it destroys over the next decade.' You are ARGUING IN FAVOR. Write 3 structured arguments — each with a claim, evidence or reasoning, and one pre-emptive rebuttal of the most obvious counterargument.",
      tip: "Historical analogy is your strongest weapon: the industrial revolution destroyed jobs and created 10x more. Make them prove this time is different.",
      criteria: ["Logical structure (claim-evidence-rebuttal)", "Specificity of evidence", "Pre-emptive rebuttals", "Rhetorical impact"],
    },
    {
      id: "d2", title: "Social Media & Democracy — Negative",
      difficulty: "Intermediate", xp: 110,
      prompt: "Motion: 'Social media platforms should be regulated like public utilities.' You are ARGUING AGAINST. Write a compelling opening statement (2-3 paragraphs) that frames why this motion is fundamentally flawed, citing concrete risks of over-regulation.",
      tip: "Go after the premise, not just the conclusion. What does 'utility regulation' actually mean — and is that really what anyone wants?",
      criteria: ["Attacks the premise", "Concrete risks cited", "Clear framing", "Strong opener hook"],
    },
    {
      id: "d3", title: "The Four-Day Workweek",
      difficulty: "Starter", xp: 90,
      prompt: "Your manager claims a 4-day workweek will 'destroy productivity and client trust.' Construct a rebuttal: defend the 4-day workweek using research, logic, and a pilot program proposal. Make it impossible to dismiss.",
      tip: "Concede their strongest point first — it instantly disarms their defensiveness. Then dismantle with data.",
      criteria: ["Concedes well", "Counter-evidence quality", "Proposal specificity", "Professional persuasion"],
    },
    {
      id: "d4", title: "Cross-Examination Simulation",
      difficulty: "Advanced", xp: 140,
      prompt: "You're in a cross-examination. Your opponent just argued: 'Remote work has caused a measurable decline in company culture, collaboration, and mentorship of junior employees — and the data from hybrid companies proves it.' Write your cross-examination — 4-5 sharp questions designed to expose the weaknesses in their argument without attacking them personally.",
      tip: "Great cross-examination questions are closed (yes/no or specific), force admissions, and build a narrative. Never ask a question you don't know the answer to.",
      criteria: ["Question sharpness", "Logical trap-setting", "Professionalism", "Progressive narrative build"],
    },
  ],
  writing: [
    {
      id: "w1", title: "Rescue the Email",
      difficulty: "Starter", xp: 75,
      prompt: `Rewrite the following email professionally, fixing all grammar, tone, and structural issues while preserving the core request:\n\n"hey so i wanted to ask if maybe we could like push the deadline a bit? its kinda hard rn bc i have a lot going on and the project is taking way longer than expected lol. lmk what u think, thanks"`,
      tip: "Professional email = specific ask + context + proposed solution + gracious close. Never start with 'hey'.",
      criteria: ["Grammar & punctuation", "Professional tone", "Clear ask", "Structure (greeting-context-ask-close)", "Preserves intent"],
    },
    {
      id: "w2", title: "Executive Summary Compression",
      difficulty: "Intermediate", xp: 95,
      prompt: `Compress the following into a 2-sentence executive summary that a CEO can act on in under 10 seconds:\n\n"Our Q3 user engagement metrics showed a 23% decrease in daily active users, primarily attributed to the new onboarding flow introduced in August, which increased drop-off by 41% at step 3 of the onboarding sequence. However, revenue per retained user increased by 12% over the same period, suggesting that users who complete onboarding are significantly more valuable, but the funnel itself is failing to convert enough of them."`,
      tip: "An executive summary answers: What happened → Why it matters → What the business should do. Two sentences, zero jargon.",
      criteria: ["Compression accuracy", "Decision-ready insight", "No information loss", "Zero jargon", "Action implied"],
    },
    {
      id: "w3", title: "Persuasive Essay Opening",
      difficulty: "Intermediate", xp: 100,
      prompt: "Write a compelling opening paragraph (4-5 sentences) for an essay arguing that universities should make public speaking a mandatory course for all students. Your opening must hook immediately, establish the stakes, and preview your argument — without stating it blandly.",
      tip: "Don't open with 'In today's world...' Start with a scene, a shocking stat, or a provocative question. Your hook IS your argument, just dressed differently.",
      criteria: ["Hook quality", "Stakes established", "Thesis previewed without being bland", "Voice distinctiveness", "Reader compelled forward"],
    },
    {
      id: "w4", title: "The Difficult Feedback Email",
      difficulty: "Advanced", xp: 125,
      prompt: "Write an email to a junior colleague — someone you manage — who submitted a report that was significantly below standard: disorganized, full of errors, and clearly rushed. The email must give specific, honest feedback without crushing their confidence, outline exactly what needs to change, and preserve the working relationship. Max 200 words.",
      tip: "The SBI framework: Situation → Behavior → Impact. Be specific about behavior ('the intro lacks a thesis'), not character ('this is sloppy'). End with forward momentum.",
      criteria: ["SBI or equivalent structure", "Specific actionable feedback", "Non-crushing tone", "Relationship preserved", "Word count discipline"],
    },
  ],
};

const LEVELS = [
  { min: 0,    title: "Novice",        icon: "🌱" },
  { min: 150,  title: "Communicator",  icon: "💬" },
  { min: 350,  title: "Orator",        icon: "🎙" },
  { min: 600,  title: "Rhetorician",   icon: "⚔" },
  { min: 950,  title: "Maestro",       icon: "🏛" },
  { min: 1400, title: "Legend",        icon: "👑" },
];

function getLevelData(xp) {
  let idx = 0;
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].min) { idx = i; break; }
  }
  const current = LEVELS[idx];
  const next = LEVELS[idx + 1];
  const pct = next
    ? Math.min(100, Math.round(((xp - current.min) / (next.min - current.min)) * 100))
    : 100;
  return { ...current, idx, next, pct };
}

// ─── API LAYER ───────────────────────────────────────────────────────────────

async function getAIFeedback(challenge, answer) {
  const systemPrompt = `You are Dr. Reyes — a world-class communication coach with 20 years of experience training executives, lawyers, and TED speakers. You give honest, specific, energizing feedback.

Evaluate the student's response to a communication challenge. Return ONLY valid JSON, no markdown, no preamble:

{
  "score": <integer 1-10>,
  "grade": "<A+ | A | B+ | B | C+ | C | D | F>",
  "verdict": "<One punchy, honest sentence. Be real — not brutal, not fluffy. Think: what a respected mentor would say in 15 words.>",
  "scoreBreakdown": {
    ${challenge.criteria.map(c => `"${c}": <1-10>`).join(",\n    ")}
  },
  "strengths": ["<specific strength with example from their text>", "<another specific strength>"],
  "improvements": ["<specific, actionable improvement referencing their actual text>", "<another actionable improvement>"],
  "rewriteExample": "<Rewrite one weak sentence from their response to show the improvement. Quote their original first, then show yours.>",
  "proTip": "<One advanced technique from professional communication that could elevate their next attempt.>"
}`;

  const userMsg = `Challenge: "${challenge.title}" (${challenge.difficulty} level)
Prompt given to student: "${challenge.prompt}"
Student's response: "${answer}"
Evaluation criteria: ${challenge.criteria.join(", ")}`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userMsg }],
    }),
  });

  const data = await res.json();
  const raw = (data.content || []).map(b => b.text || "").join("");
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function ScoreRing({ score, size = 80, color = "#e8a020" }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const pct = (score / 10) * circ;
  const grade = score >= 9 ? "A+" : score >= 8 ? "A" : score >= 7 ? "B+" : score >= 6 ? "B" : score >= 5 ? "C+" : score >= 4 ? "C" : "D";
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth={6} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={6}
        strokeDasharray={`${pct} ${circ}`} strokeLinecap="round"
        style={{ transition: "stroke-dasharray 1.2s cubic-bezier(.22,1,.36,1)" }} />
      <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central"
        fill={color} fontFamily="'Playfair Display',serif" fontSize={size * .22} fontWeight={700}
        style={{ transform: `rotate(90deg)`, transformOrigin: "center" }}>
        {score}/10
      </text>
    </svg>
  );
}

function StatBar({ label, value, color }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 12, color: "var(--text-2)" }}>{label}</span>
        <span style={{ fontSize: 12, fontWeight: 600, color }}>{value}/10</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${value * 10}%`, background: color, "--w": `${value * 10}%` }} />
      </div>
    </div>
  );
}

function XPBar({ xp }) {
  const lv = getLevelData(xp);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 220 }}>
      <div style={{ fontSize: 20 }}>{lv.icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "var(--amber)", textTransform: "uppercase", letterSpacing: 1 }}>
            Lv.{lv.idx} {lv.title}
          </span>
          <span style={{ fontSize: 11, color: "var(--text-3)" }}>
            {lv.next ? `${lv.next.min - xp} to ${lv.next.title}` : "MAX"}
          </span>
        </div>
        <div className="progress-track" style={{ height: 5 }}>
          <div className="progress-fill" style={{ width: `${lv.pct}%`, background: "linear-gradient(90deg,var(--amber),var(--teal))" }} />
        </div>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, color: "var(--amber)", fontFamily: "var(--ff-mono)" }}>{xp}</div>
    </div>
  );
}

function DifficultyBadge({ level }) {
  const map = { Starter: ["#20c8b0","#0a3028"], Intermediate: ["#e8a020","#2a1a00"], Advanced: ["#e84060","#2a0010"] };
  const [fg, bg] = map[level] || map.Starter;
  return (
    <span className="badge" style={{ color: fg, background: bg, border: `1px solid ${fg}33` }}>{level}</span>
  );
}

function Header({ xp, completedCount, totalCount, onReset }) {
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 200,
      background: "rgba(7,7,9,.85)",
      backdropFilter: "blur(20px) saturate(180%)",
      borderBottom: "1px solid var(--border)",
      padding: "0 24px",
      height: 64,
      display: "flex", alignItems: "center", gap: 20,
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 9,
          background: "linear-gradient(135deg,var(--amber),var(--amber-d))",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 17, fontWeight: 900, color: "#0a0802",
          fontFamily: "var(--ff-head)",
          boxShadow: "0 2px 12px rgba(232,160,32,.35)",
        }}>C</div>
        <div>
          <div style={{ fontFamily: "var(--ff-head)", fontSize: 17, fontWeight: 700, lineHeight: 1, letterSpacing: "-.3px" }}>
            Comm<span style={{ color: "var(--amber)" }}>Speak</span>
          </div>
          <div style={{ fontSize: 9, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: 2.5, lineHeight: 1 }}>Arena</div>
        </div>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Progress counter */}
      <div style={{ fontSize: 12, color: "var(--text-3)", fontFamily: "var(--ff-mono)", flexShrink: 0 }}>
        <span style={{ color: "var(--amber)", fontWeight: 600 }}>{completedCount}</span>
        <span>/{totalCount} done</span>
      </div>

      {/* XP bar */}
      <XPBar xp={xp} />

      {/* Reset */}
      <button className="btn btn-icon" onClick={onReset} title="Reset progress" style={{ flexShrink: 0 }}>↺</button>
    </header>
  );
}

function FeedbackPanel({ result, modeColor, xpEarned, challengeCriteria }) {
  const scoreColor = result.score >= 8 ? "#40d090" : result.score >= 6 ? "#e8a020" : "#e84060";
  return (
    <div className="card fade-up" style={{ border: `1px solid ${scoreColor}55`, marginTop: 24 }}>
      <div className="noise" />
      {/* Header row */}
      <div style={{
        padding: "22px 24px",
        borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", gap: 20,
        flexWrap: "wrap",
      }}>
        <ScoreRing score={result.score} size={72} color={scoreColor} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: 2 }}>Dr. Reyes · AI Coach</span>
            <span className="badge" style={{ color: scoreColor, background: `${scoreColor}18`, border: `1px solid ${scoreColor}44` }}>
              Grade: {result.grade}
            </span>
            {xpEarned > 0 && (
              <span className="badge pop" style={{ color: "var(--amber)", background: "rgba(232,160,32,.12)", border: "1px solid rgba(232,160,32,.3)" }}>
                +{xpEarned} XP
              </span>
            )}
          </div>
          <div style={{ fontFamily: "var(--ff-head)", fontSize: 17, fontStyle: "italic", lineHeight: 1.45, color: "var(--text)" }}>
            "{result.verdict}"
          </div>
        </div>
      </div>

      {/* Score breakdown */}
      {result.scoreBreakdown && Object.keys(result.scoreBreakdown).length > 0 && (
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: 11, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: 2, fontWeight: 700, marginBottom: 14 }}>Score Breakdown</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: "8px 24px" }}>
            {Object.entries(result.scoreBreakdown).map(([k, v]) => (
              <StatBar key={k} label={k} value={v} color={modeColor} />
            ))}
          </div>
        </div>
      )}

      {/* Strengths & Improvements */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ background: "rgba(64,208,144,.06)", border: "1px solid rgba(64,208,144,.2)", borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 11, color: "#40d090", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
            <span>✓</span> What Worked
          </div>
          {(result.strengths || []).map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 13, color: "var(--text-2)", lineHeight: 1.55 }}>
              <span style={{ color: "#40d090", flexShrink: 0, marginTop: 1 }}>▸</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ background: "rgba(232,64,96,.06)", border: "1px solid rgba(232,64,96,.2)", borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 11, color: "var(--rose)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
            <span>↑</span> Elevate This
          </div>
          {(result.improvements || []).map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 13, color: "var(--text-2)", lineHeight: 1.55 }}>
              <span style={{ color: "var(--rose)", flexShrink: 0, marginTop: 1 }}>▸</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Rewrite example */}
      {result.rewriteExample && (
        <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: 11, color: "var(--teal)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
            <span>✦</span> Coach Rewrite
          </div>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 13, color: "var(--text-2)", lineHeight: 1.75, background: "rgba(32,200,176,.05)", border: "1px solid rgba(32,200,176,.15)", borderRadius: 10, padding: "12px 16px", fontStyle: "italic" }}>
            {result.rewriteExample}
          </div>
        </div>
      )}

      {/* Pro tip */}
      {result.proTip && (
        <div style={{ padding: "16px 24px" }}>
          <div style={{ fontSize: 11, color: "var(--amber)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
            <span>💡</span> Pro Technique
          </div>
          <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.65 }}>{result.proTip}</div>
        </div>
      )}
    </div>
  );
}

// ─── CHALLENGE VIEW ──────────────────────────────────────────────────────────

function ChallengeView({ challenge, mode, onBack, onComplete, isCompleted }) {
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [xpEarned, setXpEarned] = useState(0);
  const [showTip, setShowTip] = useState(false);
  const [error, setError] = useState(null);
  const textRef = useRef(null);

  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;
  const charCount = answer.length;

  async function handleSubmit() {
    if (!answer.trim() || loading) return;
    setLoading(true); setError(null); setResult(null);
    try {
      const res = await getAIFeedback(challenge, answer);
      const earned = isCompleted ? 0 : Math.round((res.score / 10) * challenge.xp);
      setXpEarned(earned);
      setResult(res);
      if (!isCompleted) onComplete(challenge.id, earned);
    } catch (e) {
      setError("The AI coach couldn't connect. Check your API key or network and try again.");
    }
    setLoading(false);
  }

  return (
    <div className="fade-up" style={{ maxWidth: 780, margin: "0 auto", padding: "36px 20px 60px" }}>

      {/* Back */}
      <button className="btn btn-ghost" onClick={onBack} style={{ marginBottom: 28 }}>
        ← Back to Challenges
      </button>

      {/* Mode tag + title */}
      <div style={{ marginBottom: 6 }}>
        <span style={{ fontSize: 11, color: mode.color, textTransform: "uppercase", letterSpacing: 3, fontWeight: 700 }}>
          {mode.icon} {mode.label}
        </span>
      </div>
      <h1 style={{ fontFamily: "var(--ff-head)", fontSize: 30, fontWeight: 700, letterSpacing: "-.5px", lineHeight: 1.2, marginBottom: 12 }}>
        {challenge.title}
      </h1>

      {/* Meta row */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
        <DifficultyBadge level={challenge.difficulty} />
        <span className="badge" style={{ color: mode.color, background: `${mode.color}18`, border: `1px solid ${mode.color}33` }}>
          Up to {challenge.xp} XP
        </span>
        {isCompleted && (
          <span className="badge" style={{ color: "var(--green)", background: "rgba(64,208,144,.12)", border: "1px solid rgba(64,208,144,.25)" }}>
            ✓ Completed
          </span>
        )}
      </div>

      {/* Prompt card */}
      <div className="card scanline-container" style={{ padding: "24px", marginBottom: 20, borderLeft: `3px solid ${mode.color}` }}>
        <div className="noise" />
        <div style={{ fontSize: 11, color: mode.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Your Challenge</div>
        <div style={{ fontSize: 15, lineHeight: 1.85, color: "var(--text)", whiteSpace: "pre-line", fontFamily: mode.key === "writing" ? "var(--ff-mono)" : "var(--ff-body)", fontSize: 14 }}>
          {challenge.prompt}
        </div>
      </div>

      {/* Criteria */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        <span style={{ fontSize: 11, color: "var(--text-3)", alignSelf: "center" }}>Scored on:</span>
        {challenge.criteria.map(c => (
          <span key={c} className="badge" style={{ color: "var(--text-2)", background: "var(--elevated)", border: "1px solid var(--border)" }}>{c}</span>
        ))}
      </div>

      {/* Coach tip */}
      <button
        className="btn"
        onClick={() => setShowTip(!showTip)}
        style={{ background: showTip ? "rgba(232,160,32,.08)" : "transparent", border: "1px solid " + (showTip ? "rgba(232,160,32,.35)" : "var(--border)"), color: "var(--amber)", padding: "8px 16px", fontSize: 12, marginBottom: 12, width: "100%" }}>
        💡 {showTip ? "Hide" : "Show"} Coach Tip
      </button>
      {showTip && (
        <div className="tip-box slide-in" style={{ marginBottom: 20 }}>
          <strong style={{ color: "var(--amber)" }}>Coach tip: </strong>{challenge.tip}
        </div>
      )}

      {/* Textarea */}
      <div style={{ position: "relative" }}>
        <textarea
          ref={textRef}
          className="textarea"
          rows={9}
          placeholder="Write your response here. Take your time — quality over speed..."
          value={answer}
          onChange={e => setAnswer(e.target.value)}
        />
        <div style={{ position: "absolute", bottom: 12, right: 14, display: "flex", gap: 12, fontSize: 11, color: "var(--text-3)", fontFamily: "var(--ff-mono)" }}>
          <span>{wordCount} words</span>
          <span>{charCount} chars</span>
        </div>
      </div>

      {/* Submit */}
      <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
        <button className="btn btn-primary" onClick={handleSubmit}
          disabled={!answer.trim() || loading}
          style={{ flex: 1, height: 52, fontSize: 15 }}>
          {loading ? <><div className="spinner" /><span>Analyzing your response…</span></> : "Submit for AI Feedback →"}
        </button>
        <button className="btn btn-ghost" onClick={() => { setAnswer(""); setResult(null); setError(null); }} style={{ height: 52 }}>
          Clear
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="fade-up" style={{ marginTop: 16, padding: "14px 18px", background: "rgba(232,64,96,.08)", border: "1px solid rgba(232,64,96,.3)", borderRadius: 10, fontSize: 13, color: "var(--rose)" }}>
          ⚠ {error}
        </div>
      )}

      {/* Feedback */}
      {result && <FeedbackPanel result={result} modeColor={mode.color} xpEarned={xpEarned} challengeCriteria={challenge.criteria} />}
    </div>
  );
}

// ─── MODE VIEW ───────────────────────────────────────────────────────────────

function ModeView({ mode, onBack, onChallengeSelect, completed }) {
  const challenges = CHALLENGES[mode.key];
  const doneCount = challenges.filter(c => completed.has(c.id)).length;

  return (
    <div className="fade-up" style={{ maxWidth: 780, margin: "0 auto", padding: "36px 20px 60px" }}>
      <button className="btn btn-ghost" onClick={onBack} style={{ marginBottom: 28 }}>← Back to Home</button>

      {/* Mode header */}
      <div style={{
        background: `${mode.color}0f`,
        border: `1px solid ${mode.color}33`,
        borderRadius: 16, padding: "28px 28px", marginBottom: 32,
        display: "flex", alignItems: "center", gap: 24,
      }}>
        <div style={{ fontSize: 52, lineHeight: 1 }}>{mode.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "var(--ff-head)", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>{mode.label}</div>
          <div style={{ fontSize: 14, color: "var(--text-2)", marginBottom: 14 }}>{mode.desc}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="progress-track" style={{ flex: 1, height: 5 }}>
              <div className="progress-fill" style={{ width: `${(doneCount / challenges.length) * 100}%`, background: mode.gradient }} />
            </div>
            <span style={{ fontSize: 12, color: mode.color, fontWeight: 700, fontFamily: "var(--ff-mono)" }}>
              {doneCount}/{challenges.length} complete
            </span>
          </div>
        </div>
      </div>

      {/* Challenge list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {challenges.map((ch, i) => {
          const done = completed.has(ch.id);
          return (
            <div
              key={ch.id}
              className="card"
              onClick={() => onChallengeSelect(ch)}
              style={{
                padding: "20px 22px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 18,
                borderColor: done ? `${mode.color}55` : "var(--border)",
                transition: "all .25s cubic-bezier(.22,1,.36,1)",
                animationDelay: `${i * 0.07}s`,
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = mode.color; e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.background = "var(--elevated)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = done ? `${mode.color}55` : "var(--border)"; e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.background = "var(--surface)"; }}
            >
              {/* Status icon */}
              <div style={{
                width: 42, height: 42, borderRadius: "50%", flexShrink: 0,
                background: done ? `${mode.color}20` : "var(--elevated)",
                border: `2px solid ${done ? mode.color : "var(--border2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, color: done ? mode.color : "var(--text-3)",
                transition: "all .2s",
              }}>
                {done ? "✓" : i + 1}
              </div>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5, flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{ch.title}</span>
                  <DifficultyBadge level={ch.difficulty} />
                </div>
                <div style={{ fontSize: 13, color: "var(--text-3)", lineHeight: 1.5, overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                  {ch.prompt.substring(0, 100)}…
                </div>
              </div>

              {/* XP */}
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: mode.color, fontFamily: "var(--ff-mono)" }}>+{ch.xp}</div>
                <div style={{ fontSize: 10, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: 1 }}>XP</div>
              </div>

              {/* Arrow */}
              <div style={{ color: "var(--text-3)", fontSize: 18, flexShrink: 0 }}>→</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────

function Dashboard({ xp, completed, onModeSelect }) {
  const allChallenges = Object.values(CHALLENGES).flat();
  const totalXPPossible = allChallenges.reduce((a, c) => a + c.xp, 0);
  const lv = getLevelData(xp);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 20px 80px" }}>

      {/* Hero */}
      <div className="fade-up" style={{ textAlign: "center", marginBottom: 60 }}>
        <div style={{ fontSize: 13, color: "var(--amber)", textTransform: "uppercase", letterSpacing: 4, fontWeight: 700, marginBottom: 18 }}>
          Communication Training Platform
        </div>
        <h1 style={{
          fontFamily: "var(--ff-head)",
          fontSize: "clamp(36px, 6vw, 64px)",
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: "-1.5px",
          marginBottom: 20,
        }}>
          Master the Art of<br />
          <em style={{ color: "var(--amber)" }}>Powerful Communication</em>
        </h1>
        <p style={{ fontSize: 17, color: "var(--text-2)", maxWidth: 520, margin: "0 auto 32px", lineHeight: 1.7 }}>
          AI-powered challenges in public speaking, debate, and writing — with expert feedback from Dr. Reyes, your personal communication coach.
        </p>

        {/* Quick stats strip */}
        <div style={{ display: "inline-flex", gap: 0, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
          {[
            { label: "Challenges", value: allChallenges.length },
            { label: "XP Available", value: totalXPPossible },
            { label: "Your Level", value: lv.title },
            { label: "Completed", value: `${completed.size}/${allChallenges.length}` },
          ].map((s, i) => (
            <div key={s.label} style={{
              padding: "14px 24px",
              borderRight: i < 3 ? "1px solid var(--border)" : "none",
              textAlign: "center",
            }}>
              <div style={{ fontFamily: "var(--ff-mono)", fontSize: 22, fontWeight: 600, color: "var(--amber)", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: 1.5, marginTop: 5 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mode cards */}
      <div className="fade-up delay-2">
        <h2 style={{ fontFamily: "var(--ff-head)", fontSize: 22, fontWeight: 700, marginBottom: 6, letterSpacing: "-.3px" }}>Choose Your Training Ground</h2>
        <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 24 }}>Each area targets a distinct communication skill. Complete all to become a true communicator.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
          {Object.values(MODES).map((mode, i) => {
            const chs = CHALLENGES[mode.key];
            const doneCount = chs.filter(c => completed.has(c.id)).length;
            const totalXP = chs.reduce((a, c) => a + c.xp, 0);
            return (
              <div
                key={mode.key}
                className="card"
                onClick={() => onModeSelect(mode.key)}
                style={{
                  padding: 28, cursor: "pointer",
                  transition: "all .3s cubic-bezier(.22,1,.36,1)",
                  animationDelay: `${i * 0.1}s`,
                  position: "relative", overflow: "hidden",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = mode.color; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 40px ${mode.color}18`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div className="noise" />
                {/* Accent dot */}
                <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: `${mode.color}0a` }} />

                <div style={{ fontSize: 40, marginBottom: 16, lineHeight: 1 }}>{mode.icon}</div>
                <div style={{ fontFamily: "var(--ff-head)", fontSize: 20, fontWeight: 700, marginBottom: 8, lineHeight: 1.2 }}>{mode.label}</div>
                <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, marginBottom: 20 }}>{mode.desc}</div>

                {/* Progress */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 12, color: "var(--text-3)" }}>{doneCount} of {chs.length} done</span>
                    <span style={{ fontSize: 12, color: mode.color, fontWeight: 700 }}>+{totalXP} XP total</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${(doneCount / chs.length) * 100}%`, background: mode.gradient }} />
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    {["Starter","Intermediate","Advanced"].map(d => {
                      const has = chs.find(c => c.difficulty === d);
                      return has ? <DifficultyBadge key={d} level={d} /> : null;
                    })}
                  </div>
                  <span style={{ color: mode.color, fontSize: 20 }}>→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Level roadmap */}
      <div className="fade-up delay-4" style={{ marginTop: 52 }}>
        <h2 style={{ fontFamily: "var(--ff-head)", fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Level Progression</h2>
        <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 24 }}>Your score quality determines XP earned per challenge.</p>
        <div style={{ display: "flex", gap: 0, overflow: "hidden", borderRadius: 14, border: "1px solid var(--border)" }}>
          {LEVELS.map((l, i) => {
            const active = lv.idx === i;
            const past = lv.idx > i;
            return (
              <div key={l.title} style={{
                flex: 1, padding: "16px 12px", textAlign: "center",
                background: active ? "rgba(232,160,32,.08)" : past ? "rgba(32,200,176,.04)" : "var(--surface)",
                borderRight: i < LEVELS.length - 1 ? "1px solid var(--border)" : "none",
                position: "relative",
              }}>
                <div style={{ fontSize: 22, marginBottom: 5 }}>{l.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: active ? "var(--amber)" : past ? "var(--teal)" : "var(--text-3)", marginBottom: 3 }}>{l.title}</div>
                <div style={{ fontSize: 10, color: "var(--text-3)", fontFamily: "var(--ff-mono)" }}>{l.min} XP</div>
                {active && <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: "var(--amber)" }} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────

export default function App() {
  const [xp, setXp] = useState(0);
  const [completed, setCompleted] = useState(new Set());
  const [screen, setScreen] = useState("dashboard");
  const [activeMode, setActiveMode] = useState(null);
  const [activeChallenge, setActiveChallenge] = useState(null);

  const allCount = Object.values(CHALLENGES).flat().length;

  function handleModeSelect(modeKey) {
    setActiveMode(MODES[modeKey]);
    setActiveChallenge(null);
    setScreen("mode");
  }

  function handleChallengeSelect(ch) {
    setActiveChallenge(ch);
    setScreen("challenge");
  }

  function handleComplete(id, earned) {
    setCompleted(prev => new Set([...prev, id]));
    setXp(prev => prev + earned);
  }

  function handleReset() {
    if (confirm("Reset all progress and XP?")) {
      setXp(0);
      setCompleted(new Set());
      setScreen("dashboard");
    }
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />
      <Header xp={xp} completedCount={completed.size} totalCount={allCount} onReset={handleReset} />
      <main>
        {screen === "dashboard" && (
          <Dashboard xp={xp} completed={completed} onModeSelect={handleModeSelect} />
        )}
        {screen === "mode" && activeMode && (
          <ModeView
            mode={activeMode}
            onBack={() => setScreen("dashboard")}
            onChallengeSelect={handleChallengeSelect}
            completed={completed}
          />
        )}
        {screen === "challenge" && activeChallenge && activeMode && (
          <ChallengeView
            challenge={activeChallenge}
            mode={activeMode}
            onBack={() => setScreen("mode")}
            onComplete={handleComplete}
            isCompleted={completed.has(activeChallenge.id)}
          />
        )}
      </main>
    </>
  );
}
