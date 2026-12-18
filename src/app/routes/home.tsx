import { ContactLinks, Hero, HighlightList, profile } from '@/features/profile';
import { ButtonLink } from '@/shared/ui/atoms/ButtonLink';
import { Container } from '@/shared/ui/atoms/Container';
import { Stack } from '@/shared/ui/atoms/Stack';

export default function Home() {
  return (
    <Container>
      <Stack>
        <Hero
          name={profile.name}
          title={profile.title}
          location={profile.location}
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
          <HighlightList highlights={profile.highlights} />
        </section>

        <section>
          <h2>Contact</h2>
          <ContactLinks email={profile.email} linkedinUrl={profile.linkedinUrl} />
        </section>
      </Stack>
    </Container>
  );
}
