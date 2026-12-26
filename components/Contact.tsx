"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/lib/content";

export default function Contact() {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address above to copy it");
    }
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <section id="contact" className="bg-signal text-on-signal">
      <div className="wrap py-16 sm:py-24">
        <h2 className="max-w-[18ch] text-4xl font-bold leading-[1.05] sm:text-6xl">
          Have a role where ownership matters? Write to me.
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg">
          I&apos;m looking for a permanent full-stack, backend or Angular role in Germany or elsewhere in Europe. I can start
          immediately and I&apos;m ready to relocate.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-9 inline-block max-w-full break-words text-[17px] font-bold min-[400px]:text-xl underline decoration-2 underline-offset-[6px] sm:text-3xl"
        >
          {site.email}
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={copy} className="btn bg-on-signal text-signal hover:opacity-90">
            {status === "Copied" ? <Check size={18} /> : <Copy size={18} />}
            {status === "Copied" ? "Copied" : "Copy email"}
          </button>
          <a href={site.cv} download className="btn border border-on-signal hover:bg-on-signal hover:text-signal">
            Download CV
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn border border-on-signal hover:bg-on-signal hover:text-signal">
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn border border-on-signal hover:bg-on-signal hover:text-signal">
            GitHub
          </a>
        </div>
        <p role="status" className="mt-3 min-h-[1.5em]">{status && status !== "Copied" ? status : ""}</p>
      </div>
    </section>
  );
}
