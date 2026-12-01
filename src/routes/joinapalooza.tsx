import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitJoinapalooza } from "@/lib/joinapalooza.functions";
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
              <Link to="/">Sunset Social Club</Link>
            </Button>
            <p className="mt-7 text-lg font-extrabold text-jap-lilac sm:text-2xl">Call for Neighborhood Groups</p>
            <div className="mt-5">
              <h1 className="min-w-0 text-[4.5rem] font-black uppercase leading-[0.95] sm:text-[6rem] lg:text-[8rem]">
                <span className="text-jap-lime"><span className="block sm:inline">Join-A-</span><span>Palooza!</span></span>
              </h1>
              <p className="mt-3 font-jap-display text-3xl font-bold sm:text-4xl">The Sunset Edition</p>
            </div>
            <Button asChild className={cta + " mt-7"}>
              <a href="#signup">Save a spot for your group to represent</a>
            </Button>
            <div className="jap-conversations mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <p className="jap-speech bg-jap-cream text-jap-plum">Want to get involved in a meaningful neighborhood organization?</p>
              <p className="jap-speech bg-jap-lilac text-jap-plum">Wanna join our skee-ball league?</p>
              <p className="jap-speech bg-jap-lime text-jap-plum">Advocate for bike safety with us!</p>
              <p className="jap-speech bg-jap-cream text-jap-plum">Romance book club…any takers?</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-jap-lilac px-5 py-7 sm:py-9">
        <div className="mx-auto max-w-[960px]">
          <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            <div className="md:col-span-2"><dt className="font-jap-display text-3xl font-extrabold uppercase leading-tight">What: </dt><dd className="mt-1 text-xl font-bold leading-snug">Groups, clubs, orgs, and associations sharing a room with a bunch of neighbors cycling through to learn about them and meet each other!</dd></div>
            <div><dt className="font-jap-display text-3xl font-extrabold uppercase leading-tight">When: </dt><dd className="mt-1 text-xl font-bold leading-snug">Saturday, January 30, 11am to 2pm <span className="text-base font-normal">(final timing TBD)</span></dd></div>
            <div><dt className="font-jap-display text-3xl font-extrabold uppercase leading-tight">Where: </dt><dd className="mt-1 text-xl font-bold leading-snug">Sunset Village Music Hall, 4114 Judah St</dd></div>
            <div><dt className="font-jap-display text-3xl font-extrabold uppercase leading-tight">Cost: </dt><dd className="mt-1 text-xl font-bold leading-snug">free for groups and free for neighbors</dd></div>
            <div><dt className="font-jap-display text-3xl font-extrabold uppercase leading-tight">Who: </dt><dd className="mt-1 text-xl font-bold leading-snug">any group (formal or informal) looking for people to join!</dd></div>
          </dl>
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-[960px] grid-cols-2 gap-3 px-5 sm:gap-5">
        <img src={neighbors.url} alt="Neighbors chatting together at a community gathering" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
        <img src={community.url} alt="Neighbors enjoying a lively outdoor gathering in the Sunset" loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-lg object-cover" />
        <img src={park.url} alt="Neighbors enjoying a gathering on the grass under the trees" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
        <img src={dragon.url} alt="A dragon procession along Ocean Beach at sunset" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
      </div>

      <section className="mx-auto max-w-[800px] space-y-6 px-5 py-10 text-[1.05rem] leading-relaxed sm:py-14 sm:text-lg">
        <p>What’s happening in the Sunset?! How do we get involved? Where do we connect with other people with similar interests? Join-a-Palooza gets neighborhood groups, clubs, orgs, and associations in the same room with neighbors who are ready to join something! (Or are at least join-curious!)</p>
        <p>If you’re part of a group, please consider sending a representative or two to meet hopefully hundreds of neighbors who will wander through and find something to join.</p>
        <p>Think college campus club fair, but for adults! Friends of ours have run joining fairs in Oakland and Philly and they've been a big success, so we're excited to try it here. We'll also have an open process for proposing new clubs, a passport game, a raffle, food and art pop-ups outside, and more fun stuff.</p>
        <div className="border-y-2 border-jap-lilac py-6"><p className="text-2xl font-extrabold leading-snug">Can your group send a rep to meet neighbors? We're picturing a long shared table with a spot for your group to share info and chat with neighbors.</p></div>
        <p>Space is limited, so sign up soon so we can save your spot.</p>
        <p>Priority will be given to Sunset or West side groups, since those will more readily serve our neighbors.</p>
        <p>If you're interested, submit the <a href="#signup" className="font-bold underline hover:text-ink">interest form here</a> and we'll be in touch with details. Thanks for everything you contribute to our community. If you know another group who should join in, please share this page!</p>
        <p>Questions can go to the <Link to="/contact" className="font-bold underline hover:text-ink">SSC contact form</Link>.</p>
      </section>


      <section id="signup" className="scroll-mt-6 bg-jap-plum px-5 py-12 text-jap-cream">
        <div className="mx-auto max-w-[640px]">
          <h2 className="text-[2.5rem] font-extrabold uppercase leading-tight sm:text-[3.5rem]">Sign up to participate</h2>
          <SignupForm />
        </div>
      </section>

      <div className="px-5 py-8 text-center">
        <Button asChild variant="link" className="h-auto whitespace-normal text-jap-plum">
          <Link to="/">Back to Sunset Social Club</Link>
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
      </Button>
      {status === "done" && <p role="status" className="font-bold text-jap-lime">Thank you! We'll be in touch with details.</p>}
      {status === "limited" && <p role="status">Too many submissions right now. Please try again later.</p>}
      {status === "error" && <p role="status">Something went wrong. Please try again.</p>}
    </form>
  );
}
