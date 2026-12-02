import { Suspense } from "react";
import { SectionSpacer } from "@/components/layout/section-spacer";
import { HeroBanner } from "@/components/hero/hero-banner";
import { ProfileSection } from "@/components/hero/profile-section";
import { AboutSection } from "@/components/sections/about-section";
import { SocialLinks } from "@/components/sections/social-links";
import { VinylPlayer } from "@/components/sections/vinyl-player";
import { TechStack } from "@/components/sections/tech-stack";
import { ProjectsSection } from "@/components/sections/projects-section";
import { LatestWriting } from "@/components/sections/latest-writing";
import {
  GitHubActivity,
  GitHubActivitySkeleton,
} from "@/components/sections/github-activity";
import { SiteInsights } from "@/components/sections/site-insights";
import { ScrolledTooFar } from "@/components/sections/scrolled-too-far";
import { QuoteSection } from "@/components/sections/quote-section";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroBanner />
      <ProfileSection />
      <SectionSpacer />
      <AboutSection />
      <SectionSpacer />
      <SocialLinks />
      <SectionSpacer />
      <VinylPlayer />
      <SectionSpacer />
      <TechStack />
      <SectionSpacer />
      <ProjectsSection />
      <SectionSpacer />
      <LatestWriting />
      <Suspense fallback={<GitHubActivitySkeleton />}>
        <GitHubActivity />
      </Suspense>
      <SectionSpacer />
      <SiteInsights />
      <SectionSpacer />
      <ScrolledTooFar />
      <SectionSpacer size="sm" />
      <QuoteSection />
      <SectionSpacer size="sm" />
    </div>
  );
}
