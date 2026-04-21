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
  visible: { transition: { staggerChildren: 0.18 } },
};

const matches = [
  {
    score: "89%",
    title: "Research Engineer",
    tags: "AI Research \u00b7 SF \u00b7 $250\u2013350k",
    detail: "LLM training + evals",
  },
  {
    score: "93%",
    title: "Principal Engineer",
    tags: "Payments Infra \u00b7 Remote \u00b7 $320\u2013400k",
    detail: "High-reliability systems",
  },
  {
    score: "96%",
    title: "Head of Engineering",
    tags: "Series B Healthtech \u00b7 London \u00b7 \u00a3160\u2013220k",
    detail: "Scaling eng orgs 10\u201340",
  },
  {
    score: "91%",
    title: "Engineering Lead",
    tags: "AI Safety \u00b7 SF \u00b7 $300\u2013380k",
    detail: "ML infra + team leadership",
  },
  {
    score: "94%",
    title: "Staff Engineer",
    tags: "Frontend Platform \u00b7 Remote \u00b7 $280\u2013350k",
    detail: "Next.js + edge infra",
  },
];

function MatchRow({ score, title, tags, detail }) {
  return (
    <div className="flex items-start gap-3 border-b border-stone-100 py-3 last:border-0">
      <span className="mt-0.5 shrink-0 rounded-[3px] bg-[#111]/[0.06] px-2 py-0.5 text-[10px] font-semibold text-[#111]/55 tabular-nums">
        {score}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-stone-900">{title}</p>
        <p className="text-xs text-stone-500">{tags}</p>
        {detail && <p className="text-xs text-stone-400">{detail}</p>}
      </div>
    </div>
  );
}

function MatchesMockup() {
  return (
    <div className="mt-8 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold text-stone-800">Новые вакансии</p>
        <p className="text-[11px] text-stone-400">сегодня в 23:25</p>
      </div>
      {matches.map((m) => (
        <MatchRow key={m.title} {...m} />
      ))}
    </div>
  );
}

function IntroductionMockup() {
  return (
    <div className="mt-8 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold text-stone-800">Знакомство</p>
        <p className="text-[11px] text-stone-400">сегодня в 23:25</p>
      </div>
      <div className="rounded-lg bg-stone-50 p-4">
        <p className="text-xs font-semibold text-[hsl(14,100%,50%)]">
          Джек организовал знакомство
        </p>
        <p className="mt-1.5 text-sm text-stone-700 leading-relaxed">
          Марк, CTO компании Acme, хочет пообщаться по поводу роли Founding Engineer.
          Ему понравился твой опыт в distributed systems.
        </p>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-stone-900">
              Founding Engineer
            </p>
            <p className="text-xs text-stone-500">$180–240k · London</p>
          </div>
          <button
            type="button"
            className="rounded-full bg-[hsl(14,100%,65%)] px-4 py-1.5 text-xs font-semibold text-white"
          >
            Принять знакомство
          </button>
        </div>
        <div className="mt-3 flex gap-3 text-[11px] text-stone-400">
          <span>Без заявки</span>
          <span>Напрямую к CTO</span>
          <span>2 дня процесс</span>
        </div>
      </div>
    </div>
  );
}

function MockInterviewMockup() {
  return (
    <div className="mt-8 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="space-y-3">
        <div className="flex gap-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-900 text-[10px] font-bold text-white">
            J
          </div>
          <div className="rounded-lg bg-stone-50 px-3 py-2">
            <p className="text-xs text-stone-400 mb-1">Джек</p>
            <p className="text-sm text-stone-700">
              Расскажи о технической миграции, которую ты возглавлял в условиях дедлайна.
            </p>
          </div>
        </div>
        <div className="flex gap-3 justify-end">
          <div className="rounded-lg bg-[hsl(14,100%,65%,0.08)] px-3 py-2 max-w-[85%]">
            <p className="text-sm text-stone-700">
              Я руководил шестинедельной миграцией 40 сервисов в три фазы. Мы
              согласовали стейкхолдеров заранее и выкатили на два дня раньше
              с нулевым даунтаймом.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-4 rounded-lg bg-stone-50 p-3">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-stone-800">
            Уверенность ответа
          </p>
          <span className="text-sm font-bold text-[hsl(14,100%,50%)]">87%</span>
        </div>
        <p className="text-xs text-green-600">
          Сильно: чёткая структура, конкретные метрики
        </p>
        <p className="text-xs text-amber-600 mt-0.5">
          Улучшить: добавить детали о конфликте стейкхолдеров
        </p>
      </div>
    </div>
  );
}

