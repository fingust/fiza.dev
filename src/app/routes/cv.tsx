import { education, jobs } from '@/features/experience';
import { pageMeta, profile } from '@/features/profile';
import { competencies, skillGroups, softSkills } from '@/features/skills';
import { Container } from '@/shared/ui/atoms/Container';
import type { Route } from './+types/cv';

export const meta: Route.MetaFunction = () =>
  pageMeta({
    section: 'CV',
    description: `CV of ${profile.name}: experience, skills and education.`,
  });

export default function Cv() {
  return (
    <Container>
      <h1>CV</h1>

      <section>
        <h2>Profile</h2>
        <p>{profile.professionalSummary}</p>
      </section>

      <section>
        <h2>Technical skills</h2>
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Professional competencies</h2>
        <ul>
          {competencies.map((competency) => (
            <li key={competency}>{competency}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Soft skills</h2>
        <dl>
          {softSkills.map((skill) => (
            <div key={skill.label}>
              <dt>
                <b>{skill.label}</b>
              </dt>
              <dd>{skill.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Employment history</h2>
        {jobs.map((job) => (
          <article key={`${job.company}-${job.start}`}>
            <h3>{job.role}</h3>
            <p>
              {job.company} · {job.start} – {job.end}
            </p>
            <ul>
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {education.map((entry) => (
          <article key={entry.qualification}>
            <h3>{entry.qualification}</h3>
            <p>
              {entry.url ? <a href={entry.url}>{entry.institution}</a> : entry.institution} ·{' '}
              {entry.start} – {entry.end}
            </p>
          </article>
        ))}
      </section>
    </Container>
  );
}
