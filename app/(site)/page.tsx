import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Banner } from "@/components/Banner";
import { Note } from "@/components/Note";
import { ReplayTarget } from "@/components/ReplayTarget";
import { U } from "@/components/Underline";
import { Leaf } from "@/components/Leaf";
import { VisitTracker } from "@/components/VisitTracker";
import { MusicPlayer } from "@/components/MusicPlayer";
import { TechStack } from "@/components/TechStack";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { GithubGraph } from "@/components/GithubGraph";
import { LatestWriting } from "@/components/LatestWriting";
import { Row } from "@/components/ui/Row";
import { Chip } from "@/components/ui/Chip";
import { HatchDivider } from "@/components/ui/HatchDivider";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function HomePage() {
  return (
    <>
      {/* 2. Banner */}
      <Row>
        <Banner />
      </Row>

      {/* 3. Profile row */}
      <Row
        left={
          <Note
            n="02"
            title="Say hi"
            text="Name, role and where I'm based."
            side="left"
            targetY="50%"
          />
        }
      >
        <ReplayTarget
          id="02"
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-5">
            {siteConfig.avatar ? (
              <Image
                src={siteConfig.avatar}
                alt={siteConfig.name}
                width={96}
                height={96}
                priority
                className="h-20 w-20 flex-none rounded-[var(--radius-avatar)] border border-line object-cover sm:h-24 sm:w-24"
              />
            ) : (
              <div
                className="grid h-20 w-20 flex-none place-items-center rounded-[var(--radius-avatar)] border border-dashed border-line bg-box font-serif text-3xl text-hd sm:h-24 sm:w-24"
                aria-hidden="true"
              >
                DS
              </div>
            )}
            <div className="min-w-0">
              <h1 className="font-serif text-4xl leading-none tracking-tight text-hd sm:text-5xl">
                {siteConfig.name}
              </h1>
              <p className="mt-2 text-dim">
                {siteConfig.role} · {siteConfig.location}
              </p>
            </div>
          </div>

          <VisitTracker />
        </ReplayTarget>
      </Row>

      {/* 4. About */}
      <section id="about" aria-labelledby="about-h">
        <Row
          left={
            <Note
              n="03"
              title="Key words"
              text="Underlined skills, picture on the right."
              side="left"
              targetY="40px"
              textPlacement="above"
            />
          }
        >
          <SectionLabel id="about-h">About</SectionLabel>
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <ReplayTarget id="03" className="flex-1 space-y-3">
              <p className="font-serif text-xl leading-snug text-hd sm:text-2xl text-balance">
                I&apos;m a <U>Software Developer</U> who turns ideas into fast, reliable web products, from the database to the details you feel when you use them.
              </p>
              <p className="max-w-[62ch] leading-7 text-pretty">
                I build with <U>React</U>, <U>Next.js</U> and <U>Node.js</U>, with <U>PostgreSQL</U> behind it. Currently at Qurious Click, a digital agency in Ahmedabad, and on the side building Swing, a dashboard for my personal use.
              </p>
              <Chip href="#contact" variant="filled">
                Get in touch
              </Chip>
            </ReplayTarget>
            <Leaf className="mx-auto h-44 w-auto flex-none md:h-56" />
          </div>
        </Row>
      </section>

      {/* 5. Contact chips */}
      <section id="contact" aria-labelledby="contact-h">
        <Row>
          <SectionLabel id="contact-h">Contact</SectionLabel>
          <ul className="flex flex-wrap gap-2">
            {siteConfig.links.map((link) => (
              <li key={link.name}>
                <Chip href={link.href} variant="outline" rel="me">
                  {link.name} ↗
                </Chip>
              </li>
            ))}
          </ul>
        </Row>
      </section>

      {/* 6. Now playing */}
      <MusicPlayer />

      {/* 7. Hatch Divider */}
      <Row border={false}>
        <HatchDivider />
      </Row>

      {/* 8. Tech stack */}
      <TechStack />

      {/* 9. Projects */}
      <Projects />

      {/* 10. Hatch Divider, then Experience */}
      <Row border={false}>
        <HatchDivider />
      </Row>
      <Experience />

      {/* 11. GitHub activity */}
      <GithubGraph />

      {/* 12. Latest writing */}
      <LatestWriting />
    </>
  );
}