function SalaryBenchmarkMockup() {
  const bars = [
    { label: "25th", pct: 38, value: "$180k" },
    { label: "50th", pct: 58, value: "$220k" },
    { label: "75th", pct: 76, value: "$265k" },
    { label: "90th", pct: 90, value: "$310k" },
    { label: "You", pct: 68, value: "$240k", highlight: true },
  ];
  return (
    <div className="mt-8 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-semibold text-stone-800">Staff Engineer · Remote</p>
        <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-[11px] font-medium text-green-700">Выше медианы</span>
      </div>
      <div className="space-y-2.5">
        {bars.map((b) => (
          <div key={b.label} className="flex items-center gap-3">
            <span className={`w-8 text-right text-[11px] font-medium ${b.highlight ? "text-[hsl(14,100%,50%)]" : "text-stone-400"}`}>
              {b.label}
            </span>
            <div className="flex-1 rounded-full bg-stone-100 h-2">
              <div
                className={`h-2 rounded-full ${b.highlight ? "bg-[hsl(14,100%,65%)]" : "bg-stone-300"}`}
                style={{ width: `${b.pct}%` }}
              />
            </div>
            <span className={`w-12 text-[11px] font-semibold ${b.highlight ? "text-[hsl(14,100%,50%)]" : "text-stone-500"}`}>
              {b.value}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[11px] text-stone-400">На основе 2 400 офферов за последние 90 дней</p>
    </div>
  );
}

function CareerClarityMockup() {
  return (
    <div className="mt-8 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="space-y-3">
        <div className="flex gap-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-900 text-[10px] font-bold text-white">
            J
          </div>
          <div className="rounded-lg bg-stone-50 px-3 py-2">
            <p className="text-xs text-stone-400 mb-1">Джек</p>
            <p className="text-sm text-stone-700">
              Что важнее прямо сейчас — масштаб влияния или скорость роста?
            </p>
          </div>
        </div>
        <div className="flex gap-3 justify-end">
          <div className="rounded-lg bg-[hsl(14,100%,65%,0.08)] px-3 py-2 max-w-[85%]">
            <p className="text-sm text-stone-700">
              Честно, масштаб. Хочу владеть продуктовым направлением от и до, а не просто выполнять чужой роадмап.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-900 text-[10px] font-bold text-white">
            J
          </div>
          <div className="rounded-lg bg-stone-50 px-3 py-2">
            <p className="text-xs text-stone-400 mb-1">Джек</p>
            <p className="text-sm text-stone-700">
              Это указывает на компании Series A–B, где ты мог бы быть founding PM. Отфильтровать по таким?
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SalaryNegotiationMockup() {
  return (
    <div className="mt-8 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold text-stone-800">Коучинг переговоров</p>
        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">Получен оффер</span>
      </div>
      <div className="rounded-lg bg-stone-50 p-3 mb-3">
        <p className="text-[11px] text-stone-400 mb-1">Их оффер</p>
        <p className="text-sm font-semibold text-stone-900">$195,000 base · 0.4% equity · $30k sign-on</p>
      </div>
      <div className="rounded-lg bg-[hsl(14,100%,65%,0.07)] border border-[hsl(14,100%,65%,0.2)] p-3">
        <p className="text-[11px] font-semibold text-[hsl(14,100%,45%)] mb-1">Предложение Джека</p>
        <p className="text-sm text-stone-700 leading-relaxed">
          «По рыночным данным, проси $215k базовой. Ты на 78-м перцентиле — начни с высокой ставки, уступи при необходимости по sign-on бонусу.»
        </p>
      </div>
    </div>
  );
}

const features = [
  {
    title: "Поиск работы на автопилоте",
    body: "Джек знакомится с тобой через разговор и каждый день ищет по 14 миллионам вакансий. Ты говоришь «да» или «нет», и он всё точнее понимает, что тебе нужно.",
    mockup: <MatchesMockup />,
  },
  {
    title: "Знакомства с нанимающими менеджерами",
    body: "Когда Джек находит подходящую вакансию в сети Джилл, он напрямую знакомит тебя с нанимающим менеджером. Без заявок. Без ожидания.",
    mockup: <IntroductionMockup />,
  },
  {
    title: "Тренировочные интервью",
    body: "Пройди тренировочное интервью с Джеком и получи конкретную обратную связь по своим историям, чёткости ответов и сложным вопросам.",
    mockup: <MockInterviewMockup />,
  },
  {
    title: "Анализ рыночных зарплат",
    body: "Джек анализирует реальные офферы рынка, чтобы ты всегда знал, сколько платят на самом деле — и стоит ли принимать предложение.",
    mockup: <SalaryBenchmarkMockup />,
  },
  {
    title: "Коучинг по карьерным целям",
    body: "Не уверен, чего хочешь? Джек задаёт правильные вопросы и помогает понять, каким должен быть твой следующий шаг.",
    mockup: <CareerClarityMockup />,
  },
  {
    title: "Коучинг по переговорам о зарплате",
    body: "Джек даёт конкретные формулировки для контроффера, основанные на рыночных данных — чтобы ты торговался уверенно.",
    mockup: <SalaryNegotiationMockup />,
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="features"
      ref={ref}
      className="px-5 py-16 md:px-8 md:py-24 lg:py-28"
      style={{
        background: "linear-gradient(to bottom, hsl(60,25%,98%) 0%, hsl(50,20%,95%) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1200px]">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-[560px] text-3xl leading-snug tracking-tight text-stone-900 md:text-[2.75rem] md:leading-[1.15]"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
        >
          Джек делает всё, чтобы ты нашёл работу мечты.
        </motion.h2>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              className="flex flex-col overflow-hidden rounded-xl border border-[#111]/[0.08]"
              style={{ background: "hsl(60,25%,99%)" }}
            >
              {/* Text area */}
              <div className="px-5 pb-5 pt-5 md:px-6 md:pb-6 md:pt-6">
                <h3
                  className="mb-2 text-[13px] font-semibold text-[#111]/84"
                  style={{ fontFamily: "'Inter Variable', Inter, sans-serif" }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#111]/55">
                  {f.body}
                </p>
              </div>

              {/* Mockup area */}
              <div
                className="flex flex-1 items-end justify-center overflow-hidden px-4 pt-5"
                style={{ background: "hsl(50,18%,93%)" }}
              >
                <div className="w-full overflow-hidden rounded-t-lg border border-b-0 border-[#111]/[0.07] bg-white shadow-sm">
                  <div className="max-h-[280px] overflow-hidden p-4">
                    {f.mockup}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
