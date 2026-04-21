import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

export default function Hero() {
  return (
    <section
      className="relative pt-20 pb-0 bg-[hsl(60,20%,98%)]"
      aria-label="Hero"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-[1200px] px-5 md:px-8"
      >
        {/* Pills row */}
        <motion.div variants={fadeUp} className="mb-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#111]/10 bg-white px-3.5 py-1.5 text-sm font-medium text-[#111]/70">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            167 000 специалистов уже с нами
          </span>
          <a
            href="https://techcrunch.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-[#111]/10 bg-white px-3.5 py-1.5 text-sm font-medium text-[#111]/70 transition-colors hover:bg-white hover:border-[#111]/20"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#0A5C36] text-[9px] font-bold text-white">TC</span>
            Отмечен в TechCrunch
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="text-[#111]/40 transition-transform group-hover:translate-x-0.5">
              <path d="M4.5 3L7.5 6L4.5 9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="mb-6 max-w-[700px] text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.04] tracking-tight text-[#111]"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
        >
          Твоя следующая роль — <em className="not-italic">найдена</em>.<br />
          <span className="italic">Подготовка, знакомство, оффер.</span>
        </motion.h1>

        {/* Subtext + CTA row */}
        <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-between gap-6 mb-10">
          <p className="max-w-[520px] text-base leading-[1.7] text-[#111]/60">
            AI-агент, который просматривает 14 миллионов вакансий каждый день,
            готовит к собеседованиям и напрямую знакомит тебя с нанимающими менеджерами.{" "}
            <span className="font-semibold text-[#111]/80">Полностью бесплатно.</span>
          </p>

          <a
            href="#talk-to-jack"
            className="group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-[#111] px-6 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#222] active:scale-[0.98]"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/10">
              <img
                src="/assets/images/ff7cfb3ce75e.png"
                alt=""
                className="h-full w-full object-cover"
                onError={(e) => { e.target.style.display = "none"; }}
              />
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="absolute text-white/60">
                <circle cx="7" cy="5.5" r="2.5" fill="currentColor" />
                <path d="M2 12c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </span>
            Поговорить с Джеком
          </a>
        </motion.div>

        {/* Full-width video */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 } } }}
          className="relative w-full overflow-hidden rounded-t-2xl"
          style={{ boxShadow: "0 -4px 40px 0 hsl(0 0% 0% / 0.08)" }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            src="/assets/hero.mp4"
            poster="/assets/images/a07af9c2037a.webp"
            className="w-full object-cover"
            style={{ maxHeight: "600px" }}
            aria-label="Jack & Jill product demo"
          />
        </motion.div>
      </motion.div>

      {/* Trust badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="border-t border-[#111]/[0.06] bg-white"
      >
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-6 px-5 py-4 md:px-8 md:justify-start">
          {[
            "Вакансии через 10 минут",
            "Бесплатно",
            "Ты контролируешь, что показывать",
          ].map((text) => (
            <span key={text} className="inline-flex items-center gap-2 text-sm text-[#111]/60">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="7" stroke="#111" strokeOpacity="0.25" strokeWidth="1.25" />
                <path d="M5 8l2 2 4-4" stroke="#111" strokeOpacity="0.5" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {text}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
