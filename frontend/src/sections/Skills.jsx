import SectionTitle from "../components/ui/SectionTitle";
import MotionFadeIn from "../components/ui/MotionFadeIn";

const groups = [
  {
    label: "Frontend",
    items: ["React", "TypeScript (in progress)", "Tailwind CSS", "Framer Motion", "React Router"],
  },
  {
    label: "Backend",
    items: ["Node.js & Express", "Django / DRF", "REST API design"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "Prisma ORM", "SQL modelling & migrations"],
  },
  {
    label: "DevOps",
    items: ["Docker (basics)", "CI/CD concepts", "Linux & CLI workflows"],
  },
  {
    label: "Tools",
    items: ["Git & GitHub", "VS Code / Cursor", "Figma", "Postman / Insomnia"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 w-full">
      <SectionTitle title="Skills" />

      <MotionFadeIn y={20}>
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 shadow-soft"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-lightText/60">
                {group.label}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-lightText/80">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </MotionFadeIn>
    </section>
  );
};

export default Skills;

