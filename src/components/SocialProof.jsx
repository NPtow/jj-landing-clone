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

const testimonials = [
  {
    initials: "ЯА",
    name: "Ясмин А.",
    text: "«Твёрдые 5 звёзд за этот гениальный инструмент — впервые почувствовала настоящую поддержку. Благодаря Джеку я получила работу мечты.»",
  },
  {
    initials: "ГЛ",
    name: "Гарет Л.",
    text: "«Уровень на голову выше большинства рекрутеров — он помнит детали и не навязывает свою повестку. Тандем Джека и Джилл работает отлично. Очень рекомендую.»",
  },
  {
    initials: "ЧК",
    name: "Чиара К.",
    text: "«Как настоящий карьерный партнёр 24/7, не просто биржа вакансий. Джек вникает в твой опыт, предпочтения и долгосрочные цели.»",
  },
  {
    initials: "КВ",
    name: "Катерин В.",
    text: "«Лучшее, что было! Самый внимательный, профессиональный и продуктивный разговор с рекрутером в моей жизни.»",
  },
  {
    initials: "СН",
    name: "Джелик Н.",
    text: "«Jack & Jill впечатляет. Разговор естественный, быстрый и удивительно человечный. Подбирает нужные ключевые слова и даёт точные рекомендации.»",
  },
  {
    initials: "Д",
    name: "Деспина",
    text: "«Лучший рекрутер! По-настоящему слушает, подбирает вакансии под твой профиль. Никакого спама, бесконечных звонков и пустых обещаний.»",
  },
];

function Stars() {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="hsl(14,100%,65%)"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.26l-4.94 2.45.94-5.5-4-3.9 5.53-.8L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="social-proof"
      ref={ref}
      className="py-28 px-6"
      style={{ background: "hsl(60,33%,97%)" }}
    >
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="max-w-[640px] text-3xl leading-snug tracking-tight text-stone-900 md:text-[2.75rem] md:leading-[1.15]"
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
            }}
          >
            167 000 специалистов работают с Джеком,
            чтобы найти работу мечты.
          </motion.h2>

          <motion.div variants={fadeUp} className="mt-6">
            <Stars />
          </motion.div>

          <motion.a
            variants={fadeUp}
            href="/chat"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[hsl(14,100%,65%)] px-8 py-4 text-base font-semibold text-white shadow-[0_4px_20px_0_hsl(14,90%,55%,0.35)] transition-colors duration-150 hover:bg-[hsl(14,100%,60%)]"
          >
            Поговорить с Джеком
          </motion.a>
        </motion.div>

        {/* Testimonials grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.blockquote
              key={t.name}
              variants={fadeUp}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6"
            >
              <p className="flex-1 text-sm leading-relaxed text-stone-600">
                {t.text}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-100 text-xs font-semibold text-stone-600">
                  {t.initials}
                </span>
                <span className="text-sm font-medium text-stone-800">
                  {t.name}
                </span>
              </div>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
