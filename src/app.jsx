import { useState, useCallback } from "react";

const TOPICS = [
  {
    id: 1,
    tag: "MUST HAVE",
    tagColor: "#dc2626",
    title: "Co-payment Clause",
    icon: "✂️",
    summary: "When the insurer forces you to share a % of every claim. Always avoid.",
    concept: "Co-payment means you pay a fixed percentage (10%, 20%, even 30%) of every hospital bill out of your own pocket — even if you have a large cover. This isn't a one-time deductible; it applies to every single claim forever. Some insurers pitch it as a way to lower your premium, but the long-term cost almost always outweighs the savings.",
    keyNumbers: ["10–30% of bill paid by you", "Common in senior citizen plans", "Avoid unless no other option"],
    traps: [
      "A cheap premium with 20% co-pay isn't cheaper if you make big claims",
      "Co-pay can be voluntary (you opt in) or mandatory (senior plans) — know which",
      "Even a 10% co-pay on a ₹5 lakh claim = ₹50,000 out of pocket"
    ],
    advisorTip: "The right answer is almost always: avoid co-pay. If someone says 'the premium is lower' with co-pay, calculate the break-even claim amount to show the real cost."
  },
  {
    id: 2,
    tag: "MUST HAVE",
    tagColor: "#dc2626",
    title: "Room Rent Restrictions",
    icon: "🛏️",
    summary: "A daily room rent cap that triggers proportional cuts across the entire bill.",
    concept: "If your policy has a room rent limit (say ₹3,000/day) and you stay in a ₹5,000/day room, the insurer doesn't just charge you ₹2,000/day extra. They apply the ratio (3,000/5,000 = 60%) to EVERY item on your bill — doctor fees, medicines, procedure costs. This can slash reimbursement massively.",
    keyNumbers: ["Room limit breach = proportional cuts on entire bill", "Single private room preferred", "Some plans: 1% of sum insured per day"],
    traps: [
      "It's not just about room rent — the ratio applies to all charges",
      "Intensive care / ICU rooms may have separate, stricter limits",
      "A ₹10 lakh cover with room limits can behave like a ₹3–4 lakh cover in practice"
    ],
    advisorTip: "Ask: 'Is there a room rent limit?' If yes, show the math of proportional deduction. The customer often underestimates the impact."
  },
  {
    id: 3,
    tag: "MUST HAVE",
    tagColor: "#dc2626",
    title: "Disease-Wise Sub-limits",
    icon: "📋",
    summary: "Caps on specific diseases within your overall cover — a hidden restriction.",
    concept: "An insurer may offer ₹10 lakh cover, but include sub-limits like: cataract surgery ≤ ₹25,000, hernia ≤ ₹50,000, knee replacement ≤ ₹1 lakh. So your 'full cover' is actually capped disease-by-disease. These sub-limits are buried in the policy document and rarely highlighted at sale time.",
    keyNumbers: ["Sub-limits can reduce effective cover by 80–90%", "Check specific diseases you're at risk for", "Avoid plans with sub-limits on common procedures"],
    traps: [
      "A high headline sum insured with sub-limits is often worse than a lower cover without them",
      "Sub-limits are listed in the policy schedule — customers rarely read it",
      "Common sub-limited procedures: cataract, hernia, knee/hip replacement"
    ],
    advisorTip: "The 'big number' on the brochure is meaningless without checking sub-limits. Always read the policy schedule, not just the brochure."
  },
  {
    id: 4,
    tag: "MUST HAVE",
    tagColor: "#dc2626",
    title: "Pre & Post-Hospitalization",
    icon: "📅",
    summary: "Covers diagnostic costs before and medication/follow-up after hospital stays.",
    concept: "Illness doesn't start on admission day. Before hospitalization: scans, blood tests, specialist consultations. After discharge: medicines, physiotherapy, follow-up visits. Good policies cover 30–60 days pre-hospitalization and 90–180 days post-hospitalization. These costs can be substantial — sometimes 15–20% of the total treatment cost.",
    keyNumbers: ["Bare minimum: 30 days pre / 90 days post", "Ideal: 60 days pre / 180 days post", "Often overlooked when comparing plans"],
    traps: [
      "A plan without pre/post coverage looks cheaper but leaves you exposed on a large portion of total costs",
      "Post-hospitalization care for serious illness (cancer, cardiac) can run for months",
      "Check if there's a sub-limit on pre/post expenses within the overall cover"
    ],
    advisorTip: "Ask the customer to estimate the last time they were sick — how many days of tests before admission? That conversation makes the benefit tangible."
  },
  {
    id: 5,
    tag: "MUST HAVE",
    tagColor: "#dc2626",
    title: "PED Waiting Period",
    icon: "⏳",
    summary: "How long you must wait before pre-existing conditions are covered. Lower is better.",
    concept: "Pre-Existing Diseases (PED) — diabetes, hypertension, thyroid disorders — are excluded from coverage for a waiting period after policy purchase. This can be 2, 3, or 4 years. During this period, any claim linked to a PED is rejected. The shorter the waiting period, the better. Some policies now offer 1-year PED waiting periods.",
    keyNumbers: ["Standard: 2–4 years", "Best available: 1 year", "PED = any condition diagnosed before buying the policy"],
    traps: [
      "If you don't disclose a PED at purchase and claim later, it can be rejected AND the policy voided",
      "PED includes conditions you might not think of as 'disease' — hypertension, even spectacle power in some cases",
      "The waiting period clock resets if you switch insurers without portability"
    ],
    advisorTip: "For anyone over 35, always ask about PEDs first. A plan with a 4-year waiting period may cover nothing meaningful for years."
  },
  {
    id: 6,
    tag: "MUST HAVE",
    tagColor: "#dc2626",
    title: "Daycare Treatments",
    icon: "🏥",
    summary: "Procedures that take less than 24 hours but still need to be covered.",
    concept: "Modern medicine means many procedures (chemotherapy, dialysis, cataract surgery, appendectomy, angiography) are done in less than 24 hours. Older or cheaper policies require a minimum 24-hour hospitalization to pay out — so these are excluded. Good policies explicitly list 100–400+ daycare procedures as covered.",
    keyNumbers: ["Key daycare procedures: chemo, dialysis, cataract, radiotherapy, stone removal", "Best policies: 400+ daycare treatments covered", "24-hour rule is the outdated standard to avoid"],
    traps: [
      "A plan might say 'hospitalization covered' but mean only 24+ hour stays",
      "Dialysis is one of the most expensive ongoing daycare treatments — confirm it's covered",
      "OPD (outpatient — no admission at all) is different from daycare and needs separate coverage"
    ],
    advisorTip: "Ask specifically: 'Is chemotherapy and dialysis covered even if done within a day?' A plan that says yes but excludes daycare is contradicting itself — dig deeper."
  },
  {
    id: 7,
    tag: "MUST HAVE",
    tagColor: "#dc2626",
    title: "Restoration Benefit",
    icon: "🔄",
    summary: "Your cover gets topped up after it's exhausted — critical for families.",
    concept: "In a family floater plan, one big claim can exhaust the entire cover. If someone else falls sick the same year, there's nothing left. Restoration benefit means the insurer restores (refills) the sum insured — either once or multiple times per year — after it's used up. Some plans restore only for unrelated illnesses; others restore for any illness.",
    keyNumbers: ["Restoration: once/year minimum, unlimited preferred", "Unlimited restoration = most value for families", "Some restrict restoration to different ailments only"],
    traps: [
      "Check if restoration is for the same illness or different illness only",
      "Restoration doesn't usually apply to the same claim — you must exhaust cover, then make a new claim",
      "No restoration in individual plans matters less; critical in family floaters"
    ],
    advisorTip: "For a family of 4+, restoration is nearly non-negotiable. One hospitalization can easily exhaust a ₹5–10 lakh floater."
  },
  {
    id: 8,
    tag: "GOOD TO HAVE",
    tagColor: "#059669",
    title: "No Claim Bonus (NCB)",
    icon: "🎁",
    summary: "Extra cover added for each claim-free year — rewards healthy years.",
    concept: "If you don't make any claim in a policy year, some insurers reward you with a bonus increase in your sum insured — say 10–50% extra cover per year, up to a cap (often 100% of base cover). This effectively grows your cover over time without proportional premium increase. Some plans also offer NCB as a cash benefit or premium discount.",
    keyNumbers: ["Typical NCB: 10–50% per claim-free year", "Cap: usually 50–100% of base sum insured", "Making a claim often resets the NCB to zero"],
    traps: [
      "NCB is lost when you make a claim — don't avoid small claims thinking you're 'saving' NCB if the claim is large",
      "NCB portability: check if accumulated NCB transfers if you switch insurers",
      "Some plans reduce NCB gradually on claims rather than resetting to zero — better for the customer"
    ],
    advisorTip: "NCB is a good feature but shouldn't drive purchase decisions. Core coverage quality comes first; NCB is a bonus."
  },
  {
    id: 9,
    tag: "GOOD TO HAVE",
    tagColor: "#059669",
    title: "Free Annual Health Checkups",
    icon: "🩺",
    summary: "Annual preventive checkups covered by the insurer — prevents illness and catches it early.",
    concept: "Some policies cover annual preventive health checkups — blood tests, ECG, BMI, cholesterol screening — at no extra cost. This is valuable both as a financial benefit and as a preventive health nudge. The checkup package varies widely: basic plans cover 5–10 parameters; premium plans cover 30–50+ parameters.",
    keyNumbers: ["Basic: 5–10 health parameters", "Premium: 30–50+ parameters", "Often reimbursable or cashless at network labs"],
    traps: [
      "Checkups are often capped at a sub-limit (₹500–₹2,500) — confirm the actual value",
      "Some policies offer checkups only after 2–3 claim-free years, not from year 1",
      "The checkup benefit usually cannot be carried forward if not used"
    ],
    advisorTip: "Free checkups help catch conditions early, potentially preventing larger claims — genuinely valuable, not just a marketing add-on."
  },
  {
    id: 10,
    tag: "GOOD TO HAVE",
    tagColor: "#059669",
    title: "Consumables Coverage",
    icon: "🧤",
    summary: "Covers gloves, syringes, PPE kits etc — typically 5–10% of hospital bill.",
    concept: "Consumables are single-use medical items: gloves, syringes, IV cannulas, surgical tapes, PPE kits, cotton, band-aids. Most standard health insurance policies explicitly exclude consumables. But they add up to 5–10% of the total hospital bill. Some newer plans include consumables as an in-built feature or offer it as a low-cost add-on rider.",
    keyNumbers: ["Consumables = 5–10% of hospital bill", "Usually excluded by default", "Available as add-on or built-in in premium plans"],
    traps: [
      "During lengthy ICU stays, consumables cost can be 15–20% of the total bill",
      "Consumables exclusion is not highlighted in brochures — find it in the exclusion list",
      "Some insurers cover only a sub-set of consumables — read the definition"
    ],
    advisorTip: "On a ₹5 lakh hospital bill, consumables exclusion = ₹25,000–₹50,000 out of pocket. Worth paying a small add-on premium."
  },
  {
    id: 11,
    tag: "GOOD TO HAVE",
    tagColor: "#059669",
    title: "Domiciliary Coverage",
    icon: "🏠",
    summary: "Covers treatment at home when hospital admission isn't possible.",
    concept: "Domiciliary hospitalization covers medical treatment at home under two conditions: (1) no hospital beds available, or (2) the patient's condition prevents movement/transport. The insurer then covers doctor visits, nursing care, medical equipment rental, and medicines at home. This is increasingly common as healthcare pivots toward home-based care.",
    keyNumbers: ["Covers: doctor fees, nursing, equipment rental, medicines at home", "Must meet one of two conditions: no beds OR immobility", "Usually requires minimum 3 days of home treatment"],
    traps: [
      "Domiciliary claims require strong documentation — hospital 'no bed' certificate is hard to get",
      "Many insurers have a sub-limit on domiciliary coverage",
      "OPD visits (you go to doctor) ≠ domiciliary (doctor/nurse comes to you)"
    ],
    advisorTip: "More relevant for elderly customers or those in tier-2/3 cities with limited hospital access. Feature quality matters for this group."
  },
  {
    id: 12,
    tag: "GOOD TO HAVE",
    tagColor: "#059669",
    title: "Alternative Treatments (AYUSH)",
    icon: "🌿",
    summary: "Covers Ayurveda, Yoga, Unani, Siddha, Homeopathy treatments.",
    concept: "AYUSH stands for Ayurveda, Yoga & Naturopathy, Unani, Siddha, Homeopathy. Post-COVID, IRDAI mandated that all health policies cover AYUSH treatments, but the extent of coverage varies. Some plans offer meaningful inpatient AYUSH coverage; others include it with restrictive sub-limits or only for hospitalization at AYUSH-recognized facilities.",
    keyNumbers: ["IRDAI mandated basic AYUSH coverage post-2020", "Quality varies: sub-limits from ₹10,000 to full SI", "Must be at registered AYUSH facility"],
    traps: [
      "Not all AYUSH practitioners/centers are IRDAI-recognized — claims at unregistered centers are rejected",
      "OPD Ayurveda visits are usually not covered unless there's an OPD rider",
      "Some policies cover AYUSH only if there's no allopathic alternative available"
    ],
    advisorTip: "Important for customers who use Ayurveda or homeopathy regularly. Check the sub-limit and recognized facility list before recommending."
  },
  {
    id: 13,
    tag: "EXAM SKILL",
    tagColor: "#7c3aed",
    title: "Financial Math & Applied Reasoning",
    icon: "🧮",
    summary: "Calculations on bills, reimbursements, penalties, cost comparisons — and advisory MCQs.",
    concept: "The exam tests two skill types: (1) Applied math — parse a multi-condition financial scenario, identify the relevant rule, calculate step-by-step. (2) Advisory MCQ — identify the best financial advice from 4 options, often where 2–3 options are tempting but subtly wrong.",
    keyNumbers: ["Re-read the question twice before calculating", "Identify what each condition adds/removes", "In MCQs: the best answer addresses the CORE issue, not a side point"],
    traps: [
      "Q1 trap: 'net loss' — she actually had a net GAIN of ₹270. Read what the question is actually asking.",
      "Q2 trap: apply the reimbursement RATIO, not the cap amount, to the new item",
      "MCQ trap: options A/C/D often have one thing right but miss the most important point — B is often the fullest answer",
      "Watch for 'break-even' scenarios (Q5: both plans equal at exactly 3 classes)"
    ],
    advisorTip: "Framework for calculation Qs: (1) Identify all components. (2) Map each to the relevant rule. (3) Calculate. (4) Re-read the question — are you answering what was asked? For MCQs: eliminate options that are partially true but miss the core principle."
  }
];

