export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-lightText md:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-lightText/60">{subtitle}</p>}
    </div>
  );
}
