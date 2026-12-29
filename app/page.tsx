import s from "./page.module.css";
import Integrations from "./Integrations";
import Problem from "./Problem";
import Feature from "./Feature";
const chips = [
  ["✉", "AI client emails", s.c1],
  ["％", "Tax forms prefilled", s.c2],
  ["▤", "Company filings", s.c3],
  ["◷", "Deadlines, auto-repeat", s.c4],
];

export default function Home() {
  return (
    <>
      <main className={s.page}>
        <section className={s.hero}>
          <p className={s.badge}>🏆 Built for growing accounting firms</p>
          <h1 className={s.title}>
            Bring your whole practice<br />into <span>one shared workspace</span>
          </h1>
          <p className={s.sub}>
            Practice management, tax and compliance in one place, connected to the
            tools your team already uses. One login, and nothing slips.
          </p>
          <div className={s.cta}>
            <a href="#" className={`${s.btn} ${s.primary}`}>Book a demo</a>
            <a href="#" className={`${s.btn} ${s.outline}`}>Start for free →</a>
          </div>
          <p className={s.checks}>✓ 30-day free trial · No setup fees · Cancel anytime</p>
          <div className={s.trust}>
            <div className={s.avatars}>
              {["AK", "RS", "MP", "JD", "NV"].map((a) => <i key={a}>{a}</i>)}
            </div>
            <span>Trusted by <b>150+</b> firms managing <b>10,000+</b> entities (demo data)</span>
          </div>

          <div className={s.dash}>
            <div className={s.top}><b>◆</b><em /><em /><u /></div>
            <aside className={s.side}>
              {["▦", "👥", "💼", "◷", "▭", "📊"].map((i) => <span key={i}>{i}</span>)}
            </aside>
            <div className={s.grid}>
              {Array.from({ length: 9 }, (_, i) => (
                <div key={i} className={s.card}><em /><em /><em /></div>
              ))}
              <button className={s.tour}>✦ Take a tour</button>
              {chips.map(([icon, text, pos]) => (
                <div key={text} className={`${s.chip} ${pos}`}><i>{icon}</i>{text}</div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Integrations />
      <Problem />
      <Feature />
    </>
  );
}