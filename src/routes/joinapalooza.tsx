import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitJoinapalooza } from "@/lib/joinapalooza.functions";

const TITLE = "The Sunset Join-A-Palooza | Sunset Social Club";
const DESC = "Neighborhood groups, clubs, orgs, and associations: sign up to send a rep and meet neighbors at the Sunset Join-A-Palooza.";

export const Route = createFileRoute("/joinapalooza")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: JoinapaloozaPage,
});

const cta =
  "inline-flex min-h-[48px] items-center justify-center rounded-full bg-jap-lime px-6 py-3 font-extrabold uppercase tracking-wide text-jap-plum transition-transform hover:-translate-y-0.5";

function JoinapaloozaPage() {
  return (
    <main className="view-enter bg-jap-cream text-jap-plum">
      <section className="relative overflow-hidden bg-jap-plum px-5 pt-12 pb-14 text-jap-cream">
        <div aria-hidden="true" className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-jap-lilac opacity-90" />
        <div aria-hidden="true" className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-jap-lilac opacity-40" />
        <div className="relative mx-auto max-w-[860px]">
          <Link to="/" className="text-sm font-semibold text-jap-lilac underline hover:text-jap-lime">
            Sunset Social Club
          </Link>
          <h1 className="mt-4 text-[2.8rem] font-black uppercase leading-[0.95] tracking-tight sm:text-[4.5rem]">
            The Sunset<br />Join-A-Palooza!
          </h1>
          <div aria-hidden="true" className="mt-4 h-2 w-40 rounded-full bg-jap-lime" />
          <dl className="mt-6 space-y-1 text-lg">
            <div><dt className="inline font-extrabold">When: </dt><dd className="inline">Saturday, January 30, 11am to 2pm (final timing TBD)</dd></div>
            <div><dt className="inline font-extrabold">Where: </dt><dd className="inline">Sunset Village Music Hall, 4114 Judah St</dd></div>
            <div><dt className="inline font-extrabold">Cost: </dt><dd className="inline">free for groups and free for neighbors</dd></div>
          </dl>
          <a href="#signup" className={cta + " mt-8"}>Sign up to participate</a>
        </div>
      </section>

      <section className="mx-auto max-w-[860px] space-y-5 px-5 py-12 text-[1.05rem] leading-relaxed">
        <p>The idea is simple. Neighborhood groups, clubs, orgs, and associations each send someone to say hello, and neighbors (hopefully hundreds) wander through and find something to join. Think community fair meets science fair, low key and neighborly. Friends of ours have run joining fairs in Oakland and Philly and they've been a big success, so we're excited to try it here. We'll also have an open process for proposing new clubs, a passport game, a raffle, food and art pop-ups outside, and more fun stuff.</p>
        <p className="rounded-3xl bg-jap-lilac p-6 text-lg font-bold">Can your group send a rep to meet neighbors? We're picturing a poster on the wall for each group and many good conversations.</p>
        <p>If you're interested, submit the interest form here and we'll be in touch with details. Thanks for everything you contribute to our community. If you know another group who should join in, please share this page!</p>
        <p>Questions can go to the <Link to="/contact" className="font-bold underline hover:text-ink">SSC contact form</Link>.</p>
      </section>

      <section id="signup" className="scroll-mt-6 bg-jap-plum px-5 py-12 text-jap-cream">
        <div className="mx-auto max-w-[640px]">
          <h2 className="text-[2rem] font-black uppercase leading-tight">Sign up to participate</h2>
          <SignupForm />
        </div>
      </section>

      <div className="px-5 py-8 text-center">
        <Link to="/" className="font-bold underline">Back to Sunset Social Club</Link>
      </div>
    </main>
  );
}

const input = "mt-1 w-full rounded-xl border-2 border-jap-lilac bg-jap-cream px-4 py-3 text-jap-plum focus:border-jap-lime focus:outline-none";
const label = "block text-sm font-bold";

function SignupForm() {
  const submit = useServerFn(submitJoinapalooza);
  const empty = { name: "", organization: "", email: "", links: "", notes: "", company: "" };
  const [f, setF] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "limited" | "error">("idle");
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await submit({ data: f });
      if (res.rateLimited) return setStatus("limited");
      setF(empty);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div><label htmlFor="jap-name" className={label}>Your name (required)</label>
        <input id="jap-name" required maxLength={100} value={f.name} onChange={set("name")} className={input} /></div>
      <div><label htmlFor="jap-org" className={label}>Your group or organization (required)</label>
        <input id="jap-org" required maxLength={200} value={f.organization} onChange={set("organization")} className={input} /></div>
      <div><label htmlFor="jap-email" className={label}>Email (required)</label>
        <input id="jap-email" type="email" required maxLength={255} value={f.email} onChange={set("email")} className={input} /></div>
      <div><label htmlFor="jap-links" className={label}>Website or links to share (optional)</label>
        <input id="jap-links" maxLength={1000} value={f.links} onChange={set("links")} className={input} /></div>
      <div><label htmlFor="jap-notes" className={label}>Any notes for the Join-A-Palooza organizers (optional)</label>
        <textarea id="jap-notes" rows={4} maxLength={2000} value={f.notes} onChange={set("notes")} className={input + " resize-y"} /></div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="jap-company">Company</label>
        <input id="jap-company" tabIndex={-1} autoComplete="off" value={f.company} onChange={set("company")} />
      </div>
      <button type="submit" disabled={status === "sending"} className={cta}>
        {status === "sending" ? "Sending" : "Submit"}
      </button>
      {status === "done" && <p role="status" className="font-bold text-jap-lime">Thank you! We'll be in touch with details.</p>}
      {status === "limited" && <p role="status">Too many submissions right now. Please try again later.</p>}
      {status === "error" && <p role="status">Something went wrong. Please try again.</p>}
    </form>
  );
}
