const details = [
  ["Email", "hello@example.com"],
  ["Phone", "+91 00000 00000"],
  ["Hours", "Mon to Fri, 10 am to 6 pm"],
];

const field = "w-full rounded-lg border border-slate-300 bg-white p-3";

export default function ContactPage() {
  return (
    <main className="bg-white text-slate-900">
      {/* Section 1: contact details */}
      <section className="bg-slate-900 px-6 py-16 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold">Contact us</h1>
        <div className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-3">
          {details.map(([label, value]) => (
            <div key={label} className="rounded-xl bg-slate-800 p-5">
              <p className="text-sm text-purple-300">{label}</p>
              <p className="mt-1 font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: form (layout only, it does not send anything yet) */}
      <section className="mx-auto max-w-xl px-6 py-16">
        <h2 className="text-2xl font-bold">Send a message</h2>
        <div className="mt-6 space-y-4">
          <input aria-label="Name" placeholder="Name" className={field} />
          <input aria-label="Email" type="email" placeholder="Email" className={field} />
          <textarea aria-label="Message" placeholder="Message" rows={4} className={field} />
          <button type="button" className="rounded-lg bg-purple-700 px-6 py-3 font-semibold text-white">Send</button>
        </div>
      </section>
    </main>
  );
}