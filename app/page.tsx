import { Leaf } from "@/components/Leaf";
import { Note } from "@/components/Note";
import { PageGrid } from "@/components/PageGrid";
import { ReplayTarget } from "@/components/ReplayTarget";
import { ThemeToggle } from "@/components/ThemeToggle";
import { U } from "@/components/Underline";
import { Chip } from "@/components/ui/Chip";
import { Row } from "@/components/ui/Row";
import { SectionLabel } from "@/components/ui/SectionLabel";

const links = [
  ["GitHub", "https://github.com/dipesh4036"],
  ["LinkedIn", "https://www.linkedin.com/in/dipesh-sojitra"],
  ["Email", "mailto:dipeshsojitra11@gmail.com"],
] as const;

export default function Home() {
  return (
    <div className="relative min-h-screen pb-10">
      {/* Skip to content link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-chip)] focus:bg-hd focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:text-bg"
      >
        Skip to content
      </a>

      <PageGrid />

      <header>
        <Row
          right={
            <Note
              n="01"
              title="Light switch"
              text="Tap to flip black and white."
              side="right"
              textPlacement="below"
              targetY="50%"
            />
          }
        >
          <nav className="flex items-center justify-between" aria-label="Main">
            <span className="font-serif text-2xl text-hd">dipesh.</span>
            <div className="flex items-center gap-2">
              <Chip href="#about" variant="outline" className="hidden sm:inline-flex">
                About
              </Chip>
              <Chip href="#contact" variant="outline" className="hidden sm:inline-flex">
                Contact
              </Chip>
              <ThemeToggle />
            </div>
          </nav>
        </Row>
      </header>

      <main id="main">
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
          <ReplayTarget id="02" className="flex items-center gap-5">
            <div
              className="grid h-20 w-20 flex-none place-items-center rounded-[var(--radius-avatar)] border border-dashed border-line bg-box font-serif text-3xl text-hd sm:h-24 sm:w-24"
              aria-hidden="true"
            >
              DS
            </div>
            <div className="min-w-0">
              <h1 className="font-serif text-4xl leading-none tracking-tight text-hd sm:text-5xl">
                Dipesh Sojitra
              </h1>
              <p className="mt-2 text-dim">Software Developer · Ahmedabad, India</p>
            </div>
          </ReplayTarget>
        </Row>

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

        <section id="contact" aria-labelledby="contact-h">
          <Row>
            <SectionLabel id="contact-h">Contact</SectionLabel>
            <ul className="flex flex-wrap gap-2">
              {links.map(([name, href]) => (
                <li key={name}>
                  <Chip href={href} variant="outline" rel="me">
                    {name} ↗
                  </Chip>
                </li>
              ))}
            </ul>
          </Row>
        </section>
      </main>
    </div>
  );
}
