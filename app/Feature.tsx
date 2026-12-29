import Image from "next/image";
import s from "./Feature.module.css";

export default function Feature() {
  return (
    <section className={s.section}>
   <Image
  src="/images/character.webp"
  alt="Man waving and holding a tablet"
  width={600}
  height={900}
  className={s.image}
/>
      <div>
        <p className={s.badge}>Workspace</p>
        <h2 className={s.title}>Every client, on one screens.</h2>
        <p className={s.text}>
          See deadlines, documents and messages together, so your team knows what to do next.
        </p>
        <ul className={s.list}>
          <li>✓ Deadlines tracked automatically</li>
          <li>✓ Documents stored with each client</li>
          <li>✓ Tasks shared across the team</li>
        </ul>
        <a href="#" className={s.button}>Book a demo</a>
      </div>
    </section>
  );
}
