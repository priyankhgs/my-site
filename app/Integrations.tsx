import s from "./Integrations.module.css";

const tools = [
  ["Ledger", "#0ea5c6"], ["Tax", "#b7791f"], ["Filing", "#1d5f96"], ["Bank", "#3fa66a"],
  ["Mail", "#e5484d"], ["Forms", "#2b6cb0"], ["Books", "#2f9e44"], ["Pay", "#12b886"],
  ["Docs", "#1f2937"], ["CRM", "#e8702a"], ["Drive", "#2563eb"],
];

export default function Integrations() {
  return (
    <section className={s.section}>
      <p className={s.badge}>Integrations</p>
      <h2 className={s.title}>
        Connected to the tools <span>you already use.</span>
      </h2>
      <p className={s.sub}>
        Filings, tax, ledger, payroll, mail and documents, connected to one workspace.
      </p>
      <div className={s.stage}>
        <div className={s.grid}>
          {tools.map(([name, color]) => (
            <div key={name} className={s.tile} style={{ color }}>{name}</div>
          ))}
        </div>
      </div>
    </section>
  );
}