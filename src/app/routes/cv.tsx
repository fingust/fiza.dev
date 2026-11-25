import { ExperienceEntry, education, jobs } from '@/features/experience';
import { pageMeta, profile } from '@/features/profile';
import { competencies, skillGroups, softSkills } from '@/features/skills';
import { Container } from '@/shared/ui/atoms/Container';
import { TagList } from '@/shared/ui/molecules/TagList';
import { Timeline } from '@/shared/ui/molecules/Timeline';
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
            <TagList items={group.items} />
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
        <Timeline
          entries={jobs.map((job) => ({
            key: `${job.company}-${job.start}`,
            content: (
              <ExperienceEntry
                title={job.role}
                subtitle={job.company}
                aside={`${job.start} – ${job.end}`}
              >
                <ul>
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </ExperienceEntry>
            ),
          }))}
        />
      </section>

      <section>
        <h2>Education</h2>
        <Timeline
          entries={education.map((entry) => ({
            key: entry.qualification,
            content: (
              <ExperienceEntry
                title={entry.qualification}
                subtitle={
                  entry.url ? <a href={entry.url}>{entry.institution}</a> : entry.institution
                }
                aside={`${entry.start} – ${entry.end}`}
              />
            ),
          }))}
        />
      </section>
    </Container>
  );
}
