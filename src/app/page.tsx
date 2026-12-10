import Link from "next/link";
import { SECTIONS } from "@/lib/manifest";

export default function Home() {
  return (
    <article>
      <h1>Tiwizi Protocol developer documentation</h1>
      <p>
        Open standards and infrastructure for verifiable volunteering and human
        contributions. These pages document the{" "}
        <strong>v0.1.0-alpha.1 experimental Developer Preview</strong>: the
        protocol profile, SDK, CLI, HTTP API, Reference Server and Web Verifier.
        Nothing here is production-ready, audited or certified, and no package
        is published to npm.
      </p>
      <p>
        New here? Read the <Link href="/introduction/">Introduction</Link>, then
        the <Link href="/five-minute-overview/">five-minute overview</Link>.
      </p>
      {SECTIONS.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <ul>
            {section.items.map((item) => (
              <li key={item.slug}>
                <Link href={`/${item.slug}/`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
