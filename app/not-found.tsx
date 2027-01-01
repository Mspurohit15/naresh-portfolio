import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap py-24">
        <h1 className="text-5xl font-bold">This page doesn&apos;t exist</h1>
        <p className="mb-8 mt-4 text-lg text-soft">The link may be old. Everything is reachable from the home page.</p>
        <Link href="/" className="btn-solid">Go to the home page</Link>
      </main>
    </>
  );
}
