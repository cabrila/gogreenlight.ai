import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Features | GoGreenlight",
  description:
    "Explore the features of GoGreenlight - consolidate fragmented talent workflows, collaborate in real time, filter with smart tags, and keep sensitive data secure and GDPR compliant.",
};

const candidates = [
  {
    name: "Clara Sterling",
    status: "Active Greenlight",
    image:
      "https://s3-alpha-sig.figma.com/img/f407/2e42/1824f7e33db3fa066b015b73d24f7d58?Expires=1786320000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=Z6a8nqF~GwFIoJVQwOU1peRygFeE~pBPjLDYxUJOQqrwddI4Xi1d5GLX6hpRKy9T9lNAUzwXZcGbhr8C0MV9vMWarsk5k~U6P-As94mR3yG5~HI0yUndKa81Azud9kI27uoBP-~nl8Y~f~hyp1UfZUBDvPTIVUGpLwLUXBovdJ4QNBm6ES0hk9Oe7F5pmROf6gVHk8jxRx6P7A~vSa771K65VxZd4VsN0P7Dqg4eOtpfcCdAyIEreimS~ehez1tCQ2-cp3znvvhtFSKXBY798VvtIa3IJp0AiIC7I1jXvjyHDDXD7E3Yy~mEM4c4qr3KJBETib6LE~teA1jgBn1YOQ__",
  },
  {
    name: "Devon Sanders",
    status: "Callback Scheduled",
    image:
      "https://s3-alpha-sig.figma.com/img/d064/8377/85073a18d63950d7acf67b7272dc2c9d?Expires=1786320000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=WUf0TeQc0lQXWjSp17siL9RA8FTo8~ynUuwrZsUEmNO268jzu17U~TgRkeBOphQzspzEoSbMJPqxaIeFpjkVnLKlDXVdN8J5d9jSHPtV2UEo1c0VbNLLZof68Tu6cn6iVb7VcmfdjV~fJKHuBQP4rKr19-eOboUsSjcAuKLgQ-GxyaghweHFM3Ryp8b-Buu6JTBnSu4X~U7sKadFwcyE2MhnOCZEI8XmEtskz~FjQ8-ZHVOKM3Jj~Xx9gMLNcuYMhK93c~lN9SOMiv1fOj5afX6uX~z7TTZuSbAfJ6S2P6scX8NnftlzQYAz5l58Yg-rW2boa78mbQpGREolmdpWwQ__",
  },
  {
    name: "Marcus Cruz",
    status: "Tape Reviewed",
    image:
      "https://s3-alpha-sig.figma.com/img/3db8/2286/cb590a22677f73cac311cc38d56f15a0?Expires=1786320000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=UpBhVv7CAnIHYjgudzxLwOb3llXgzg4AcSf0H3mb8ossq3ZN9RgwiywRJgQouEeU51JQFN3S7rORkXsEs1wT37cLh0GsQUGnDwLL56SjWGZI4CJQ1VbbcESrvzq2YtDsyqI9kh~mukfq8TUY6xwdrVr1KbcUubNmXjagl2rG5DTHsSLI7guihw615cR83yk9Y1gs8NtxA8r~lyGCeSq1j7tq-a~lj7juKnJiObYr-4yiq3EpgJEbJh9ONdHjv8kUoZobUkJjtS25uPLpnTqMraZ9TfrjLffevHOxYM4LNYeZKzvDFpQ6ggW24-8z~pxdhKi-oiq5jW-XWehWoenNHw__",
  },
];

const projects = [
  { name: "Neon Horizon (Sci-Fi)", active: true },
  { name: "Quiet Echoes (Drama)", active: false },
  { name: "Apex (Action)", active: false },
  { name: "The Last Frontier", active: false },
];

const filterTags = [
  { label: "Lead Actress", active: true },
  { label: "Action Star", active: false },
  { label: "Screen Guild Member", active: false },
  { label: "Bilingual", active: false },
  { label: "Based in London", active: true },
  { label: "Stunt Trained", active: false },
  { label: "Highly Rated", active: false },
  { label: "Available Q3", active: false },
  { label: "Improv Expert", active: false },
];

