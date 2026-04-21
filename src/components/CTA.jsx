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

const bullets = [
  {
    label: "Через 10 минут",
    text: "ты видишь все подходящие вакансии.",
  },
  {
    label: "Никакого спама.",
    text: "Джек показывает только стоящие роли, никаких нерелевантных предложений.",
  },
  {
    label: "Останови в любой момент.",
    text: "Никаких договоров и обязательств. Если Джек не помогает — просто прекрати.",
  },
  {
    label: "Невероятно полезно.",
    text: "Карьерный коучинг стоимостью $300/час — полностью бесплатно.",
  },
];

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="cta" ref={ref} className="py-28 px-6 bg-white">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="overflow-hidden rounded-[18px] border border-stone-200"
          style={{
            background:
              "linear-gradient(135deg, hsl(40,30%,97%) 0%, hsl(60,33%,98%) 50%, hsl(14,60%,97%) 100%)",
          }}
        >
          <div className="overflow-hidden rounded-xl">
            <div className="p-8 md:p-14">
              <motion.h2
                variants={fadeUp}
                className="max-w-[520px] text-3xl leading-snug tracking-tight text-stone-900 md:text-[2.75rem] md:leading-[1.15]"
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                }}
              >
                Никакого риска. Никаких затрат.
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-4 text-base text-stone-600"
              >
                Джек полностью бесплатный.
              </motion.p>

              <motion.ul variants={stagger} className="mt-8 space-y-5">
                {bullets.map((b) => (
                  <motion.li
                    key={b.label}
                    variants={fadeUp}
                    className="flex items-start gap-3"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="mt-0.5 shrink-0 text-[hsl(14,100%,65%)]"
                      aria-hidden="true"
                    >
                      <circle
                        cx="10"
                        cy="10"
                        r="9"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M6.5 10.5l2 2 5-5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <p className="text-sm leading-relaxed text-stone-600">
                      <span className="font-semibold text-stone-900">
                        {b.label}
                      </span>{" "}
                      {b.text}
                    </p>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <a
                  href="/chat"
                  className="inline-flex items-center gap-2 rounded-full bg-[hsl(14,100%,65%)] px-8 py-4 text-base font-semibold text-white shadow-[0_4px_20px_0_hsl(14,90%,55%,0.35)] transition-colors duration-150 hover:bg-[hsl(14,100%,60%)]"
                >
                  Поговорить с Джеком
                </a>
                <a
                  href="/jill"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-transparent px-8 py-4 text-base font-semibold text-stone-700 transition-colors duration-150 hover:bg-stone-100"
                >
                  Как работает Джилл
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
