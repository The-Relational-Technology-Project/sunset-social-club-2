import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitJoinapalooza } from "@/lib/joinapalooza.functions";
import { ArrowLeft, ArrowDown, ArrowUpRight, CalendarDays, MapPin, Ticket, UsersRound, Handshake, MessagesSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import community from "@/assets/joinapalooza-community.jpg.asset.json";
import neighbors from "@/assets/joinapalooza-neighbors.png.asset.json";
import park from "@/assets/joinapalooza-park.jpg.asset.json";
import dragon from "@/assets/joinapalooza-dragon.jpg.asset.json";
import shareHeader from "@/assets/joinapalooza-community-header.jpg.asset.json";

const TITLE = "The Sunset Join-A-Palooza | Sunset Social Club";
const DESC = "Join us Saturday, January 30, 2027, 11am to 2pm (final timing TBD) at Sunset Village Music Hall, 4114 Judah St. A free neighborhood joining fair for local groups, clubs, organizations, and neighbors. Sign up to participate!";
const SHARE_IMAGE = `https://sunsetsocialclub.org${shareHeader.url}`;

export const Route = createFileRoute("/joinapalooza")({
  head: () => ({
    links: [{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&display=swap" }],
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "The Sunset Join-A-Palooza header above a neighborhood gathering" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
  }),
  component: JoinapaloozaPage,
});

const cta =
  "h-auto min-h-[48px] whitespace-normal rounded-full bg-jap-lime px-6 py-3 text-base font-extrabold text-jap-plum hover:bg-jap-lime/90";

function JoinapaloozaPage() {
  return (
    <main className="joinapalooza-page view-enter bg-jap-cream text-jap-plum">
      <section className="text-jap-cream">
        <div className="relative bg-jap-plum px-5 pt-5 pb-8 sm:pb-10">
          <div className="mx-auto max-w-[960px]">
            <Button asChild variant="link" className="h-auto p-0 text-sm font-semibold text-jap-lilac hover:text-jap-lime">
              <Link to="/"><ArrowLeft aria-hidden="true" />Sunset Social Club</Link>
            </Button>
            <p className="mt-7 flex items-center gap-3 text-lg font-extrabold text-jap-lilac sm:text-2xl"><UsersRound aria-hidden="true" className="size-7 shrink-0" />Call for Neighborhood Groups</p>
            <div className="mt-5 flex items-center justify-between gap-8">
              <h1 className="min-w-0 text-[4rem] font-black uppercase leading-[0.95] sm:text-[5.5rem] lg:text-[6.5rem]">
                <span className="block text-[2.5rem] leading-tight sm:text-[3.5rem]">The Sunset</span>
                <span className="text-jap-lime"><span className="block sm:inline">Join-A-</span><span>Palooza!</span></span>
              </h1>
              <Handshake aria-hidden="true" className="hidden size-28 shrink-0 -rotate-12 text-jap-lilac lg:block" strokeWidth={1.5} />
            </div>
            <Button asChild className={cta + " mt-7"}>
              <a href="#signup">Sign up to participate<ArrowDown aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-jap-lilac px-5 py-7 sm:py-9">
        <div className="mx-auto max-w-[960px]">
          <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            <div className="flex items-start gap-4"><CalendarDays aria-hidden="true" className="mt-1 size-8 shrink-0" /><div><dt className="font-jap-display text-3xl font-extrabold uppercase leading-tight">When: </dt><dd className="mt-1 text-xl font-bold leading-snug">Saturday, January 30, 11am to 2pm <span className="text-base font-normal">(final timing TBD)</span></dd></div></div>
            <div className="flex items-start gap-4"><MapPin aria-hidden="true" className="mt-1 size-8 shrink-0" /><div><dt className="font-jap-display text-3xl font-extrabold uppercase leading-tight">Where: </dt><dd className="mt-1 text-xl font-bold leading-snug">Sunset Village Music Hall, 4114 Judah St</dd></div></div>
            <div className="flex items-start gap-4"><Ticket aria-hidden="true" className="mt-1 size-8 shrink-0" /><div><dt className="font-jap-display text-3xl font-extrabold uppercase leading-tight">Cost: </dt><dd className="mt-1 text-xl font-bold leading-snug">free for groups and free for neighbors</dd></div></div>
            <div className="flex items-start gap-4"><UsersRound aria-hidden="true" className="mt-1 size-8 shrink-0" /><div><dt className="font-jap-display text-3xl font-extrabold uppercase leading-tight">Who: </dt><dd className="mt-1 text-xl font-bold leading-snug">any group (formal or informal) looking for people to join!</dd></div></div>
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[800px] space-y-6 px-5 py-10 text-[1.05rem] leading-relaxed sm:py-14 sm:text-lg">
        <p>The idea is simple. Neighborhood groups, clubs, orgs, and associations each send someone to say hello, and neighbors (hopefully hundreds) wander through and find something to join. Think community fair meets science fair, low key and neighborly. Friends of ours have run joining fairs in Oakland and Philly and they've been a big success, so we're excited to try it here. We'll also have an open process for proposing new clubs, a passport game, a raffle, food and art pop-ups outside, and more fun stuff.</p>
        <div className="flex items-start gap-4 border-y-2 border-jap-lilac py-6"><MessagesSquare aria-hidden="true" className="mt-1 size-8 shrink-0" /><p className="text-2xl font-extrabold leading-snug">Can your group send a rep to meet neighbors? We're picturing a long shared table with a spot for your group to share info and chat with neighbors.</p></div>
        <p>Space is limited, so sign up soon so we can save your spot.</p>
        <p>Priority will be given to Sunset or West side groups, since those will more readily serve our neighbors.</p>
        <p>If you're interested, submit the interest form here and we'll be in touch with details. Thanks for everything you contribute to our community. If you know another group who should join in, please share this page!</p>
        <p>Questions can go to the <Link to="/contact" className="font-bold underline hover:text-ink">SSC contact form</Link>.</p>
      </section>

      <div className="mx-auto mb-12 grid max-w-[960px] grid-cols-2 gap-3 px-5 sm:gap-5">
        <img src={neighbors.url} alt="Neighbors chatting together at a community gathering" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
        <img src={community.url} alt="Neighbors enjoying a lively outdoor gathering in the Sunset" loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-lg object-cover" />
        <img src={park.url} alt="Neighbors enjoying a gathering on the grass under the trees" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
        <img src={dragon.url} alt="A dragon procession along Ocean Beach at sunset" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
      </div>

      <section id="signup" className="scroll-mt-6 bg-jap-plum px-5 py-12 text-jap-cream">
        <div className="mx-auto max-w-[640px]">
          <h2 className="text-[2.5rem] font-extrabold uppercase leading-tight sm:text-[3.5rem]">Sign up to participate</h2>
          <SignupForm />
        </div>
      </section>

      <div className="px-5 py-8 text-center">
        <Button asChild variant="link" className="h-auto whitespace-normal text-jap-plum">
          <Link to="/"><ArrowLeft aria-hidden="true" />Back to Sunset Social Club</Link>
        </Button>
      </div>
    </main>
  );
}

const input = "mt-1 w-full rounded-lg border-2 border-jap-lilac bg-jap-cream px-4 py-3 text-base text-jap-plum focus:border-jap-lime focus:outline-none";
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
      <Button type="submit" disabled={status === "sending"} className={cta}>
        {status === "sending" ? "Sending" : "Submit"}
        <ArrowUpRight aria-hidden="true" />
      </Button>
      {status === "done" && <p role="status" className="font-bold text-jap-lime">Thank you! We'll be in touch with details.</p>}
      {status === "limited" && <p role="status">Too many submissions right now. Please try again later.</p>}
      {status === "error" && <p role="status">Something went wrong. Please try again.</p>}
    </form>
  );
}