const collaborationImage =
  "https://s3-alpha-sig.figma.com/img/ef64/bf5d/e4c702f026dd827e2f4926ad16afae24?Expires=1786320000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=Poa~z2xN7QiAVsYwOGvS~qT7ZYlpJxMrxdmZjtirtldmhwgqYB5yRezVsZH1s0PAH0hnHh-46lskFhCiVATLcOolwKG1DAjZiMDQTk-xdGdxkDVgZ5ls5l~DXhDaFaVjzD4pMxS6y0~d7VRkEICW3fX7XRbJSDG8RU5~KJs664qIgBLRxOnwHMwkyLd8eVbajVH13aKwACyl8kyuFdxMMeazY7OGrNd-oF2F40kO~LsdurWWJ2PCxqdKZ9Dn7Fzj2r0dyUNi-QgEwpifYOesLv396WZWd1iJesOAqX5hJJw65mw~HyOCtvWIpPaat~fYDUX8qJjgXwGaNtceY3dCIg__";

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-wider text-ds-green-600">
      {children}
    </p>
  );
}

export default function FeaturesPage() {
  return (
    <main className="theme-light min-h-screen bg-background">
      <Header />

      {/* Page hero */}
      <section className="bg-ds-canvas pt-32 pb-16 sm:pt-36 lg:pt-40 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4">
          <SectionEyebrow>Product Features</SectionEyebrow>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ds-green-900 text-balance">
            Everything you need to cast with clarity.
          </h1>
          <p className="text-lg text-ds-muted leading-relaxed max-w-2xl text-pretty">
            GoGreenlight brings fragmented talent workflows into one clear
            platform — so casting teams can collaborate, filter, and decide
            with confidence.
          </p>
        </div>
      </section>

      {/* Feature 1 — Clarity over chaos */}
      <section className="bg-ds-surface py-24 lg:py-[120px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-16">
          <div className="max-w-3xl text-center flex flex-col items-center gap-4">
            <SectionEyebrow>Clarity Over Chaos</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight font-extrabold text-ds-green-900 text-balance">
              Consolidate fragmented talent workflows.
            </h2>
            <p className="text-lg text-ds-muted leading-relaxed max-w-xl text-pretty">
              View candidate reviews, self-tapes, and physical attributes side
              by side in a unified index. No more lost emails, scattered
              spreadsheets, or broken links.
            </p>
          </div>

          {/* UI mockup */}
          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[280px_1fr] rounded-2xl border-2 border-ds-line-soft bg-ds-canvas overflow-hidden shadow-[0_18px_40px_-12px_rgba(27,27,27,0.12)]">
            <div className="p-8 border-b-2 lg:border-b-0 lg:border-r-2 border-ds-line-soft bg-ds-surface">
              <h3 className="text-lg font-bold text-ds-green-900 mb-6">
                Casting Projects
              </h3>
              <ul className="flex flex-col gap-1">
                {projects.map((project) => (
                  <li key={project.name}>
                    <span
                      className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                        project.active
                          ? "bg-ds-green-100 text-ds-green-900"
                          : "text-ds-muted"
                      }`}
                    >
                      {project.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8">
              <h3 className="text-lg font-bold text-ds-green-900 mb-6">
                Neon Horizon — Lead Candidates
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {candidates.map((candidate) => (
                  <div
                    key={candidate.name}
                    className="rounded-2xl border-2 border-ds-line-soft bg-ds-surface p-3 shadow-sm"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-ds-green-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={candidate.image || "/placeholder.svg"}
                        alt={`Headshot of ${candidate.name}`}
                        crossOrigin="anonymous"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-3 font-bold text-ds-text">
                      {candidate.name}
                    </p>
                    <span className="mt-1.5 inline-flex items-center rounded-full bg-ds-green-600 px-2 py-0.5 text-xs font-medium text-white">
                      {candidate.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2 — Powerful collaboration */}
      <section className="bg-ds-canvas py-24 lg:py-[120px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-16">
          <div className="max-w-3xl text-center flex flex-col items-center gap-4">
            <SectionEyebrow>Powerful Collaboration</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight font-extrabold text-ds-green-900 text-balance">
              Directors and producers in absolute sync.
            </h2>
            <p className="text-lg text-ds-muted leading-relaxed max-w-xl text-pretty">
              Provide real-time commenting privileges to directors,
              coordinators, and stakeholders. Sync choices immediately across
              geographical regions.
            </p>
          </div>

          <div className="w-full max-w-6xl relative aspect-[1120/540] overflow-hidden rounded-2xl border-2 border-ds-line-soft bg-ds-green-100 shadow-[0_18px_40px_-12px_rgba(27,27,27,0.12)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={collaborationImage || "/placeholder.svg"}
              alt="A casting director and producer reviewing candidate self-tapes together on a tablet"
              crossOrigin="anonymous"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Feature 3 — Smart organization */}
      <section className="bg-ds-green-100 py-24 lg:py-[120px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-16">
          <div className="max-w-3xl text-center flex flex-col items-center gap-4">
            <SectionEyebrow>Smart Organization</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight font-extrabold text-ds-green-900 text-balance">
              Smart filters for complex demands.
            </h2>
            <p className="text-lg text-ds-green-800 leading-relaxed max-w-xl text-pretty">
              Filter and tag profiles based on customizable requirements.
              Organize calls, projects, roles, and schedules cleanly with
              auto-generated timelines.
            </p>
          </div>

          <div className="w-full max-w-6xl rounded-2xl border-2 border-ds-line-soft bg-ds-surface p-8 sm:p-12 shadow-[0_18px_40px_-12px_rgba(27,27,27,0.12)]">
            <div className="flex flex-wrap justify-center gap-3">
              {filterTags.map((tag) => (
                <span
                  key={tag.label}
                  className={`rounded-full px-5 py-2.5 text-[15px] font-medium ${
                    tag.active
                      ? "bg-ds-green-600 text-white"
                      : "border border-ds-line-soft bg-ds-surface-subtle text-ds-muted"
                  }`}
                >
                  {tag.label}
                </span>
              ))}
            </div>

            <div className="mt-8 pt-6 flex flex-col sm:flex-row items-stretch justify-center gap-6 sm:gap-0">
              <div className="flex-1 flex flex-col items-center gap-1.5 text-center">
                <p className="text-3xl font-extrabold text-ds-green-600">
                  94% Match
                </p>
                <p className="text-sm text-ds-muted">
                  Avg. compatibility algorithm rating
                </p>
              </div>
              <div
                className="hidden sm:block w-px bg-ds-line-soft self-stretch"
                aria-hidden="true"
              />
              <div className="flex-1 flex flex-col items-center gap-1.5 text-center">
                <p className="text-3xl font-extrabold text-ds-green-900">1.2s</p>
                <p className="text-sm text-ds-muted">
                  Query time across 500k+ global profiles
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 4 — Security & GDPR */}
      <section className="bg-ds-surface py-24 lg:py-[120px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-16">
          <div className="max-w-3xl text-center flex flex-col items-center gap-4">
            <SectionEyebrow>Security, Compliance &amp; GDPR</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight font-extrabold text-ds-green-900 text-balance">
              Highly sensitive data. Completely secure.
            </h2>
            <p className="text-lg text-ds-muted leading-relaxed max-w-xl text-pretty">
              Protect sensitive personal data. Secure legal releases, NDA
              distributions, and storage compliance protocols out of the box
              with military-grade encryption.
            </p>
          </div>

          <div className="w-full max-w-xl rounded-2xl border-2 border-ds-line-soft bg-ds-canvas p-10 flex flex-col items-center gap-6 text-center shadow-[0_18px_40px_-12px_rgba(27,27,27,0.12)]">
            <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-ds-green-100 p-4">
              <Image
                src="/figma/circle-x.svg"
                alt=""
                width={40}
                height={40}
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-bold text-ds-green-900">
                GDPR Compliant &amp; SOC2 Ready
              </h3>
              <p className="text-sm text-ds-muted leading-relaxed max-w-sm">
                Your actor database and agency agreements are stored in highly
                secure, isolated data vaults. We ensure complete privacy
                controls.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
