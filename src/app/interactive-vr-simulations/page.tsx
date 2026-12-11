import type { Metadata } from "next";
import DemoVideo from "@/components/DemoVideo";
import { PHARMA_DEMO } from "@/lib/media";
import Reveal from "@/components/Reveal";
import { Badge, Button, Container, Rich, Section, SectionTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Interactive VR Simulation - STAGIFI" };

const stats = [
  { n: "5", d: "Interactive production stages in each simulation" },
  { n: "100%", d: "Unreal Engine powered — photorealistic environments" },
  { n: "3", d: "User roles: trainee, returning user & admin" },
  { n: "0", d: "Risk to real equipment, materials or personnel" },
];

const how = [
  { n: "01", t: "The trainee logs in", d: "They enter their name through a clean 3D menu inside the VR environment. The system creates their personal profile right away and gets ready to track everything from that point on." },
  { n: "02", t: "Past Progress", d: "Returning users just enter their name and tap \"My Dashboard\" to see their previous sessions, what they completed, and where they can improve." },
  { n: "03", t: "Managers get the full picture", d: "Admins can log into a secure panel with a password and get a clear view of every trainee’s progress, their performance, and how they're improving over time." },
  { n: "04", t: "Hands on Experience", d: "The trainee moves through five rooms, and each one consists of a different part of the process. They must complete each stage correctly before moving forward, just like in real life." },
  { n: "05", t: "Every action is recorded", d: "The system tracks everything as it happens. From what was done, in what order, and how long it took. No one needs to manually log anything. It's all there." },
  { n: "06", t: "Install and go", d: "We hand you a single file. You install it on your VR headset and it's ready to use. That's it. No complicated setup required." },
];

const who = [
  {
    t: "Medical & Pharmaceutical Training Institutes",
    d: "Give students a virtual lab they can use as many times as they need. It's a practical, hands-on way to build real skills without the cost or logistics of a physical training setup.",
  },
  {
    t: "Corporate Training Teams",
    d: "Maybe you're onboarding new hires or upskilling an existing team, VR simulations give everyone the same consistent experience regardless of where they are or who's running the session.",
  },
];

function SideHead({ badge, title, html }: { badge: string; title: string; html: string }) {
  return (
    <div>
      <Badge center={false}>{badge}</Badge>
      <Reveal anim="fadeInDown">
        <h2 className="pt-5 text-[30px] font-extrabold leading-[1.3] tracking-[-0.4px] text-ink md:text-[37px] md:leading-[50px]">{title}</h2>
      </Reveal>
      <Reveal anim="fadeInUp">
        <Rich html={html} className="mt-4 text-muted" />
      </Reveal>
    </div>
  );
}

export default function Page() {
  return (
    <>
      {/* HERO */}
      <Section pad="py-20">
        <Container className="text-center">
          <Badge>Interactive VR Simulations</Badge>
          <Reveal anim="fadeInDown">
            <h1 className="hl mx-auto max-w-[1410px] pt-5 text-[42px] font-extrabold leading-[1.1] text-ink md:text-[66px] md:leading-[70px]">
              Don&apos;t Just Watch. <span>Interact. </span>
            </h1>
          </Reveal>
          <Reveal anim="fadeInUp">
            <p className="mx-auto mt-5 max-w-[1140px] text-muted">
              We build virtual reality simulations where your team can practice real work before they ever do it in the real world with no risk and wasted
              materials. Just confident, well-trained people with hands on experience.
            </p>
          </Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#vrsimulations"
              className="inline-flex items-center gap-2.5 rounded-[10px] border border-primary bg-primary py-[14px] pl-[30px] pr-[28px] font-medium leading-4 text-white shadow-[0_0_10px_0_rgba(13,110,253,0.63)] transition-all duration-300 hover:bg-white hover:text-primary"
            >
              <svg viewBox="0 0 576 512" className="h-[14px] w-[14px] fill-current" aria-hidden>
                <path d="M336.2 64H47.8C21.4 64 0 85.4 0 111.8v288.4C0 426.6 21.4 448 47.8 448h288.4c26.4 0 47.8-21.4 47.8-47.8V111.8c0-26.4-21.4-47.8-47.8-47.8zm189.4 37.7L416 177.3v157.4l109.6 75.5c21.2 14.6 50.4-.3 50.4-25.8V127.5c0-25.4-29.1-40.4-50.4-25.8z" />
              </svg>
              Watch The Demo
            </a>
            <Reveal anim="fadeInUp">
              <Button href="/contact/?interest=Interactive%20VR%20Simulations#enquiry" variant="outline">
                Tell Us About Your Project
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* WHAT WE OFFER + STATS */}
      <Section bg="soft" pad="py-12">
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-5 lg:grid-cols-2">
          <SideHead
            badge="What We Offer"
            title="A Virtual Space Where Your Team Can Practice the Real Thing"
            html="<p>Ever heard about the flight simulator? We made it specific to your industry. Be it for medical or real estate, we create fully interactive, 3D virtual simulations that mirror your actual workplace.</p><p>It is as simple as playing VR games. Your team can put on your VR headset and follow the same steps, using the same tools, going through the same process they would on the job.</p>"
          />
          <div className="mx-auto grid max-w-[400px] grid-cols-2 gap-[50px]">
            {stats.map((s) => (
              <div key={s.d} className="rounded-[10px] bg-white px-1 py-3 text-center shadow-[0_0_10px_0_#DDEDFE]">
                <div className="text-[34px] font-extrabold leading-[40.8px] text-ink">{s.n}</div>
                <p className="mt-1 text-[16px] leading-6 text-gray">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* VIDEO */}
      <Section id="vrsimulations">
        <div className="mx-auto max-w-[1140px] px-5">
          <Badge>What We Offer</Badge>
          <Reveal anim="fadeInDown">
            <h2 className="pt-5 text-center text-[30px] font-extrabold leading-[50px] tracking-[-0.4px] text-ink md:text-[37px]">Watch How It Works</h2>
          </Reveal>
          <Reveal anim="fadeInUp">
            <p className="mt-4 text-center text-muted">
              The best way to understand it is to see it. Watch the full walkthrough of simulation from logging in, to completing all five stages and viewing the
              results in the dashboard.
            </p>
          </Reveal>
          <div className="mt-6 overflow-hidden rounded-[21px] border-[3px] border-primary">
            <DemoVideo
              className="block h-auto w-full"
              src={PHARMA_DEMO.src}
              poster={PHARMA_DEMO.poster}
              label="Walkthrough of the Stagifi VR pharmaceutical training simulation"
            />
          </div>
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section bg="soft">
        <div className="mx-auto max-w-[1140px] px-5">
          <SideHead badge="How It Works" title="Simple to Use." html="<p>Here’s what actually happens when someone puts on the headset and starts a session.</p>" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {how.map((h) => (
              <Reveal key={h.n} anim="fadeInUp" delay={500}>
                <div className="h-full rounded-[10px] bg-white p-5 shadow-[0_0_10px_0_#DDEDFE]">
                  <h3 className="text-[18px] font-semibold leading-[21.6px] text-ink">
                    <span className="mb-1 block text-primary">{h.n}</span>
                    {h.t}
                  </h3>
                  <p className="mt-2 text-gray">{h.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* WHO THIS IS FOR */}
      <Section>
        <div className="mx-auto grid max-w-[1140px] gap-8 px-5 lg:grid-cols-[1.1fr_1fr_1fr]">
          <SideHead
            badge="Who This Is For"
            title="If Your Team Needs to Learn a Process, We Can Simulate It"
            html="<p>Our VR simulations are built for organizations where training matters and zero room for error.</p>"
          />
          {who.map((w) => (
            <Reveal key={w.t} anim="fadeInUp" delay={500}>
              <div className="h-full rounded-[10px] bg-white p-6 shadow-[0_0_10px_0_#DDEDFE]">
                <h3 className="text-[18px] font-semibold leading-[21.6px] text-ink">{w.t}</h3>
                <p className="mt-3 text-gray">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section bg="soft">
        <div className="mx-auto max-w-[900px] px-5 pt-[10px] text-center">
          <Badge>Let&apos;s Simulate</Badge>
          <SectionTitle className="mt-[10px]" maxW="max-w-[900px]" sub="Train teams at lower cost with interactive simulations designed around your process, your workflow, and your training goals.">
            Get your customized Interactive <span>Simulation Today! </span>
          </SectionTitle>
          <div className="mt-6 flex justify-center">
            <Button href="/contact/?interest=Interactive%20VR%20Simulations#enquiry" icon={false}>
              Let’s Simulate
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
