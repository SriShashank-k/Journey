export default function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="container my-14">
      <h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
