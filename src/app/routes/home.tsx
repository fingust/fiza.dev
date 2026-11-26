import { Hero, profile } from '@/features/profile';
import { ButtonLink } from '@/shared/ui/atoms/ButtonLink';
import { Container } from '@/shared/ui/atoms/Container';

export default function Home() {
  return (
    <Container>
      <Hero
        actions={
          <>
            <ButtonLink to="/cv">Read CV</ButtonLink>
            <ButtonLink to="/projects" variant="secondary">
              View projects
            </ButtonLink>
          </>
        }
      />

      <section>
        <h2>About</h2>
        <p>{profile.personalIntro}</p>
      </section>

      <section>
        <h2>Highlights</h2>
        <ul>
          {profile.highlights.map((highlight) => (
            <li key={highlight.label}>
              <strong>{highlight.value}</strong> {highlight.label}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Contact</h2>
        <ul>
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={profile.linkedinUrl}>LinkedIn</a>
          </li>
        </ul>
      </section>
    </Container>
  );
}
