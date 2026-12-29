// Landing page structure: Navbar > Hero > Features > Pricing > FAQ > Footer
// All text is placeholder content. Replace it with your own.

const features = [
  { title: "Client records", text: "Keep every client's details in one place." },
  { title: "Deadline tracking", text: "See what is due this week at a glance." },
  { title: "Billing", text: "Turn tracked hours into invoices." },
];

const plans = [
  { name: "Starter", price: "₹499", note: "For one person" },
  { name: "Team", price: "₹1,499", note: "For up to 10 people" },
];

const faqs = [
  { q: "Is there a free trial?", a: "Yes, for 14 days." },
  { q: "Can I cancel any time?", a: "Yes, from your account settings." },
];

function Navbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
      <strong className="text-xl">YourBrand</strong>
      <nav className="flex gap-6 text-sm">
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-teal-950 text-white px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl md:text-6xl font-bold max-w-3xl">
          Run your whole office from one screen
        </h1>
        <p className="mt-6 max-w-xl text-lg text-teal-100">
          Clients, deadlines and billing together, so nothing gets missed.
        </p>
        <a href="#pricing" className="inline-block mt-8 rounded-md bg-amber-300 px-6 py-3 font-semibold text-teal-950">
          See pricing
        </a>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold">What you can do</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="border-t-2 border-teal-900 pt-4">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="bg-slate-100 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold">Pricing</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {plans.map((p) => (
            <div key={p.name} className="rounded-lg bg-white p-8">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-2 text-4xl font-bold">{p.price}<span className="text-base font-normal"> / month</span></p>
              <p className="mt-2 text-slate-600">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
      <h2 className="text-3xl font-bold">Questions</h2>
      {faqs.map((item) => (
        <details key={item.q} className="mt-6 border-b border-slate-200 pb-4">
          <summary className="cursor-pointer font-semibold">{item.q}</summary>
          <p className="mt-2 text-slate-600">{item.a}</p>
        </details>
      ))}
    </section>
  );
}

export default function Home() {
  // Force a light background so the page looks the same in dark mode
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Faq />
      <footer className="border-t border-slate-200 px-6 py-8 text-sm text-slate-500">
        © 2026 YourBrand
      </footer>
    </main>
  );
}