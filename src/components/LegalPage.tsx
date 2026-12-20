import { Link } from "@tanstack/react-router";
import { Cikka3DLogo } from "./Cikka3DLogo";
import { Footer } from "./Footer";
import { LAST_UPDATED, type LegalSection } from "../data/legalContent";

type Props = {
  title: string;
  intro: string;
  sections: LegalSection[];
  /** Which sibling page to link to at the top. */
  other: { to: "/privacy" | "/terms"; label: string };
};

/** Shared layout for the Privacy Policy and Terms of Service pages. */
export function LegalPage({ title, intro, sections, other }: Props) {
  return (
    <>
      <main className="min-h-screen bg-background px-4 py-10 text-foreground">
        <div className="mx-auto max-w-3xl">
          <Link to="/" className="mb-8 flex items-center gap-3">
            <Cikka3DLogo />
            <span className="text-lg font-semibold">Cikka</span>
          </Link>

          <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated: {LAST_UPDATED} ·{" "}
            <Link to={other.to} className="underline">
              {other.label}
            </Link>{" "}
            ·{" "}
            <Link to="/delete-account" className="underline">
              Delete your account
            </Link>
          </p>
          <p className="mt-6 leading-relaxed text-muted-foreground">{intro}</p>

          <nav aria-label="Contents" className="mt-8 rounded-xl border border-border bg-card p-4 text-sm">
            <p className="mb-2 font-semibold">Contents</p>
            <ol className="grid gap-1 sm:grid-cols-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted-foreground hover:text-foreground">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-10 space-y-10">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-20">
                <h2 className="text-xl font-semibold">{s.title}</h2>
                <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                  {s.blocks.map((b, i) =>
                    b.type === "p" ? (
                      <p key={i}>{b.text}</p>
                    ) : b.type === "h" ? (
                      <h3 key={i} className="pt-2 font-medium text-foreground">
                        {b.text}
                      </h3>
                    ) : (
                      <ul key={i} className="list-disc space-y-1.5 pl-5">
                        {b.items.map((it, j) => (
                          <li key={j}>{it}</li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
