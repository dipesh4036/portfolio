import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { HeroBanner } from "@/components/hero/hero-banner";
import { ProfileSection } from "@/components/hero/profile-section";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroBanner />
      <ProfileSection />
      <Container className="flex flex-1 flex-col p-0 md:p-0">
        <GridBorder className="flex-1 px-[var(--padding-mobile)] md:px-[var(--padding-desktop)]" />
      </Container>
    </div>
  );
}
