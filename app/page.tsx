"use client";

import { Leaf } from "@/components/Leaf";
import { Note, triggerNoteReplay } from "@/components/Note";
import { PageGrid } from "@/components/PageGrid";
import { ThemeToggle } from "@/components/ThemeToggle";
import { U } from "@/components/Underline";
import { cn } from "@/lib/utils";

const links = [
  ["GitHub", "https://github.com/dipesh4036"],
  ["LinkedIn", "https://www.linkedin.com/in/dipesh-sojitra"],
  ["Email", "mailto:dipeshsojitra11@gmail.com"],
] as const;

function Row({
  left,
  right,
  children,
  border = true,
  align = "center",
}: {
  left?: React.ReactNode;
  right?: React.ReactNode;
  children: React.ReactNode;
  border?: boolean;
  align?: "center" | "start";
}) {
  return (
    <div className={cn("relative w-full", border && "border-b border-dashed border-line")}>
      {/* 4px dots where horizontal line meets the two vertical edge lines */}
      {border && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-[800px]"
          aria-hidden="true"
        >
          <span className="absolute -bottom-[2px] -left-[2px] h-1 w-1 rounded-full bg-dim" />
          <span className="absolute -bottom-[2px] -right-[2px] h-1 w-1 rounded-full bg-dim" />
        </div>
      )}
      <div className="relative z-10 mx-auto w-full lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,800px)_minmax(0,1fr)] lg:gap-6">
        <div
          className={cn(
            "relative flex w-full justify-end",
            align === "center" ? "items-center" : "items-start pt-12"
          )}
        >
          {left}
        </div>
        <div className="p-5 sm:p-6">{children}</div>
        <div
          className={cn(
            "relative flex w-full justify-start",
            align === "center" ? "items-center" : "items-start pt-12"
          )}
        >
          {right}
        </div>
      </div>
    </div>
  );
}

const label = "mb-3 border-t-2 border-hd pt-2 font-mono text-[11px] uppercase tracking-[.08em] text-dim";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden pb-10">
      <PageGrid />

      <header>
        <Row right={<Note n="01" title="Light switch" text="Tap to flip black and white." side="right" />}>
          <nav className="flex items-center justify-between" aria-label="Main">
            <span className="font-serif text-2xl text-hd">dipesh.</span>
            <div className="flex items-center gap-2 font-mono text-xs">
              <a href="#about" className="hidden rounded-md border border-line px-3 py-1.5 sm:block">About</a>
              <a href="#contact" className="hidden rounded-md border border-line px-3 py-1.5 sm:block">Contact</a>
              <ThemeToggle />
            </div>
          </nav>
        </Row>
      </header>

      <main>
        <Row left={<Note n="02" title="Say hi" text="Name, role and where I'm based." />}>
          <div
            className="flex items-center gap-5"
            onMouseEnter={() => triggerNoteReplay("02")}
            onFocusCapture={() => triggerNoteReplay("02")}
          >
            <div className="grid h-20 w-20 flex-none place-items-center rounded-2xl border border-dashed border-line bg-hd/5 font-serif text-3xl text-hd sm:h-24 sm:w-24" aria-hidden="true">DS</div>
            <div className="min-w-0">
              <h1 className="font-serif text-4xl leading-none tracking-tight text-hd sm:text-5xl">Dipesh Sojitra</h1>
              <p className="mt-2 text-dim">Software Developer · Ahmedabad, India</p>
            </div>
          </div>
        </Row>

        <section id="about" aria-labelledby="about-h">
          <Row left={<Note n="03" title="Key words" text="Underlined skills, picture on the right." />} align="start">
            <h2 id="about-h" className={label}>About</h2>
            <div className="flex flex-col gap-6 md:flex-row md:items-center">
              <div
                className="flex-1 space-y-3"
                onMouseEnter={() => triggerNoteReplay("03")}
                onFocusCapture={() => triggerNoteReplay("03")}
              >
                <p className="font-serif text-xl leading-relaxed text-hd sm:text-2xl sm:leading-9">
                  I&apos;m a <U>Software Developer</U> who turns ideas into fast, reliable web products, from the database to the details you feel when you use them.
                </p>
                <p className="leading-8">
                  I build with <U>React</U>, <U>Next.js</U> and <U>Node.js</U>, with <U>PostgreSQL</U> behind it. Currently at Qurious Click, a digital agency in Ahmedabad, and on the side building Swing, a dashboard for my personal use.
                </p>
                <a href="#contact" className="inline-block rounded-md bg-hd px-4 py-2 font-mono text-xs text-bg">Get in touch</a>
              </div>
              <Leaf className="mx-auto h-44 w-auto flex-none md:h-56" />
            </div>
          </Row>
        </section>

        <section id="contact" aria-labelledby="contact-h">
          <Row>
            <h2 id="contact-h" className={label}>Contact</h2>
            <ul className="flex flex-wrap gap-2 font-mono text-xs">
              {links.map(([name, href]) => (
                <li key={name}><a href={href} rel="me noopener" className="block rounded-md border border-line px-3 py-1.5 text-hd hover:bg-hd hover:text-bg">{name} ↗</a></li>
              ))}
            </ul>
          </Row>
        </section>
      </main>
    </div>
  );
}
