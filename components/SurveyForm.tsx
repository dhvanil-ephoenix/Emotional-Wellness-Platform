"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { getSupabase } from "@/lib/supabase";
import TypewriterTitle from "./TypewriterTitle";
import Modal from "./Modal";

type SurveyAnswers = {
  q1: string; q2: string; q3: string; q4: string; q5: string;
  q6: string; q7: string; q8: string; q9: string[]; q10: string;
  q11: string; q12: string[]; q13: number; q14: string; q15: string;
  q16: string; q17: string; q18: string; q19: string[]; q20: string;
};

const defaultAnswers: SurveyAnswers = {
  q1: "", q2: "", q3: "", q4: "", q5: "", q6: "", q7: "", q8: "",
  q9: [], q10: "", q11: "", q12: [], q13: 0, q14: "", q15: "",
  q16: "", q17: "", q18: "", q19: [], q20: "",
};

const radio = (name: keyof SurveyAnswers, value: string, label: string) => ({ name, value, label });
const cb = (value: string, label: string) => ({ value, label });

const questions = [
  {
    section: "The Need",
    q: [
      { id: "q1" as const, label: "1. In the last 3 months, how often have you felt lonely, isolated, or in need of someone to talk to?", type: "radio", options: [radio("q1", "Never", "Never"), radio("q1", "Rarely", "Rarely"), radio("q1", "Sometimes", "Sometimes"), radio("q1", "Often", "Often")] },
      { id: "q2" as const, label: "2. When you feel low or stressed, who do you usually turn to?", type: "radio", options: [radio("q2", "Family", "Family"), radio("q2", "Friends", "Friends"), radio("q2", "No one", "No one"), radio("q2", "Therapist / Counsellor", "Therapist / Counsellor"), radio("q2", "Other", "Other")] },
      { id: "q3" as const, label: "3. Have you ever wished you had company for an activity (a meal, a walk, an event) but had no one available?", type: "radio", options: [radio("q3", "Yes", "Yes"), radio("q3", "No", "No")] },
    ],
  },
  {
    section: "Awareness & Perception",
    q: [
      { id: "q4" as const, label: "4. Before today, had you heard of platonic companionship or emotional-wellness services like this?", type: "radio", options: [radio("q4", "Yes", "Yes"), radio("q4", "No", "No")] },
      { id: "q5" as const, label: "5. When you hear \"paid companionship service,\" what is your first reaction?", type: "text" },
      { id: "q6" as const, label: "6. Do you see a clear difference between this and a dating, escort, or therapy service? If not, what feels unclear?", type: "text" },
    ],
  },
  {
    section: "Interest & Format",
    q: [
      { id: "q7" as const, label: "7. Would you personally consider using a service that provides safe, platonic emotional support and company?", type: "radio", options: [radio("q7", "Definitely yes", "Definitely yes"), radio("q7", "Probably yes", "Probably yes"), radio("q7", "Maybe", "Maybe"), radio("q7", "Probably not", "Probably not"), radio("q7", "Definitely not", "Definitely not")] },
      { id: "q8" as const, label: "8. Which format would you trust more?", type: "radio", options: [radio("q8", "In-person meetings", "In-person meetings"), radio("q8", "Video / voice calls", "Video / voice calls"), radio("q8", "Chat-based support", "Chat-based support"), radio("q8", "No preference", "No preference")] },
      { id: "q9" as const, label: "9. For what situations would you most likely use it? (Select all that apply)", type: "checkbox", options: [cb("Loneliness", "Loneliness"), cb("Social anxiety", "Social anxiety"), cb("A specific event", "A specific event"), cb("Talking through stress", "Talking through stress"), cb("Other", "Other")] },
      { id: "q10" as const, label: "10. Would you prefer the companion to be:", type: "radio", options: [radio("q10", "Same gender", "Same gender"), radio("q10", "Opposite gender", "Opposite gender"), radio("q10", "No preference", "No preference")] },
    ],
  },
  {
    section: "Trust & Safety",
    q: [
      { id: "q11" as const, label: "11. What is your single biggest fear or objection about using a service like this?", type: "text" },
      { id: "q12" as const, label: "12. What would make you feel safe enough to actually book a session? (Select all that apply)", type: "checkbox", options: [cb("Background-verified partners", "Background-verified partners"), cb("Public meeting spots only", "Public meeting spots only"), cb("In-app location tracking", "In-app location tracking"), cb("Reviews & ratings", "Reviews & ratings"), cb("Female-only options", "Female-only options"), cb("Other", "Other")] },
      { id: "q13" as const, label: "13. How important is it that the platform verifies the identity and background of every partner?", type: "scale" },
      { id: "q14" as const, label: "14. Would you be comfortable telling a close friend or family member that you used this service? Why or why not?", type: "text" },
    ],
  },
  {
    section: "Pricing & Willingness to Pay",
    q: [
      { id: "q15" as const, label: "15. Does a friendly companionship session feel like something worth paying for?", type: "radio", options: [radio("q15", "Yes, worth paying for", "Yes, worth paying for"), radio("q15", "It should be free / community-based", "It should be free / community-based"), radio("q15", "Not sure", "Not sure")] },
      { id: "q16" as const, label: "16. What feels like a fair price for a 1-hour in-person session?", type: "radio", options: [radio("q16", "Under ₹500", "Under ₹500"), radio("q16", "₹500 – ₹1,000", "₹500 – ₹1,000"), radio("q16", "₹1,000 – ₹2,000", "₹1,000 – ₹2,000"), radio("q16", "More than ₹2,000", "More than ₹2,000")] },
      { id: "q17" as const, label: "17. Which would you prefer?", type: "radio", options: [radio("q17", "Pay per session", "Pay per session"), radio("q17", "Monthly membership", "Monthly membership"), radio("q17", "Either is fine", "Either is fine")] },
    ],
  },
  {
    section: "The Earning Opportunity",
    q: [
      { id: "q18" as const, label: "18. Would you consider working as a verified companion to earn income (up to ₹2,000/hour) if the platform ensured your safety?", type: "radio", options: [radio("q18", "Yes", "Yes"), radio("q18", "No", "No"), radio("q18", "Maybe", "Maybe")] },
      { id: "q19" as const, label: "19. As a companion, what protections would you need before signing up? (Select all that apply)", type: "checkbox", options: [cb("Verified clients", "Verified clients"), cb("Freedom to accept / reject requests", "Freedom to accept / reject requests"), cb("Safe meeting locations", "Safe meeting locations"), cb("Emergency / panic button", "Emergency / panic button"), cb("Guaranteed payment", "Guaranteed payment"), cb("Other", "Other")] },
    ],
  },
  {
    section: "About You",
    q: [
      { id: "q20" as const, label: "20. Your age group, city, and gender — and in one line, would you recommend a service like this to someone you know? Why?", type: "text", placeholder: "Age group / City / Gender — Your thoughts..." },
    ],
  },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
};

