import { CtaSection } from '../components/home/CtaSection';
import { FeaturedProjects } from '../components/home/FeaturedProjects';
import { Hero } from '../components/home/Hero';
import { SkillsShowcase } from '../components/home/SkillsShowcase';
import { StatsRow } from '../components/home/StatsRow';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsRow />
      <SkillsShowcase />
      <FeaturedProjects />
      <CtaSection />
    </>
  );
}
