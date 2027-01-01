import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ShiftDemo from "@/components/ShiftDemo";
import { cases } from "@/lib/content";

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const c = cases.find((x) => x.slug === params.slug);
  return c ? { title: c.title, description: c.summary, alternates: { canonical: `/work/${c.slug}` }, openGraph: { title: c.title, description: c.summary } } : {};
}

export default function CasePage({ params }: Props) {
  const index = cases.findIndex((x) => x.slug === params.slug);
  if (index < 0) notFound();
  const c = cases[index];
  const next = cases[(index + 1) % cases.length];
  const row = "grid gap-x-10 gap-y-4 border-t border-line py-10 sm:py-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]";

  return (
    <>
      <Header />
      <main>
        <section className="bg-signal text-on-signal">
          <div className="wrap py-10 sm:py-16">
            <Link href="/#work" className="inline-flex min-h-[44px] items-center gap-2 font-semibold underline-offset-4 hover:underline">
              <ArrowLeft size={18} /> All work
            </Link>
            <h1 className="mt-6 text-5xl font-bold leading-[1.02] sm:text-7xl">{c.title}</h1>
            <p className="mt-2 text-xl font-medium">{c.kind}</p>
            <p className="mt-6 max-w-[56ch] text-xl leading-relaxed">{c.summary}</p>
            <dl className="mt-10 grid gap-6 border-t border-on-signal pt-6 sm:grid-cols-3">
              {c.meta.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd className="text-lg font-bold">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="wrap pb-10">
          <section className={`${row} border-t-0`}>
            <h2 className="text-2xl font-bold">The problem</h2>
            <div className="max-w-[62ch] space-y-4 text-xl leading-relaxed">
              {c.problem.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>
          <section className={row}>
            <h2 className="text-2xl font-bold">What I owned</h2>
            <ul className="max-w-[62ch] list-disc space-y-2 pl-5 text-lg marker:text-soft">
              {c.owned.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </section>
          {c.team && (
            <section className={row}>
              <h2 className="text-2xl font-bold">What we built as a team</h2>
              <ul className="max-w-[62ch] list-disc space-y-2 pl-5 text-lg marker:text-soft">
                {c.team.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </section>
          )}
          <section className={row}>
            <h2 className="text-2xl font-bold">Decisions</h2>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {c.decisions.map((d) => (
                <div key={d.title}>
                  <h3 className="text-lg font-bold">{d.title}</h3>
                  <p className="mt-2 text-soft">{d.text}</p>
                </div>
              ))}
            </div>
          </section>
          {c.slug === "voice-assistant" && (
            <section className="border-t border-line py-10 sm:py-14">
              <h2 className="mb-6 text-2xl font-bold">Try the approval step</h2>
              <ShiftDemo />
            </section>
          )}
          <section className={row}>
            <h2 className="text-2xl font-bold">Where it stands</h2>
            <div className="max-w-[62ch] space-y-3 text-lg">
              {c.result.map((r) => <p key={r}>{r}</p>)}
            </div>
          </section>
          <section className={row}>
            <h2 className="text-2xl font-bold">What I learned</h2>
            <p className="max-w-[34ch] text-2xl font-bold leading-snug sm:text-3xl">{c.learned}</p>
          </section>
          <section className={row}>
            <h2 className="text-2xl font-bold">Built with</h2>
            <ul className="flex flex-wrap gap-2">
              {c.stack.map((s) => <li key={s} className="rounded border border-line bg-panel px-3 py-1 text-base">{s}</li>)}
            </ul>
          </section>
          <Link href={`/work/${next.slug}`} className="flex items-center justify-between gap-6 border-y-2 border-ink py-8 hover:bg-panel">
            <span>
              <span className="block text-soft">Next case study</span>
              <span className="text-2xl font-bold sm:text-3xl">{next.title}</span>
            </span>
            <ArrowRight size={28} className="shrink-0" />
          </Link>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