export default function SurveyForm() {
  const [answers, setAnswers] = useState<SurveyAnswers>(defaultAnswers);
  const [submitted, setSubmitted] = useState(false);
  const [[step, direction], setStep] = useState([0, 0]);
  const [popup, setPopup] = useState("");
  const totalSteps = questions.length;
  const progress = ((step + 1) / totalSteps) * 100;
  const section = questions[step];
  const allDone = section.q.every((q) => {
    const v = answers[q.id];
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "number") return v > 0;
    return v !== "";
  });
  const sectionRef = useRef<HTMLElement | null>(null);
  const suppressAdvance = useRef(false);

  const paginate = (dir: number) => {
    if (dir < 0) suppressAdvance.current = true;
    setStep(([s]) => {
      const next = s + dir;
      if (next < 0 || next >= totalSteps) return [s, dir];
      return [next, dir];
    });
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (suppressAdvance.current) { suppressAdvance.current = false; return; }
    if (step >= totalSteps - 1) return;
    const allDone = section.q.every((q) => {
      const v = answers[q.id];
      if (Array.isArray(v)) return v.length > 0;
      if (typeof v === "number") return v > 0;
      return v !== "";
    });
    if (!allDone) return;
    const t = setTimeout(() => paginate(1), 800);
    return () => clearTimeout(t);
  }, [answers, step]);

  const setRadio = (id: keyof SurveyAnswers, value: string) => setAnswers((p) => ({ ...p, [id]: value }));
  const handleCheckbox = (id: "q9" | "q12" | "q19", value: string) => {
    setAnswers((p) => {
      const arr = p[id];
      return arr.includes(value)
        ? { ...p, [id]: arr.filter((v) => v !== value) }
        : { ...p, [id]: [...arr, value] };
    });
  };
  const setText = (id: keyof SurveyAnswers, value: string) => setAnswers((p) => ({ ...p, [id]: value }));
  const setScale = (value: number) => setAnswers((p) => ({ ...p, q13: value }));

  const handleSubmit = async () => {

    const last = localStorage.getItem("survey_last_submit");
    if (last) {
      const elapsed = (Date.now() - Number(last)) / 1000;
      if (elapsed < 60) {
        const remaining = Math.ceil(60 - elapsed);
        setPopup(`Please wait ${remaining}s before submitting again.`);
        return;
      }
    }

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });

    localStorage.setItem("survey_last_submit", String(Date.now()));

    const supabase = getSupabase();
    const { error } = await supabase.from("survey_responses").insert({ ...answers });

    if (error) {
      console.error("Failed to save response:", error);
    }
  };

  if (submitted) {
    return (
      <motion.section
        className="h-[90vh] flex flex-col items-center justify-center text-center text-foreground dark:text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold uppercase mb-6">Thank You</h2>
        <p className="text-lg dark:text-white/70 max-w-xl leading-relaxed">
          Your responses have been recorded. Your honest feedback directly shapes how safe, respectful, and useful this platform becomes.
        </p>
      </motion.section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="w-full mx-auto overflow-x-hidden bg-white/80 dark:bg-black/70 backdrop-blur-sm border-2 border-zinc-300 dark:border-white/40 p-6 md:p-10 text-foreground dark:text-white"
    >

      <div className="mb-8">
        <TypewriterTitle text="Spell Platform | The Emotional Wellness Platform" className="text-[clamp(1.25rem,3.5vw,2.25rem)]" />

        <motion.p
          className="uppercase font-semibold mb-2 tracking-widest text-sm text-muted-foreground dark:text-white/60"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          Community Feedback Survey
        </motion.p>
        <motion.p
          className="max-w-[50rem] leading-relaxed text-muted-foreground dark:text-white/70"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          We are exploring the launch of a safe, verified, and platonic
          companionship platform in India — providing emotional support and
          genuine human connection. Your responses are completely anonymous
          and will help us build something trustworthy and useful. Please
          answer honestly; there are no right or wrong answers.
        </motion.p>
      </div>

      <motion.div
        className="w-full bg-muted dark:bg-white/20 h-2 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
      >
        <motion.div
          className="bg-foreground dark:bg-white h-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.p
        className="text-sm text-right mb-4 font-medium text-muted-foreground dark:text-white/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.5 }}
      >
        Section {step + 1} of {totalSteps}
      </motion.p>

      <motion.form
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.8 }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.fieldset
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="border-2 border-zinc-300 dark:border-white/40 p-6 md:p-10"
          >
            <legend className="text-lg font-semibold uppercase px-2">{section.section}</legend>
            <div className="space-y-10 mt-4 min-h-[500px]">
              {(() => {
                const firstUnanswered = section.q.findIndex((q) => {
                  const v = answers[q.id];
                  if (Array.isArray(v)) return v.length === 0;
                  if (typeof v === "number") return v === 0;
                  return v === "";
                });
                const visible = firstUnanswered === -1 ? section.q.length : firstUnanswered + 1;
                return section.q.slice(0, visible).map((q) => (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="font-semibold mb-4">{q.label}</p>

                    {q.type === "radio" && "options" in q && (
                      <div className="flex flex-wrap gap-4">
                        {(q as typeof q & { options: { name: string; value: string; label: string }[] }).options.map((opt) => (
                          <label
                            key={opt.value}
                            className={`flex items-center gap-2 px-4 py-2 border cursor-pointer transition
                            ${answers[q.id] === opt.value
                                ? "bg-foreground text-background dark:bg-white dark:text-black dark:border-white"
                                : "border-border dark:border-white/30 hover:bg-muted dark:hover:bg-white/10"
                              }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={opt.value}
                              checked={answers[q.id] === opt.value}
                              onChange={() => setRadio(q.id, opt.value)}
                              className="sr-only"
                            />
                            {opt.label}
                          </label>
                        ))}
                      </div>
                    )}

                    {q.type === "checkbox" && "options" in q && (
                      <div className="flex flex-wrap gap-4">
                        {(q as typeof q & { options: { value: string; label: string }[] }).options.map((opt) => {
                          const arr = answers[q.id] as string[];
                          return (
                            <label
                              key={opt.value}
                              className={`flex items-center gap-2 px-4 py-2 border cursor-pointer transition
                            ${arr.includes(opt.value)
                                  ? "bg-foreground text-background dark:bg-white dark:text-black dark:border-white"
                                  : "border-border dark:border-white/30 hover:bg-muted dark:hover:bg-white/10"
                                }`}
                            >
                              <input
                                type="checkbox"
                                value={opt.value}
                                checked={arr.includes(opt.value)}
                                onChange={() => handleCheckbox(q.id as "q9" | "q12" | "q19", opt.value)}
                                className="sr-only"
                              />
                              {opt.label}
                            </label>
                          );
                        })}
                      </div>
                    )}

                    {q.type === "text" && (
                      <textarea
                        value={answers[q.id] as string}
                        onChange={(e) => setText(q.id, e.target.value)}
                        placeholder={"placeholder" in q ? (q as any).placeholder : "Your answer..."}
                        rows={4}
                        className="w-full border-2 border-zinc-300 dark:border-white/40 p-3 bg-transparent resize-y focus:outline-none focus:ring-2 focus:ring-foreground dark:focus:ring-white text-foreground dark:text-white placeholder:text-muted-foreground dark:placeholder-white/40"
                      />
                    )}

                    {q.type === "scale" && (
                      <div className="flex flex-wrap items-center gap-2 md:gap-4">
                        <span className="text-sm font-medium">1 (Not important)</span>
                        {[1, 2, 3, 4, 5].map((num) => (
                          <label
                            key={num}
                            className={`flex items-center justify-center w-10 h-10 border cursor-pointer transition
                            ${answers.q13 === num
                                ? "bg-foreground text-background dark:bg-white dark:text-black dark:border-white"
                                : "border-border dark:border-white/30 hover:bg-muted dark:hover:bg-white/10"
                              }`}
                          >
                            <input
                              type="radio"
                              name="q13"
                              value={num}
                              checked={answers.q13 === num}
                              onChange={() => setScale(num)}
                              className="sr-only"
                            />
                            {num}
                          </label>
                        ))}
                        <span className="text-sm font-medium">5 (Absolutely essential)</span>
                      </div>
                    )}
                  </motion.div>
                ));
              })()}
            </div>
          </motion.fieldset>
        </AnimatePresence>

        <div className="flex justify-between mt-8">
          {step > 0 && (
            <Button
              type="button"
              onClick={() => paginate(-1)}
              className="border-2 border-zinc-300 dark:border-white/40 bg-background text-foreground dark:bg-transparent dark:text-white hover:bg-foreground hover:text-background dark:hover:bg-white dark:hover:text-black px-8 py-3"
            >
              ← Back
            </Button>
          )}

          {step < totalSteps - 1 && (
            <Button
              type="button"
              disabled={!allDone}
              onClick={() => paginate(1)}
              className={`px-8 py-3 border-2 border-zinc-300 dark:border-white/40 ${allDone
                  ? "bg-foreground text-background dark:bg-white dark:text-black hover:bg-background hover:text-foreground dark:hover:bg-transparent dark:hover:text-white"
                  : "bg-zinc-200 text-zinc-500 dark:bg-white/10 dark:text-white/30 cursor-not-allowed"
                }`}
            >
              Next →
            </Button>
          )}

          {step === totalSteps - 1 && (
            <Button
              type="button"
              disabled={!allDone}
              onClick={handleSubmit}
             className={`px-8 py-3 border-2 border-zinc-300 dark:border-white/40 ${allDone
                  ? "bg-foreground text-background dark:bg-white dark:text-black hover:bg-background hover:text-foreground dark:hover:bg-transparent dark:hover:text-white"
                  : "bg-zinc-200 text-zinc-500 dark:bg-white/10 dark:text-white/30 cursor-not-allowed"
                }`}
            >
              Submit
            </Button>
          )}
        </div>
      </motion.form>

      <p className="text-center text-sm mt-4 pt-6 pb-12 text-muted-foreground dark:text-white/60">
        Thank you for your time. Your honest feedback directly shapes how safe, respectful, and useful this platform becomes.
      </p>

      <Modal open={!!popup} onClose={() => setPopup("")}>
        <p className="text-sm font-medium leading-relaxed">{popup}</p>
      </Modal>
    </section>
  );
}
