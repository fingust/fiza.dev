import { Link } from 'react-router';
import { profile } from '@/features/profile';
import { Container } from '@/shared/ui/atoms/Container';

export default function Home() {
  return (
    <Container>
      <section>
        <h1>{profile.name}</h1>
        <p>
          {profile.title} · {profile.location}
        </p>
        <p>
          <Link to="/projects">View projects</Link> · <Link to="/cv">Read CV</Link>
        </p>
      </section>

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
