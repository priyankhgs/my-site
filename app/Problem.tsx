"use client";

import { useEffect, useState } from "react";
import s from "./Problem.module.css";

const tools = [["🏛️", "Tax portal"], ["🗂️", "Registry"], ["📒", "Ledger"], ["💸", "Payroll"], ["📧", "Email"]];
const points = [
  ["✉", "A tax letter opened days too late, and the penalty after it."],
  ["📅", "An annual return that quietly slips past its deadline."],
  ["🧾", "Hours of real work that never reach an invoice."],
];
const alerts = [
  ["Tax office letter", "Unread · 4 days"],
  ["Annual return", "Overdue"],
  ["3.5 hrs of work", "Never invoiced"],
  ["Payroll return", "Due tomorrow"],
  ["Client reply", "3 days waiting"],
];

export default function Problem() {
  const [active, setActive] = useState(3);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % tools.length), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className={s.section}>
      <div>
        <p className={s.badge}>The problem</p>
        <h2 className={s.title}>One client. Five logins.<span>Nothing joined up.</span></h2>
        <p className={s.text}>
          Filings, tax, ledger, payroll, a client email. You are the only thing
          connecting them, and that is where work starts to slip.
        </p>
        {points.map(([icon, text]) => (
          <p key={text} className={s.point}><i>{icon}</i>{text}</p>
        ))}
        <p className={s.text}>There is a calmer way to run a practice.</p>
      </div>

      <div className={s.panel}>
        <div className={s.head}><span>One client</span><b>5 logins</b></div>
        <div className={s.tools}>
          {tools.map(([icon, name], i) => (
            <div key={name} className={`${s.tool} ${i === active ? s.on : ""}`}>
              <i>{icon}</i>{name}
            </div>
          ))}
        </div>
        <p className={s.warn}>ⓘ While you switch tabs</p>
        {alerts.map(([name, status], i) => (
          <div key={name} className={`${s.row} ${i === active ? s.hot : ""}`}>
            <span>{name}</span><small>{status}</small>
          </div>
        ))}
      </div>
    </section>
  );
}