// Route: /practice  (made-up brand "Orchardly", for practice only)

// All animations are plain CSS, so no extra library is needed
const css = `
@keyframes rise { from { opacity: 0; transform: translateY(30px) } to { opacity: 1; transform: none } }
@keyframes float { 50% { transform: translateY(-14px) } }
@keyframes slide { to { transform: translateX(-50%) } }
@keyframes glow { 50% { transform: scale(1.25); opacity: .5 } }
@media (prefers-reduced-motion: no-preference) {
  .rise { animation: rise .8s ease-out both }
  .float { animation: float 5s ease-in-out infinite }
  .slide { animation: slide 20s linear infinite }
  .glow { animation: glow 7s ease-in-out infinite }
}`;

const tools = ["Orders", "Stock", "Payments", "Delivery", "Reports", "Reminders"];
const cards = [["12", "New orders"], ["3", "Low stock"], ["5", "Unpaid bills"]];
const stories = [
  ["2 days saved", "every week on order follow-ups"],
  ["Zero missed", "deliveries in the festive rush"],
  ["One screen", "for orders, stock and payments"],
];

export default function PracticePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-indigo-950">
      <style>{css}</style>

      <section className="relative px-6 py-24 text-center">
        {/* Soft moving background blobs */}
        <div className="glow absolute -left-20 top-0 h-80 w-80 rounded-full bg-purple-300/50 blur-3xl" />
        <div className="glow absolute -right-20 top-40 h-80 w-80 rounded-full bg-indigo-300/50 blur-3xl" />

        <div className="relative">
          <h1 className="rise mx-auto max-w-3xl text-4xl md:text-6xl font-bold">
            Every order, from first message to{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">final payment</span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-xl text-slate-600" style={{ animationDelay: ".2s" }}>
            A simple workspace for small shops to track orders, stock and money.
          </p>
          <button className="rise mt-8 rounded-full bg-purple-700 px-8 py-3 font-semibold text-white shadow-lg shadow-purple-300 transition hover:scale-105" style={{ animationDelay: ".4s" }}>
            Book a demo
          </button>

          <div className="mx-auto mt-16 grid max-w-3xl gap-5 md:grid-cols-3">
            {cards.map(([num, label], i) => (
              <div key={label} className="float rounded-2xl border border-purple-100 bg-white/80 p-6 shadow-xl backdrop-blur" style={{ animationDelay: `${i * 0.8}s` }}>
                <p className="text-4xl font-bold text-purple-700">{num}</p>
                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Endless scrolling strip: the list is repeated so the loop has no gap */}
      <div className="border-y border-purple-100 py-5">
        <div className="slide flex w-max">
          {[...tools, ...tools, ...tools, ...tools].map((t, i) => (
            <span key={i} className="px-10 text-xl font-semibold text-purple-300">{t}</span>
          ))}
        </div>
      </div>

      <section className="bg-slate-900 px-6 py-24 text-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold">How shops use it</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {stories.map(([result, text]) => (
              <div key={result} className="flex min-h-64 flex-col justify-end rounded-2xl bg-gradient-to-t from-slate-800 to-purple-900 p-6 transition duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-600/40">
                <p className="text-3xl font-bold">{result}</p>
                <p className="mt-2 text-purple-100">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}