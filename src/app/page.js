import PhotoStrip from "@/components/PhotoStrip";
import ToolStrip from "@/components/ToolStrip";
import localFont from "next/font/local";
import { Github, Linkedin, Mail } from "lucide-react";
import NowPlaying from "@/components/NowPlaying";
import ScheduleDemo from "@/components/ScheduleDemo";
import { interests, listeningPick, monthlyNotes } from "@/content/journal";
import { profile } from "@/content/profile";
import { experiences, projects } from "@/content/work";
import styles from "./home.module.css";

export const metadata = {
  title: "Sameep Shah · Software Engineer",
  description: "Selected software engineering work and monthly notes from Sameep Shah.",
};

const displayFont = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const monthLabel = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatMonth(month) {
  return monthLabel.format(new Date(`${month}-01T00:00:00Z`));
}

function ProjectLinks({ project }) {
  return (
    <div className={styles.links}>
      {project.demo ? <a href={project.demo}>Live demo</a> : null}
      {project.github ? <a href={project.github}>Source code</a> : null}
    </div>
  );
}

function Experience({ experience, open }) {
  return (
    <details id={experience.id} className={styles.experience} open={open}>
      <summary>
        <div>
          <h3>{experience.role}</h3>
          <p>{experience.company}</p>
        </div>
        <span className={styles.meta}>{experience.period}</span>
        <span className={styles.toggle} aria-hidden="true" />
      </summary>
      <div className={styles.experienceDetail}>
        <ul>
          {experience.description.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {experience.links?.map(({ name, url }) => <a key={url} href={url}>{name}</a>)}
      </div>
    </details>
  );
}

function JournalItems({ entry, heading: Heading }) {
  return (
    <div className={styles.journalItems}>
      {entry.items.map(({ label, title, url, note }) => (
        <article key={`${label}-${title}`}>
          <p className={styles.meta}>{label}</p>
          <div>
            <Heading>{url ? <a href={url}>{title}</a> : title}</Heading>
            {note ? <p>{note}</p> : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  const [latest, ...archive] = monthlyNotes.toSorted((a, b) => b.month.localeCompare(a.month));
  const [firstName, ...lastName] = profile.name.split(" ");
  const currentRole = profile.currentRole;
  const priorRoles = experiences.slice(0, 3);
  const featuredRoles = currentRole
    ? [
        {
          id: currentRole.id,
          role: currentRole.title,
          company: currentRole.company,
          period: `${formatMonth(currentRole.start)} – Present`,
          description: currentRole.highlights,
        },
        ...priorRoles.filter(({ company, role }) => company !== currentRole.company || role !== currentRole.title),
      ]
    : priorRoles;

  return (
    <div className={`${styles.site} ${displayFont.variable}`}>
      <a href="#main" className={styles.skipLink}>Skip to content</a>
      <header className={styles.header}>
        <div className={styles.container}>
          <a href="#home" className={styles.wordmark} aria-label="Sameep Shah, home">ss<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#experience">Experience</a>
            <a href="#journal">Journal</a>
            <a className={styles.resumeLink} href={profile.resume}>Résumé</a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="home" className={styles.hero} aria-labelledby="name">
          <div className={`${styles.heroLayout} ${styles.container}`}>
            <div className={styles.heroCopy}>
              <p className={styles.role}>{currentRole ? `${currentRole.title} at ${currentRole.company}` : profile.title}</p>
              <h1 id="name">{firstName}{lastName.length ? <> <span>{lastName.join(" ")}</span></> : null}</h1>
              <p className={styles.intro}>{profile.intro}</p>
              <nav className={styles.heroLinks} aria-label="Profiles and contact">
                <a className={styles.primaryLink} href={profile.github}><Github aria-hidden="true" size={17} /> GitHub</a>
                <a href={profile.linkedin}><Linkedin aria-hidden="true" size={17} /> LinkedIn</a>
                <a href={`mailto:${profile.email}`}><Mail aria-hidden="true" size={17} /> Email</a>
              </nav>
            </div>
            <PhotoStrip />
          </div>
        </section>

        <section id="projects" className={`${styles.section} ${styles.container}`} aria-labelledby="work-heading">
          <div className={styles.sectionHeading}>
            <h2 id="work-heading">Work</h2>
            <a href={profile.github}>GitHub</a>
          </div>
          <div className={styles.sectionBody}>
            {projects.filter(({ category }) => category).map((project) => (
              <article key={project.title} id={project.id} className={styles.project}>
                <div>
                  <p className={styles.meta}>{project.category}</p>
                  <h3>{project.title}</h3>
                </div>
                <div>
                  <p>{project.description}</p>
                  {project.id !== "tes" ? <ProjectLinks project={project} /> : null}
                </div>
                {project.id === "tes" ? <ScheduleDemo source={project.github} /> : null}
              </article>
            ))}
            <details className={styles.disclosure}>
              <summary>More projects <span className={styles.toggle} aria-hidden="true" /></summary>
              <div className={styles.projectArchive}>
                {projects.filter(({ category }) => !category).map((project) => (
                  <article key={project.title}>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ProjectLinks project={project} />
                  </article>
                ))}
              </div>
            </details>
          </div>
        </section>

        <section id="experience" className={`${styles.section} ${styles.container}`} aria-labelledby="experience-heading">
          <div className={styles.sectionHeading}>
            <h2 id="experience-heading">Experience</h2>
            <a href={profile.resume}>Full résumé</a>
            <ToolStrip roles={featuredRoles.map(({ id, role, company }) => ({ id, role, company }))} />
          </div>
          <div className={styles.sectionBody}>
            {featuredRoles.map((experience, index) => (
              <Experience key={`${experience.company}-${experience.role}`} experience={experience} open={index === 0} />
            ))}
            <details className={styles.disclosure}>
              <summary>Earlier experience & leadership <span className={styles.toggle} aria-hidden="true" /></summary>
              <div className={styles.earlierRoles}>
                {experiences.slice(3).map((experience) => (
                  <Experience key={`${experience.company}-${experience.role}`} experience={experience} />
                ))}
              </div>
            </details>
          </div>
        </section>

        <section id="journal" className={styles.journal} aria-labelledby="journal-heading">
          <div className={`${styles.section} ${styles.container}`}>
            <div className={styles.sectionHeading}>
              <h2 id="journal-heading">Journal</h2>
              <p>Things I’m trying, what I’m reading, and what stayed with me.</p>
              <div className={styles.interests}>
                <h3>Outside work</h3>
                <ul>{interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
              </div>
              <NowPlaying fallback={listeningPick} />
            </div>
            <div className={styles.sectionBody}>
              {latest ? (
                <article className={styles.latest}>
                  <time className={styles.meta} dateTime={latest.month}>{formatMonth(latest.month)}</time>
                  <h3>{latest.title}</h3>
                  {latest.intro ? <p className={styles.journalIntro}>{latest.intro}</p> : null}
                  <JournalItems entry={latest} heading="h4" />
                </article>
              ) : (
                <div className={styles.journalEmpty}>
                  <p>First monthly entry coming soon.</p>
                </div>
              )}
              {archive.map((entry) => (
                <details key={entry.month} className={styles.disclosure}>
                  <summary>
                    <span><time className={styles.meta} dateTime={entry.month}>{formatMonth(entry.month)}</time>{entry.title}</span>
                    <span className={styles.toggle} aria-hidden="true" />
                  </summary>
                  {entry.intro ? <p className={styles.journalIntro}>{entry.intro}</p> : null}
                  <JournalItems entry={entry} heading="h3" />
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className={styles.footer}>
        <div className={styles.container}>
          <div>
            <h2>Get in touch</h2>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <div className={styles.links}>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