const SYSTEM_PROMPT = `You are an exam question generator for a financial services aptitude test (MAT) for a role at an insurance advisory company similar to Ditto Insurance.

The exam has two question types:

TYPE 1 — CALCULATION QUESTIONS (like Q1–Q6 in the sample):
These are open-ended math problems with realistic financial scenarios. They involve:
- Bills with percentage charges/overages
- Reimbursement ratios and caps
- Loyalty bonuses and penalties
- Cost comparisons between plans over time
- Coverage windows and partial coverage
Format: Present the scenario, ask one clear question. The answer requires 2–4 calculation steps.
Return: { "type": "calculation", "question": "...", "answer": "...", "explanation": "..." }

TYPE 2 — ADVISORY MCQ (like Q7–Q10 in the sample):
These test financial reasoning. A customer/advisor scenario is given with 4 options (A/B/C/D). Three options have flaws; one is clearly best. The wrong options are tempting — they have partial truth but miss the key principle.
Return: { "type": "mcq", "question": "...", "options": {"A": "...", "B": "...", "C": "...", "D": "..."}, "answer": "B", "explanation": "..." }

Topic requested: {TOPIC}

Rules:
- Make it realistic, set in India, use ₹ amounts
- For health insurance topics: test whether the customer/advisor understands the nuance of that feature
- For financial math: create novel numbers (don't repeat sample values)
- Explanation must teach the principle, not just state the answer
- Keep questions concise but information-complete
- Return ONLY valid JSON, no markdown, no preamble`;

