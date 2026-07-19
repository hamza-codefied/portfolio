import { Bio } from '../components/about/Bio';
import { EducationSection } from '../components/about/EducationSection';
import { TechnicalSkills } from '../components/about/TechnicalSkills';
import { PageHero } from '../components/ui/PageHero';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Me"
        title={
          <>
            The engineer behind
            <br />
            the <span className="text-gradient-gold">pixels.</span>
          </>
        }
      />

      <Bio />
      <TechnicalSkills />
      <EducationSection />
    </>
  );
}
