import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found container">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>This page isn’t here.</h1>
      <p className="body-copy">The link may be out of date, or the page may have moved.</p>
      <Link className="button button-primary" href="/">
        <ArrowLeft size={17} aria-hidden="true" /> Back to home
      </Link>
    </main>
  );
}
