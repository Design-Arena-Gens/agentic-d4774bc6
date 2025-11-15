import Link from "next/link";
import ScrollReveal from "@/components/scroll-reveal";

export default function Home() {
  const labs = [
    {
      name: "Chromatic Shockwaves",
      badge: "01",
      copy:
        "A typographic playground that vibrates between order and chaos with asymmetric rhythm and brutal gradients.",
    },
    {
      name: "Tactile Sonics",
      badge: "02",
      copy:
        "Sound converted to geometric pulses; scroll to conduct the orchestra of blocks, edges, and neon shadows.",
    },
    {
      name: "Primitive Futures",
      badge: "03",
      copy:
        "Industrial grit fused with candy-coated optimism. Texture overload meets surgical layout discipline.",
    },
  ];

  const manifesto = [
    {
      tag: "Phase ∆1",
      title: "Unlearn polish",
      text: "Abandon perfect gradients; doodle with rectangles, raw noise, and sincere drop-shadows that refuse to behave.",
    },
    {
      tag: "Phase ∆2",
      title: "Distort storytelling",
      text: "Narratives become stacked blocks. Every scroll snaps the spine and rebuilds it with louder typography.",
    },
    {
      tag: "Phase ∆3",
      title: "Celebrate glitches",
      text: "Saturation spikes, outlines stutter, and accessibility becomes a punk manifesto in living color.",
    },
  ];

  const palette = [
    { code: "#FF1178", label: "Synth Magenta" },
    { code: "#7CFF01", label: "Phosphor Lime" },
    { code: "#02F3F9", label: "Frozen Cyan" },
    { code: "#FFEA00", label: "Broadcast Yellow" },
    { code: "#16161D", label: "Midnight Vinyl" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--canvas)] text-[var(--ink)]">
      <div className="fixed inset-0 -z-10 opacity-80">
        <div className="absolute inset-0 bg-noise mix-blend-soft-light" />
        <div className="absolute inset-0 grid-background" />
        <div className="absolute -left-32 top-20 h-72 w-72 rotate-12 animate-float-slow rounded-[3rem] border-[6px] border-black bg-[var(--pop-1)] shadow-neobrutal" />
        <div className="absolute -right-40 bottom-10 h-96 w-64 -rotate-6 animate-float-fast rounded-[3rem] border-[6px] border-black bg-[var(--pop-2)] shadow-neobrutal" />
      </div>

      <header className="sticky top-0 z-40 flex w-full items-center justify-between border-b-[6px] border-black bg-[var(--canvas)]/90 px-6 py-4 backdrop-blur">
        <span className="flex items-center gap-2 text-xl font-black uppercase tracking-[0.3em]">
          <span className="grid h-9 w-9 place-items-center rounded-full border-[4px] border-black bg-[var(--pop-3)] text-sm shadow-neobrutal">
            ⚡
          </span>
          dorksense
        </span>
        <nav className="hidden gap-3 text-sm font-semibold uppercase md:flex">
          <a className="nav-chip" href="#gallery">
            Gallery
          </a>
          <a className="nav-chip" href="#spectrum">
            Spectrum
          </a>
          <a className="nav-chip" href="#manifest">
            Manifesto
          </a>
          <a className="nav-chip" href="#contact">
            Ping
          </a>
        </nav>
      </header>

      <main className="relative z-10 flex flex-col gap-36">
        <section
          id="gallery"
          className="mx-auto flex min-h-[90vh] w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 sm:px-10 lg:px-20"
        >
          <ScrollReveal delay={60} className="max-w-3xl">
            <p className="inline-flex items-center gap-3 rounded-full border-[5px] border-black bg-[var(--pop-2)] px-5 py-2 text-xs font-black uppercase tracking-[0.3em] shadow-neobrutal">
              <span className="h-2 w-10 bg-black" />
              New drop
            </p>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <h1 className="text-balance text-5xl font-black uppercase leading-[0.85] tracking-[0.1em] text-[var(--ink)] sm:text-6xl lg:text-7xl">
              dorksense is a neobrutalist playground for bold brains and loud
              pixels.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200} className="max-w-2xl">
            <p className="text-pretty text-lg font-medium leading-relaxed text-[var(--muted-ink)] sm:text-xl">
              Smash symmetry. Stack impossible colors. Craft digital totems
              that hum with analog static. Scroll to trigger the lab doors and
              experiment with rhythm, friction, and candy-coated defiance.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={260}>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#manifest"
                className="inline-flex items-center gap-3 rounded-full border-[5px] border-black bg-[var(--pop-1)] px-8 py-4 text-lg font-bold uppercase tracking-[0.2em] shadow-neobrutal transition-transform hover:-translate-y-1"
              >
                enter the lab →
              </Link>
              <span className="inline-flex items-center gap-3 rounded-full border-[5px] border-black bg-white px-6 py-3 text-xs font-semibold uppercase tracking-widest shadow-neobrutal">
                scroll softly, react loudly
              </span>
            </div>
          </ScrollReveal>
        </section>

        <section
          aria-labelledby="labs-title"
          className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 sm:px-10 lg:px-20"
        >
          <ScrollReveal delay={80}>
            <h2
              id="labs-title"
              className="inline-flex items-center gap-3 rounded-full border-[5px] border-black bg-[var(--pop-4)] px-6 py-3 text-sm font-black uppercase tracking-[0.3em] shadow-neobrutal"
            >
              Experiments queue
            </h2>
          </ScrollReveal>
          <div className="grid gap-6 lg:grid-cols-3">
            {labs.map((lab, idx) => (
              <ScrollReveal key={lab.name} delay={idx * 120}>
                <article className="flex h-full flex-col justify-between gap-6 rounded-[3rem] border-[6px] border-black bg-[var(--card)] p-10 shadow-neobrutal">
                  <span className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.4em]">
                    <span className="grid h-10 w-10 place-items-center rounded-full border-[4px] border-black bg-white shadow-neobrutal-sm">
                      {lab.badge}
                    </span>
                    module
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-[0.1em]">
                    {lab.name}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-[var(--muted-ink)]">
                    {lab.copy}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.35em]">
                    <span>Swipe to disrupt</span>
                    <span>⇲</span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section
          id="spectrum"
          className="relative mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-20"
        >
          <ScrollReveal delay={100}>
            <div className="rounded-[3rem] border-[6px] border-black bg-[var(--canvas)] shadow-neobrutal">
              <div className="grid gap-0 overflow-hidden rounded-[2.6rem] border-[6px] border-black">
                {palette.map((tone, idx) => (
                  <div
                    key={tone.code}
                    className="flex flex-col items-start justify-between gap-6 px-8 py-12 text-left sm:flex-row sm:items-center sm:px-16"
                    style={{ backgroundColor: tone.code }}
                  >
                    <span className="rounded-full border-[4px] border-black bg-white px-5 py-2 text-xs font-black uppercase tracking-[0.3em] shadow-neobrutal-sm">
                      tone {idx + 1}
                    </span>
                    <div className="flex flex-col gap-1 text-right sm:text-left">
                      <span className="text-3xl font-black uppercase tracking-[0.2em] text-black">
                        {tone.label}
                      </span>
                      <code className="text-xs font-semibold tracking-[0.35em] text-black">
                        {tone.code}
                      </code>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section
          id="manifest"
          className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 sm:px-10 lg:px-20"
        >
          <ScrollReveal delay={80}>
            <h2 className="inline-flex items-center gap-3 rounded-full border-[5px] border-black bg-[var(--pop-3)] px-6 py-3 text-sm font-black uppercase tracking-[0.3em] shadow-neobrutal">
              Manifesto of fractured joy
            </h2>
          </ScrollReveal>
          <div className="grid gap-8 md:grid-cols-3">
            {manifesto.map((phase, idx) => (
              <ScrollReveal key={phase.tag} delay={idx * 160}>
                <article className="flex h-full flex-col gap-6 rounded-[2.5rem] border-[6px] border-black bg-white p-10 shadow-neobrutal">
                  <span className="text-xs font-black uppercase tracking-[0.4em] text-[var(--muted-ink)]">
                    {phase.tag}
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-[0.15em]">
                    {phase.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-[var(--muted-ink)]">
                    {phase.text}
                  </p>
                  <div className="mt-auto flex items-center justify-between text-xs font-semibold uppercase tracking-[0.35em] text-[var(--muted-ink)]">
                    <span>protocol ready</span>
                    <span>↯</span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="relative mx-auto mb-36 w-full max-w-5xl px-6 sm:px-10 lg:px-20"
        >
          <ScrollReveal delay={100}>
            <div className="rounded-[3rem] border-[6px] border-black bg-[var(--ink)] p-10 text-white shadow-neobrutal">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-3xl font-black uppercase tracking-[0.2em]">
                    stay in the signal
                  </h2>
                  <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-white/80">
                    Drop your coordinates, swap your palette. We ship
                    inspiration, zines, and glitchy color recipes directly to
                    your inbox.
                  </p>
                </div>
                <form className="flex w-full max-w-md flex-col gap-4 md:flex-row">
                  <input
                    type="email"
                    required
                    placeholder="email@loud.club"
                    className="h-14 flex-1 rounded-full border-[5px] border-black bg-white px-6 text-sm font-semibold uppercase tracking-[0.2em] text-black shadow-neobrutal-sm placeholder:font-medium placeholder:text-black/50 focus:outline-none focus:ring-4 focus:ring-[var(--pop-2)]"
                    aria-label="Email address"
                  />
                  <button
                    type="submit"
                    className="h-14 rounded-full border-[5px] border-black bg-[var(--pop-4)] px-8 text-sm font-black uppercase tracking-[0.3em] text-black shadow-neobrutal transition-transform hover:-translate-y-1"
                  >
                    transmit
                  </button>
                </form>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <footer className="border-t-[6px] border-black bg-[var(--canvas)] px-6 py-8 text-center text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted-ink)] sm:px-10">
        built inside the dorksense lab • curated brutality, handcrafted joy
      </footer>
    </div>
  );
}
