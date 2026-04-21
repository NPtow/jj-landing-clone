import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const steps = [
  {
    num: "01",
    title: "Расскажи Джеку, что ты ищешь",
    body: "Достаточно 10 минут разговора. Джек задаёт правильные вопросы, чтобы понять, что для тебя идеально.",
  },
  {
    num: "02",
    title: "Джек ищет, пока ты спишь",
    body: "14 миллионов вакансий каждый день. Не просто ключевые слова — Джек ищет реальный рост, который ты сам бы не нашёл.",
  },
  {
    num: "03",
    title: "Джек приносит лучшие совпадения",
    body: "Говори, что нравится, а что нет. Он уточняет и продолжает поиск, пока не найдёт настоящее совпадение.",
  },
  {
    num: "04",
    title: "Джек готовит тебя к офферу",
    body: "Тренировочные интервью, переговоры о зарплате, фидбек по резюме — всё под конкретную роль.",
  },
  {
    num: "05",
    title: "Начни делать лучшую работу в жизни",
    body: "Прямые знакомства с нанимающими менеджерами. Без заявок. Без ожидания.",
  },
];

export default function Steps() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="steps"
      ref={ref}
      className="py-28 px-6"
      style={{ background: "hsl(50,25%,95%)" }}
    >
      <div className="mx-auto max-w-[1200px]">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16 max-w-[640px] text-3xl leading-snug tracking-tight text-stone-900 md:text-[2.75rem] md:leading-[1.15]"
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
          }}
        >
          Найди работу мечты за 5 простых шагов.
        </motion.h2>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-0"
        >
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              variants={fadeUp}
              className="grid grid-cols-1 gap-4 border-t border-stone-200 py-10 md:grid-cols-[120px_1fr_1fr] md:gap-10"
            >
              <p className="text-xs font-semibold tracking-widest text-[hsl(14,100%,55%)] uppercase">
                Шаг {s.num}
              </p>
              <h3
                className="text-lg font-semibold text-stone-900 md:text-xl"
                style={{
                  fontFamily: "'Inter Variable', Inter, sans-serif",
                }}
              >
                {s.title}
              </h3>
              <p className="text-base leading-relaxed text-stone-500">
                {s.body}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-10 rounded-2xl border border-stone-200 bg-white p-8 text-center md:p-12"
        >
          <p className="text-base text-stone-600">
            Готов начать? Поговори с Джеком 10 минут и увидишь первые вакансии.
            Регистрация не нужна.
          </p>
          <a
            href="/chat"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[hsl(14,100%,65%)] px-8 py-4 text-base font-semibold text-white shadow-[0_4px_20px_0_hsl(14,90%,55%,0.35)] transition-colors duration-150 hover:bg-[hsl(14,100%,60%)]"
          >
            Поговорить с Джеком
          </a>
        </motion.div>
      </div>
    </section>
  );
}
