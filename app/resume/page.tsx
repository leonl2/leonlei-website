import type { Metadata } from "next";
import Link from "next/link";
import { resume, type Bullet } from "@/content/resume";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Resume · Leon Lei",
  description: "Resume of Leon Lei, software engineer.",
};

function BulletText({ b }: { b: Bullet }) {
  return (
    <li>
      {b.label && <strong>{b.label}: </strong>}
      {b.text}
    </li>
  );
}

export default function ResumePage() {
  return (
    <div className={styles.shell}>
      <div className={styles.toolbar}>
        <Link href="/">← leonlei.com</Link>
        <a href="/resume.pdf" download>
          Download PDF
        </a>
      </div>

      <article className={styles.page}>
        <header className={styles.header}>
          <h1>{resume.name}</h1>
          <p className={styles.contact}>
            {resume.contact.map((c, i) => (
              <span key={c.href}>
                {i > 0 && <span className={styles.sep}>|</span>}
                <a href={c.href}>{c.label}</a>
              </span>
            ))}
          </p>
          <p className={styles.summary}>{resume.summary}</p>
        </header>

        <section>
          <h2>Experience</h2>
          {resume.experience.map((role) => (
            <div key={role.title + role.period} className={styles.role}>
              <div className={styles.roleHead}>
                <h3>{role.title}</h3>
                <span className={styles.period}>{role.period}</span>
              </div>
              <p className={styles.org}>
                {role.org} | {role.location}
              </p>
              <ul>
                {role.bullets.map((b) => (
                  <BulletText key={b.text} b={b} />
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          <div className={styles.roleHead}>
            <h3>
              {resume.education.school}: {resume.education.degree}
            </h3>
            <span className={styles.period}>{resume.education.period}</span>
          </div>
          <p>{resume.education.honors}</p>
          <p>
            <strong>Coursework: </strong>
            {resume.education.coursework}
          </p>
        </section>

        <section>
          <h2>Technical Skills</h2>
          {resume.skills.map((s) => (
            <p key={s.label}>
              <strong>{s.label}: </strong>
              {s.text}
            </p>
          ))}
        </section>

        <section>
          <h2>Selected Projects &amp; Research</h2>
          <ul>
            {resume.projects.map((p) => (
              <BulletText key={p.label} b={p} />
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
