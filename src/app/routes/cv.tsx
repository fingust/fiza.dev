import { Download } from 'lucide-react';
import { ExperienceEntry, education, jobs } from '@/features/experience';
import { pageMeta, profile } from '@/features/profile';
import {
  CompetencyList,
  competencies,
  SkillGroupList,
  skillGroups,
  SoftSkillList,
  softSkills,
} from '@/features/skills';
import { ButtonLink } from '@/shared/ui/atoms/ButtonLink';
import { Container } from '@/shared/ui/atoms/Container';
import { Stack } from '@/shared/ui/atoms/Stack';
import { LabelledList } from '@/shared/ui/molecules/LabelledList';
import { PageHeader } from '@/shared/ui/molecules/PageHeader';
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
      <Stack>
        <PageHeader
          title="CV"
          actions={
            <ButtonLink to="/zan-fingust-cv.pdf" reloadDocument download>
              <Download aria-hidden="true" />
              Download PDF
            </ButtonLink>
          }
        />

        <section>
          <h2>Profile</h2>
          <p>{profile.professionalSummary}</p>
        </section>

        <section>
          <h2>Technical skills</h2>
          <SkillGroupList groups={skillGroups} />
        </section>

        <section>
          <h2>Professional competencies</h2>
          <CompetencyList competencies={competencies} />
        </section>

        <section>
          <h2>Soft skills</h2>
          <SoftSkillList skills={softSkills} />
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

        <section>
          <h2>Additional information</h2>
          <LabelledList
            items={profile.additionalInfo.map((info) => ({
              label: info.label,
              content: info.value,
            }))}
          />
        </section>
      </Stack>
    </Container>
  );
}
