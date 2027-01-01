import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-band text-on-band-soft">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-8">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>Berlin, Germany. Open to roles across Europe.</p>
      </div>
    </footer>
  );
}
