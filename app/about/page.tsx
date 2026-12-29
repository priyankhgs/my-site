const values = [
  ["Clear", "We explain things in simple words."],
  ["Reliable", "We finish what we promise."],
  ["Helpful", "We stay with you after launch."],
];

export default function AboutPage() {
  return (
    <main className="bg-white text-slate-900">
      {/* Section 1: intro */}
      <section className="bg-purple-50 px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">About us</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          A small team that builds websites for growing businesses.
        </p>
      </section>

      {/* Section 2: values */}
      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-16 md:grid-cols-3">
        {values.map(([title, text]) => (
          <div key={title} className="rounded-2xl border border-purple-100 p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-purple-700">{title}</h2>
            <p className="mt-2 text-slate-600">{text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}