export default function MATPrep() {
  const [activeTab, setActiveTab] = useState("study");
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [practiceMode, setPracticeMode] = useState("select"); // select | loading | question | result
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [questionType, setQuestionType] = useState("random");
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [error, setError] = useState(null);

  const generateQuestion = useCallback(async () => {
    setPracticeMode("loading");
    setError(null);
    setShowResult(false);
    setUserAnswer("");
    setSelectedOption(null);

    const topic = selectedTopic || TOPICS[Math.floor(Math.random() * TOPICS.length)];
    const typeHint = questionType === "random"
      ? (Math.random() > 0.5 ? "Generate a TYPE 1 CALCULATION question." : "Generate a TYPE 2 ADVISORY MCQ question.")
      : questionType === "calc"
      ? "Generate a TYPE 1 CALCULATION question."
      : "Generate a TYPE 2 ADVISORY MCQ question.";

    const prompt = SYSTEM_PROMPT.replace("{TOPIC}", topic.title) + "\n\n" + typeHint;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: prompt,
          messages: [{ role: "user", content: `Generate one exam question about: ${topic.title}` }]
        })
      });
      const data = await res.json();
      const raw = data.content?.find(b => b.type === "text")?.text || "";
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setCurrentQuestion({ ...parsed, topicTitle: topic.title, topicId: topic.id });
      setPracticeMode("question");
    } catch (e) {
      setError("Failed to generate question. Please try again.");
      setPracticeMode("select");
    }
  }, [selectedTopic, questionType]);

  const handleSubmit = () => {
    setShowResult(true);
    if (currentQuestion.type === "mcq") {
      const correct = selectedOption === currentQuestion.answer;
      setScore(s => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    } else {
      setScore(s => ({ ...s, total: s.total + 1 }));
    }
  };

  const nextQuestion = () => {
    setShowResult(false);
    setSelectedOption(null);
    setUserAnswer("");
    generateQuestion();
  };

  const mustHave = TOPICS.filter(t => t.tag === "MUST HAVE");
  const goodToHave = TOPICS.filter(t => t.tag === "GOOD TO HAVE");
  const examSkill = TOPICS.filter(t => t.tag === "EXAM SKILL");

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8f7f4",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#1a1a2e"
    }}>
      {/* Header */}
      <div style={{
        background: "#0f1b35",
        padding: "28px 32px 24px",
        borderBottom: "3px solid #c9a84c"
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: 4, color: "#c9a84c", fontFamily: "monospace", marginBottom: 6 }}>
                EXAM PREPARATION SYSTEM
              </div>
              <h1 style={{ margin: 0, fontSize: 26, color: "#fff", letterSpacing: -0.5 }}>
                MAT Prep — Financial Advisory
              </h1>
              <div style={{ marginTop: 6, fontSize: 13, color: "#8899bb" }}>
                Health Insurance · Applied Math · Advisory Reasoning
              </div>
            </div>
            <div style={{
              background: "#1a2d52",
              border: "1px solid #2d4270",
              borderRadius: 8,
              padding: "10px 18px",
              textAlign: "center"
            }}>
              <div style={{ fontSize: 11, color: "#8899bb", marginBottom: 2, letterSpacing: 2, fontFamily: "monospace" }}>SCORE</div>
              <div style={{ fontSize: 22, color: "#c9a84c", fontFamily: "monospace" }}>
                {score.correct}/{score.total}
              </div>
              <div style={{ fontSize: 10, color: "#566080" }}>MCQ correct</div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, marginTop: 20 }}>
            {[
              { key: "study", label: "📚 Study Notes" },
              { key: "practice", label: "⚡ AI Practice" }
            ].map(tab => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
                padding: "8px 20px",
                border: "none",
                borderRadius: "6px 6px 0 0",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: activeTab === tab.key ? "bold" : "normal",
                background: activeTab === tab.key ? "#f8f7f4" : "transparent",
                color: activeTab === tab.key ? "#0f1b35" : "#8899bb",
                transition: "all 0.15s"
              }}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 20px" }}>

        {/* ===== STUDY TAB ===== */}
        {activeTab === "study" && (
          <div>
            <TopicSection label="MUST HAVE FEATURES" sublabel="Non-negotiable — a policy missing these is a bad policy" topics={mustHave} expandedTopic={expandedTopic} setExpandedTopic={setExpandedTopic} />
            <TopicSection label="GOOD TO HAVE FEATURES" sublabel="Valuable additions that improve the policy significantly" topics={goodToHave} expandedTopic={expandedTopic} setExpandedTopic={setExpandedTopic} />
            <TopicSection label="EXAM SKILL" sublabel="The math and reasoning framework for calculation & MCQ questions" topics={examSkill} expandedTopic={expandedTopic} setExpandedTopic={setExpandedTopic} />
          </div>
        )}

        {/* ===== PRACTICE TAB ===== */}
        {activeTab === "practice" && (
          <div>
            {practiceMode === "select" && (
              <PracticeSetup
                topics={TOPICS}
                selectedTopic={selectedTopic}
                setSelectedTopic={setSelectedTopic}
                questionType={questionType}
                setQuestionType={setQuestionType}
                onGenerate={generateQuestion}
                error={error}
              />
            )}
            {practiceMode === "loading" && (
              <div style={{ textAlign: "center", padding: "80px 20px" }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>⏳</div>
                <div style={{ fontSize: 16, color: "#566080" }}>Generating your question...</div>
                <div style={{ fontSize: 13, color: "#9ab", marginTop: 8 }}>Crafted to match the real exam style</div>
              </div>
            )}
            {(practiceMode === "question") && currentQuestion && (
              <QuestionView
                question={currentQuestion}
                userAnswer={userAnswer}
                setUserAnswer={setUserAnswer}
                selectedOption={selectedOption}
                setSelectedOption={setSelectedOption}
                showResult={showResult}
                onSubmit={handleSubmit}
                onNext={nextQuestion}
                onBack={() => setPracticeMode("select")}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function TopicSection({ label, sublabel, topics, expandedTopic, setExpandedTopic }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, letterSpacing: 3, color: "#9ab", fontFamily: "monospace" }}>{label}</div>
        <div style={{ fontSize: 13, color: "#566080", marginTop: 2 }}>{sublabel}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {topics.map(topic => (
          <TopicCard
            key={topic.id}
            topic={topic}
            isOpen={expandedTopic === topic.id}
            onToggle={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
          />
        ))}
      </div>
    </div>
  );
}

function TopicCard({ topic, isOpen, onToggle }) {
  return (
    <div style={{
      background: "#fff",
      border: "1px solid #e2ddd5",
      borderRadius: 10,
      overflow: "hidden",
      boxShadow: isOpen ? "0 4px 16px rgba(0,0,0,0.06)" : "0 1px 4px rgba(0,0,0,0.04)",
      transition: "box-shadow 0.2s"
    }}>
      <button onClick={onToggle} style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "16px 20px",
        background: "none",
        border: "none",
        cursor: "pointer",
        textAlign: "left"
      }}>
        <span style={{ fontSize: 22, flexShrink: 0 }}>{topic.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
            <span style={{
              fontSize: 9,
              letterSpacing: 1.5,
              padding: "2px 7px",
              borderRadius: 3,
              background: topic.tagColor + "18",
              color: topic.tagColor,
              fontFamily: "monospace",
              fontWeight: "bold"
            }}>{topic.tag}</span>
            <span style={{ fontSize: 15, fontWeight: "bold", color: "#1a1a2e" }}>{topic.title}</span>
          </div>
          <div style={{ fontSize: 13, color: "#666", fontStyle: "italic" }}>{topic.summary}</div>
        </div>
        <span style={{
          fontSize: 18,
          color: "#bbb",
          transform: isOpen ? "rotate(90deg)" : "none",
          transition: "transform 0.2s",
          flexShrink: 0
        }}>›</span>
      </button>

      {isOpen && (
        <div style={{ borderTop: "1px solid #f0ece4", padding: "20px 20px 20px 56px" }}>
          {/* Concept */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#9ab", fontFamily: "monospace", marginBottom: 8 }}>WHAT IT MEANS</div>
            <p style={{ margin: 0, lineHeight: 1.7, fontSize: 14, color: "#2a2a3e" }}>{topic.concept}</p>
          </div>

          {/* Key numbers */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#9ab", fontFamily: "monospace", marginBottom: 8 }}>KEY NUMBERS & FACTS</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {topic.keyNumbers.map((n, i) => (
                <span key={i} style={{
                  padding: "4px 12px",
                  background: "#f0f4ff",
                  border: "1px solid #d0daf0",
                  borderRadius: 20,
                  fontSize: 12,
                  color: "#2a3a7e",
                  fontFamily: "monospace"
                }}>{n}</span>
              ))}
            </div>
          </div>

          {/* Exam traps */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#dc2626", fontFamily: "monospace", marginBottom: 8 }}>⚠️ EXAM TRAPS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {topic.traps.map((trap, i) => (
                <div key={i} style={{
                  display: "flex",
                  gap: 10,
                  padding: "8px 12px",
                  background: "#fff5f5",
                  border: "1px solid #ffd5d5",
                  borderRadius: 6,
                  fontSize: 13,
                  color: "#5a1a1a",
                  lineHeight: 1.5
                }}>
                  <span style={{ color: "#dc2626", flexShrink: 0 }}>→</span>
                  <span>{trap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Advisor tip */}
          <div style={{
            padding: "12px 16px",
            background: "#f0f9f4",
            border: "1px solid #a8dfc0",
            borderRadius: 8
          }}>
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#059669", fontFamily: "monospace", marginBottom: 6 }}>💡 ADVISOR ANGLE</div>
            <div style={{ fontSize: 13, color: "#1a4a30", lineHeight: 1.6 }}>{topic.advisorTip}</div>
          </div>
        </div>
      )}
    </div>
  );
}

function PracticeSetup({ topics, selectedTopic, setSelectedTopic, questionType, setQuestionType, onGenerate, error }) {
  return (
    <div>
      <div style={{
        background: "#fff",
        border: "1px solid #e2ddd5",
        borderRadius: 12,
        padding: 28,
        marginBottom: 20
      }}>
        <h2 style={{ margin: "0 0 6px", fontSize: 20, color: "#0f1b35" }}>AI Practice Questions</h2>
        <p style={{ margin: "0 0 24px", color: "#666", fontSize: 14 }}>
          Generate exam-style questions in real-time. Each question is unique and matches the difficulty of the actual test.
        </p>

        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", fontSize: 11, letterSpacing: 2, color: "#9ab", fontFamily: "monospace", marginBottom: 10 }}>
            TOPIC (optional — leave blank for random)
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button onClick={() => setSelectedTopic(null)} style={chipStyle(selectedTopic === null, "#0f1b35")}>
              🎲 Random
            </button>
            {topics.map(t => (
              <button key={t.id} onClick={() => setSelectedTopic(t)} style={chipStyle(selectedTopic?.id === t.id, t.tagColor)}>
                {t.icon} {t.title}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontSize: 11, letterSpacing: 2, color: "#9ab", fontFamily: "monospace", marginBottom: 10 }}>
            QUESTION TYPE
          </label>
          <div style={{ display: "flex", gap: 8 }}>
            {[
              { key: "random", label: "🎲 Random" },
              { key: "calc", label: "🧮 Calculation" },
              { key: "mcq", label: "📝 MCQ" }
            ].map(t => (
              <button key={t.key} onClick={() => setQuestionType(t.key)} style={chipStyle(questionType === t.key, "#0f1b35")}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{ padding: "10px 14px", background: "#fff5f5", border: "1px solid #ffd5d5", borderRadius: 6, color: "#dc2626", fontSize: 13, marginBottom: 16 }}>
            {error}
          </div>
        )}

        <button onClick={onGenerate} style={{
          background: "#0f1b35",
          color: "#fff",
          border: "2px solid #c9a84c",
          borderRadius: 8,
          padding: "12px 32px",
          fontSize: 15,
          fontFamily: "inherit",
          cursor: "pointer",
          letterSpacing: 0.5
        }}>
          Generate Question →
        </button>
      </div>

      {/* Quick tip */}
      <div style={{
        background: "#fffbf0",
        border: "1px solid #f0d890",
        borderRadius: 10,
        padding: 18
      }}>
        <div style={{ fontSize: 11, letterSpacing: 2, color: "#b8860b", fontFamily: "monospace", marginBottom: 8 }}>EXAM STRATEGY</div>
        <div style={{ fontSize: 13, color: "#5a4500", lineHeight: 1.7 }}>
          <strong>Calculation Qs:</strong> Read twice. Map each rule to each number. Show your working. Re-check what the question actually asks (net loss? net saving? total cost?).<br />
          <strong>MCQ Qs:</strong> All wrong options contain partial truths. Find the option that addresses the <em>core</em> principle, not a side point. The best answer is usually the most complete one.
        </div>
      </div>
    </div>
  );
}

function QuestionView({ question, userAnswer, setUserAnswer, selectedOption, setSelectedOption, showResult, onSubmit, onNext, onBack }) {
  const isCalc = question.type === "calculation";
  const isCorrect = !isCalc && selectedOption === question.answer;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#566080", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
          ← Back to setup
        </button>
        <span style={{
          fontSize: 11, letterSpacing: 2, fontFamily: "monospace",
          padding: "3px 10px",
          background: isCalc ? "#f0f4ff" : "#f0fff8",
          color: isCalc ? "#2a3a7e" : "#059669",
          borderRadius: 4
        }}>
          {isCalc ? "🧮 CALCULATION" : "📝 MCQ"} — {question.topicTitle}
        </span>
      </div>

      <div style={{
        background: "#fff",
        border: "1px solid #e2ddd5",
        borderRadius: 12,
        padding: 28,
        marginBottom: 16,
        boxShadow: "0 2px 12px rgba(0,0,0,0.05)"
      }}>
        <div style={{ fontSize: 10, letterSpacing: 2, color: "#9ab", fontFamily: "monospace", marginBottom: 14 }}>QUESTION</div>
        <p style={{ margin: "0 0 24px", fontSize: 15, lineHeight: 1.8, color: "#1a1a2e", whiteSpace: "pre-line" }}>
          {question.question}
        </p>

        {isCalc ? (
          <div>
            <label style={{ display: "block", fontSize: 11, letterSpacing: 2, color: "#9ab", fontFamily: "monospace", marginBottom: 8 }}>
              YOUR WORKING & ANSWER
            </label>
            <textarea
              value={userAnswer}
              onChange={e => setUserAnswer(e.target.value)}
              placeholder="Show your calculation steps here..."
              disabled={showResult}
              style={{
                width: "100%",
                minHeight: 100,
                padding: "12px 14px",
                border: "1px solid #d0d8e8",
                borderRadius: 8,
                fontFamily: "monospace",
                fontSize: 14,
                background: showResult ? "#fafaf8" : "#fff",
                boxSizing: "border-box",
                resize: "vertical",
                color: "#1a1a2e"
              }}
            />
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {Object.entries(question.options || {}).map(([key, val]) => {
              let bg = "#fafaf8", border = "#e2ddd5", color = "#1a1a2e";
              if (showResult) {
                if (key === question.answer) { bg = "#f0fff4"; border = "#4caf50"; color = "#1a4a20"; }
                else if (key === selectedOption && key !== question.answer) { bg = "#fff5f5"; border = "#f44336"; color = "#5a1010"; }
              } else if (selectedOption === key) {
                bg = "#f0f4ff"; border = "#3a5aed"; color = "#1a2a7e";
              }
              return (
                <button key={key} onClick={() => !showResult && setSelectedOption(key)} style={{
                  display: "flex", gap: 12, padding: "12px 16px",
                  background: bg, border: `1.5px solid ${border}`, borderRadius: 8,
                  cursor: showResult ? "default" : "pointer",
                  textAlign: "left", color, fontSize: 14, lineHeight: 1.5,
                  fontFamily: "inherit", transition: "all 0.15s"
                }}>
                  <span style={{ fontWeight: "bold", fontFamily: "monospace", flexShrink: 0 }}>{key}</span>
                  <span>{val}</span>
                  {showResult && key === question.answer && <span style={{ marginLeft: "auto", flexShrink: 0 }}>✓</span>}
                  {showResult && key === selectedOption && key !== question.answer && <span style={{ marginLeft: "auto", flexShrink: 0 }}>✗</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {!showResult && (
        <button onClick={onSubmit} disabled={isCalc ? !userAnswer.trim() : !selectedOption} style={{
          background: "#0f1b35",
          color: "#fff",
          border: "2px solid #c9a84c",
          borderRadius: 8,
          padding: "12px 28px",
          fontSize: 15,
          fontFamily: "inherit",
          cursor: (isCalc ? !userAnswer.trim() : !selectedOption) ? "not-allowed" : "pointer",
          opacity: (isCalc ? !userAnswer.trim() : !selectedOption) ? 0.5 : 1,
          marginBottom: 16
        }}>
          {isCalc ? "Reveal Answer" : "Submit Answer"}
        </button>
      )}

      {showResult && (
        <div>
          <div style={{
            background: "#fff",
            border: `2px solid ${isCalc ? "#c9a84c" : isCorrect ? "#4caf50" : "#f44336"}`,
            borderRadius: 12,
            padding: 24,
            marginBottom: 16
          }}>
            {!isCalc && (
              <div style={{
                fontSize: 15,
                fontWeight: "bold",
                color: isCorrect ? "#1a7a30" : "#cc2200",
                marginBottom: 12
              }}>
                {isCorrect ? "✓ Correct!" : `✗ Incorrect — the answer is ${question.answer}`}
              </div>
            )}
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#9ab", fontFamily: "monospace", marginBottom: 10 }}>
              {isCalc ? "✦ MODEL ANSWER & EXPLANATION" : "✦ EXPLANATION"}
            </div>
            {isCalc && (
              <div style={{
                background: "#f8f7f4",
                border: "1px solid #e2ddd5",
                borderRadius: 8,
                padding: "12px 14px",
                fontFamily: "monospace",
                fontSize: 14,
                color: "#1a1a2e",
                marginBottom: 14,
                whiteSpace: "pre-line",
                lineHeight: 1.7
              }}>
                {question.answer}
              </div>
            )}
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.8, color: "#2a2a3e" }}>{question.explanation}</p>
          </div>
          <button onClick={onNext} style={{
            background: "#0f1b35",
            color: "#fff",
            border: "2px solid #c9a84c",
            borderRadius: 8,
            padding: "12px 28px",
            fontSize: 15,
            fontFamily: "inherit",
            cursor: "pointer"
          }}>
            Next Question →
          </button>
        </div>
      )}
    </div>
  );
}

function chipStyle(active, color) {
  return {
    padding: "6px 14px",
    borderRadius: 20,
    border: `1.5px solid ${active ? color : "#d0d8e8"}`,
    background: active ? color + "15" : "#fafaf8",
    color: active ? color : "#566080",
    cursor: "pointer",
    fontSize: 12,
    fontFamily: "inherit",
    transition: "all 0.15s"
  };
}
