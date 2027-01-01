import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ShiftDemo from "@/components/ShiftDemo";
import { cases, hiringFacts, jobs, liveProjects, principles, proof, site, skills } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Berlin", addressCountry: "DE" },
  sameAs: [site.linkedin, site.github],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Header />
      <main>
        {/* Intro */}
        <section className="lg:bg-[linear-gradient(to_right,var(--ground)_64%,var(--signal)_64%)]">
          <div className="wrap grid lg:min-h-[640px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="flex flex-col justify-center py-12 sm:py-16 lg:pr-14">
              <p className="text-lg font-semibold">{site.name}</p>
              <h1 className="mt-4 text-[2.6rem] font-bold leading-[1.04] sm:text-6xl">
                Full-stack engineer who owns the work from first talk to live product.
              </h1>
              <p className="mt-6 max-w-[54ch] text-lg text-soft sm:text-xl sm:leading-relaxed">
                I build web applications with Angular, C#/ASP.NET Core and Azure. In 3+ years my team and I built a scheduling
                product that about 30 companies use to plan staff in 700+ stores.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.cv} download className="btn-signal">Download CV</a>
                <a href="#work" className="btn-line">See my work</a>
              </div>
              <p className="mt-8 text-soft">Based in Berlin with a German work permit. Open to roles in Germany and across Europe, available immediately.</p>
            </div>
            <div className="-mx-5 flex items-end justify-center bg-signal px-5 pt-10 sm:-mx-8 lg:mx-0 lg:bg-transparent lg:px-0 lg:pl-8 lg:pt-16">
              <Image
                src="/naresh.jpg"
                alt="Portrait of Naresh Purohit"
                width={785}
                height={1010}
                priority
                sizes="(min-width: 1024px) 430px, 340px"
                className="block w-full max-w-[340px] lg:max-w-[430px]"
              />
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section aria-label="Scope of my work" className="bg-band text-on-band">
          <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:py-12 lg:grid-cols-4">
            {proof.map((p) => (
              <div key={p.value} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 max-w-[26ch] text-base leading-snug text-on-band-soft">{p.label}</dt>
                <dd className="text-4xl font-bold tracking-tight sm:text-5xl">{p.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Work */}
        <section id="work" className="wrap py-16 sm:py-24">
          <h2 className="h2">Products I built with my teams</h2>
          <p className="mt-3 max-w-[60ch] text-lg text-soft">
            Three case studies: the problem, what I owned, what I decided and what I learned.
          </p>
          <div className="mt-10 border-t-2 border-ink">
            {cases.map((c) => (
              <article key={c.slug} className="group relative grid gap-x-10 gap-y-3 border-b border-line py-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_auto] lg:items-start">
                <div>
                  <h3 className="text-2xl font-bold sm:text-3xl">
                    <Link href={`/work/${c.slug}`} className="after:absolute after:inset-0">{c.title}</Link>
                  </h3>
                  <p className="mt-1 text-soft">{c.kind}</p>
                </div>
                <div>
                  <p className="max-w-[60ch] text-lg">{c.summary}</p>
                  <p className="mt-3 text-base text-soft">{c.stack.slice(0, 6).join(", ")}</p>
                </div>
                <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-panel transition-colors group-hover:bg-signal group-hover:text-on-signal">
                  <ArrowRight size={20} />
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* Ownership */}
        <section id="ownership" className="bg-band text-on-band">
          <div className="wrap grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="h2">What you get when I join a team</h2>
              <p className="mt-4 max-w-[40ch] text-lg text-on-band-soft">
                Six things you can rely on, each with an example from my work.
              </p>
            </div>
            <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {principles.map((p) => (
                <div key={p.title}>
                  <h3 className="text-xl font-bold text-signal">{p.title}</h3>
                  <p className="mt-2 font-semibold">{p.promise}</p>
                  <p className="mt-2 text-on-band-soft">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live sites */}
        <section className="wrap py-16 sm:py-24">
          <h2 className="h2">Live on the web</h2>
          <p className="mt-3 max-w-[60ch] text-lg text-soft">Smaller projects of mine that you can open right now.</p>
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {liveProjects.map((p) => (
              <article key={p.href} className="group relative flex flex-col">
                <div className="overflow-hidden rounded-md border border-line">
                  <Image
                    src={p.image}
                    alt={`Home page of ${p.title}`}
                    width={1200}
                    height={750}
                    sizes="(min-width: 768px) 380px, 100vw"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 text-xl font-bold leading-snug">
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                    {p.title} <ArrowUpRight aria-hidden size={18} className="inline" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                <p className="mt-2 flex-1">{p.text}</p>
                <p className="mt-3 text-base text-soft">{p.stack}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Demo */}
        <section className="bg-panel">
          <div className="wrap py-16 sm:py-24">
            <h2 className="h2 max-w-[22ch]">Try the idea behind the voice assistant</h2>
            <p className="mb-10 mt-3 max-w-[60ch] text-lg text-soft">
              Store managers speak, the AI drafts the change, and a person decides. Approve or reject one yourself.
            </p>
            <ShiftDemo />
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="wrap py-16 sm:py-24">
          <h2 className="h2">Experience and education</h2>
          <ol className="mt-10 border-t-2 border-ink">
            {jobs.map((j) => (
              <li key={j.title} className="grid gap-x-10 gap-y-2 border-b border-line py-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <p className="font-medium text-soft">{j.date}</p>
                <div>
                  <h3 className="text-xl font-bold">{j.title}</h3>
                  <p className="text-soft">{j.org}</p>
                  <ul className="mt-3 max-w-[68ch] list-disc space-y-1.5 pl-5 marker:text-soft">
                    {j.points.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills and about */}
        <section id="about" className="bg-panel">
          <div className="wrap grid gap-14 py-16 sm:py-24 lg:grid-cols-2">
            <div>
              <h2 className="h2">About me</h2>
              <div className="mt-6 max-w-[58ch] space-y-4 text-lg">
                <p>
                  I studied computer engineering in Gandhinagar, joined Veloxcore as an intern and stayed for more than
                  three years. I went from internship tasks to owning about half of a product.
                </p>
                <p>
                  In college I led the startup club for a year and ran workshops for 100+ students, taking them from a first
                  idea to a plan.
                </p>
                <p>Now I live in Berlin and want to join a team in Germany or elsewhere in Europe that builds something people
                  rely on.</p>
              </div>
            </div>
            <div>
              <h2 className="h2">What I work with</h2>
              <div className="mt-6 space-y-8">
                {skills.map((s) => (
                  <div key={s.title}>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.items.map((i) => (
                        <li key={i} className="rounded border border-line bg-ground px-3 py-1 text-base">{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Hiring facts */}
        <section id="hiring" className="wrap py-16 sm:py-24">
          <h2 className="h2">Hiring in Germany or Europe?</h2>
          <p className="mt-3 max-w-[60ch] text-lg text-soft">The practical details, so you don&apos;t have to ask.</p>
          <dl className="mt-10 grid gap-x-10 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-3">
            {hiringFacts.map((f) => (
              <div key={f.label} className="border-b border-line py-6">
                <dt className="text-soft">{f.label}</dt>
                <dd className="mt-1 text-lg font-bold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
