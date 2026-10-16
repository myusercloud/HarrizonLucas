import SectionTitle from "../components/ui/SectionTitle";
import MotionFadeIn from "../components/ui/MotionFadeIn";

const items = [
  {
    period: "2023 — Present",
    title: "BSc Data Science & Analytics",
    org: "University of Nairobi",
    type: "Education",
    bullets: [
      "Focused on statistics, programming, and applied machine learning.",
      "Built projects combining data analysis with web dashboards.",
    ],
  },
  {
    period: "2024",
    title: "Full-Stack Portfolio & Admin Panel",
    org: "Personal Project",
    type: "Project",
    bullets: [
      "Designed and implemented a full portfolio with a headless projects API.",
      "Implemented image upload pipeline and admin tooling for content management.",
    ],
  },
  {
    period: "2023 — 2024",
    title: "Android & Kotlin Experiments",
    org: "Personal Learning",
    type: "Project",
    bullets: [
      "Explored Jetpack Compose and modern Android app architecture.",
      "Prototyped small apps to strengthen mobile fundamentals.",
    ],
  },
];

const ExperienceTimeline = () => {
  return (
    <section id="experience" className="py-20 px-6 w-full">
      <SectionTitle title="Experience & Timeline" />

      <div className="relative max-w-3xl">
        <div className="absolute left-[10px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/40 via-border to-transparent" />

        <div className="space-y-8">
          {items.map((item, index) => (
            <MotionFadeIn key={item.title} y={24} delay={index * 0.06}>
              <div className="relative pl-10">
                <div className="absolute left-0 top-1 h-3 w-3 -translate-x-1/2 rounded-full border border-accent bg-background" />
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-lightText/50">
                  {item.period} · {item.type}
                </p>
                <h3 className="mt-1 text-base md:text-lg font-semibold text-lightText">
                  {item.title}
                </h3>
                <p className="text-sm text-lightText/60">{item.org}</p>
                <ul className="mt-2 space-y-1.5 text-sm text-lightText/75">
                  {item.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            </MotionFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;

