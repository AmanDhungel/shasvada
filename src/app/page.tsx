import type { Metadata } from "next";
import Image from "next/image";
import { AssistantDock } from "@/components/eternal/assistant-dock";
import { BookingPicker } from "@/components/eternal/booking";
import { ContactForm } from "@/components/eternal/contact-form";
import { EternalStage } from "@/components/eternal/eternal-stage";
import { MagnetLink, TypedHeadline } from "@/components/eternal/hero-bits";
import { ArrowDown, ArrowUpRight } from "@/components/eternal/icons";
import { MotionDirector } from "@/components/eternal/motion-director";
import { CountUp, ProcessTrack, ServiceList, WorkSwipe } from "@/components/eternal/section-bits";
import { SiteHeader } from "@/components/eternal/site-header";
import { moreClients, services, steps, work, type Work } from "@/lib/landing";
import { site } from "@/lib/site";
import "./eternal.css";

export const metadata: Metadata = {
  title: { absolute: "Shasvada Infotech: AI, software, design and marketing" },
  alternates: { canonical: "/" },
};

const v = (i: number, d?: number) => ({ "--i": i, ...(d ? { "--d": `${d}ms` } : {}) }) as React.CSSProperties;

/** A case-study card's picture: the client's logo on a navy panel. */
function Shot({ w, ratio, label }: { w: Work; ratio: string; label?: boolean }) {
  return (
    <div className="sv-shot" style={{ aspectRatio: ratio }}>
      <span className="logo-chip">
        <Image
          src={w.logo}
          alt={`${w.name} logo`}
          width={w.logoW}
          height={w.logoH}
          style={{ height: `${w.h}px`, width: "auto" }}
        />
        {w.showName ? <span>{w.name}</span> : null}
      </span>
      {label ? <span className="shot-label">{w.tag}</span> : null}
    </div>
  );
}

export default function Home() {
  const [wha, maaKali, skippy, didveri, migration] = work;
  const socials = [
    { label: "Facebook", href: site.social.facebook },
    { label: "Instagram", href: site.social.instagram },
    { label: "TikTok", href: site.social.tiktok },
    { label: "YouTube", href: site.social.youtube },
  ].filter((s): s is { label: string; href: string } => !!s.href);
  const year = 2026;

  return (
    <div id="top" className="sv-root">
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
        <filter id="sv-mblur" x="-5%" y="-30%" width="110%" height="160%">
          <feGaussianBlur id="sv-mblur-g" in="SourceGraphic" stdDeviation="0 0" />
        </filter>
      </svg>
      <MotionDirector />
      <AssistantDock />
      <SiteHeader />

      <main>
        {/* ── 01 hero ── */}
        <section id="hero" aria-label="Introduction" className="sv-hero" data-reveal>
          <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
          <div aria-hidden="true" className="sv-hero-light sv-amb-light" />
          <EternalStage
            className="sv-hero-stage sv-hero-img"
            poster="/eternal/hero-pose.webp"
            posterMobile="/eternal/hero-pose-mobile.webp"
            label="The Eternal Form: a chrome infinity band, a champagne mast and three stacked 45 degree crowns"
          />
          <div className="sv-hero-inner">
            <div className="sv-hero-tags sv-fade" style={v(0, 100)}>
              <span>CREATIVE TECHNOLOGY</span>
              <span>DIGITAL GROWTH</span>
              <span>NEPAL × GLOBAL</span>
            </div>
            <TypedHeadline />
            <div className="sv-hero-foot">
              <div className="sv-hero-copy">
                <p className="sv-hero-sub">AI, software, design and marketing — connected to move your business forward.</p>
                <div className="sv-hero-ctas sv-fade" style={v(0, 750)}>
                  <MagnetLink href="#contact" className="sv-btn">
                    Start a Project
                    <ArrowUpRight />
                  </MagnetLink>
                  <a href="#services" className="sv-link">
                    Explore What We Do
                    <ArrowDown />
                  </a>
                </div>
              </div>
              <div aria-hidden="true" className="sv-scrollcue sv-fade" style={v(0, 1100)}>
                <span className="txt">SCROLL</span>
                <span className="track">
                  <span />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 philosophy ── */}
        <section id="about" aria-label="Philosophy" className="sv-section sv-bg-navy sv-about sv-morph" data-reveal>
          <div aria-hidden="true" className="sv-about-cols sv-amb-cols" />
          <div className="sv-inner sv-exit" style={{ position: "relative" }}>
            <p className="sv-kicker sv-fade">02 — PHILOSOPHY</p>
            <h2 className="sv-h2 sv-display sv-mb">
              <span className="sv-mask sv-kl">
                <span className="sv-up" style={v(0)}>
                  Eternal
                </span>
              </span>
              <span className="sv-mask sv-kr i2">
                <span className="sv-up" style={v(1)}>
                  ideas.
                </span>
              </span>
              <span className="sv-mask sv-kl i3">
                <span className="sv-up" style={v(2)}>
                  Intelligent
                </span>
              </span>
              <span className="sv-mask sv-kr i4">
                <span className="sv-up" style={v(3)}>
                  execution.
                </span>
              </span>
            </h2>
            <div className="sv-about-fig sv-d-only">
              <figure className="sv-img sv-img-l" style={v(3)}>
                <Image
                  className="sv-float"
                  src="/eternal/plan-view.webp"
                  alt="The Eternal Form seen from above"
                  width={1000}
                  height={1000}
                  sizes="300px"
                />
              </figure>
            </div>
            <p className="sv-about-lead sv-fade" style={v(2)}>
              <span className="sv-d-only">
                We bring AI, software, design and marketing together in one team, so a good idea isn&apos;t lost between
                suppliers. Creativity sets the direction, technology does the work, and strategy keeps it pointed at
                growth.
              </span>
              <span className="sv-m-only">
                AI, software, design and marketing in one team, so a good idea isn&apos;t lost between suppliers.
              </span>
            </p>
            <div className="sv-words">
              <div className="sv-fade" style={v(3)}>
                <p className="w">Shasva</p>
                <p className="m sv-tag">SANSKRIT — ETERNAL</p>
                <p className="d">
                  <span className="sv-d-only">Work built to keep working long after launch day.</span>
                  <span className="sv-m-only">Sanskrit for eternal. Work built to keep working.</span>
                </p>
              </div>
              <div className="sv-fade" style={v(4)}>
                <p className="w">Daksha</p>
                <p className="m sv-tag">SANSKRIT — SKILL, COMPETENCE</p>
                <p className="d">
                  <span className="sv-d-only">The craft of people who do the work themselves.</span>
                  <span className="sv-m-only">Skill and competence, from people who do the work.</span>
                </p>
              </div>
              <div className="sv-fade" style={v(5)}>
                <p className="w">
                  Shasvada{" "}
                  <span lang="sa" className="deva">
                    शास्वद
                  </span>
                </p>
                <p className="m sv-tag">ETERNAL COMPETENCE</p>
                <p className="d">
                  <span className="sv-d-only">
                    A crown for mastery, an endless knot for continuity. The same idea drives the sculpture above.
                  </span>
                  <span className="sv-m-only">Eternal competence: a crown for mastery, an endless knot for continuity.</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 03 capabilities ── */}
        <section id="services" aria-label="Capabilities" className="sv-section sv-bg-ink sv-morph" data-reveal>
          <div className="sv-inner sv-exit">
            <div className="sv-svc-head">
              <div>
                <p className="sv-kicker sv-fade">03 — CAPABILITIES</p>
                <h2 className="sv-h2 sv-mb">
                  <span className="sv-mask sv-kl">
                    <span className="sv-up" style={v(0)}>
                      One vision.
                    </span>
                  </span>
                  <span className="sv-mask sv-kr i2">
                    <span className="sv-up" style={v(1)}>
                      Multiple
                    </span>
                  </span>
                  <span className="sv-mask sv-kl">
                    <span className="sv-up" style={v(2)}>
                      capabilities.
                    </span>
                  </span>
                </h2>
              </div>
              <p className="sv-fade" style={v(0, 300)}>
                Six disciplines, one team, one standard of work. Move across the list to preview each one.
              </p>
            </div>
            <ServiceList items={services} />
          </div>
        </section>

        {/* ── 04 selected work ── */}
        <section id="work" aria-label="Selected work" className="sv-section sv-bg-navy sv-work sv-morph" data-reveal>
          <div className="sv-inner sv-exit" style={{ paddingBottom: "136px" }}>
            <div className="sv-head-pad">
              <p className="sv-kicker sv-fade">04 — SELECTED WORK</p>
              <h2 className="sv-h2 sv-display sv-mb">
                <span className="sv-mask sv-kl">
                  <span className="sv-up" style={v(0)}>
                    <span className="sv-d-only">Made to move</span>
                    <span className="sv-m-only">Made to</span>
                  </span>
                </span>
                <span className="sv-mask sv-kr sv-m-only">
                  <span className="sv-up" style={v(1)}>
                    move ideas
                  </span>
                </span>
                <span className="sv-mask sv-kr sv-outline">
                  <span className="sv-up" style={v(2)}>
                    <span className="sv-d-only">ideas forward.</span>
                    <span className="sv-m-only">forward.</span>
                  </span>
                </span>
              </h2>
            </div>

            <div className="sv-d-only">
              <div className="sv-work-row" style={{ marginTop: "88px", alignItems: "flex-start" }}>
                <a href="#contact" className="sv-work-card" style={{ flex: "7 1 520px" }}>
                  <div className="sv-img sv-mb" style={v(0)}>
                    <Shot w={wha} ratio="16 / 10" />
                  </div>
                  <div className="sv-work-meta sv-fade" style={v(1)}>
                    <h3 style={{ fontSize: "40px" }}>{wha.name}</h3>
                    <span className="sv-tag">{wha.tag}</span>
                  </div>
                  <p style={{ maxWidth: "36em" }}>{wha.desc}</p>
                </a>
                <a href="#contact" className="sv-work-card" style={{ flex: "4 1 300px", marginTop: "160px" }}>
                  <div className="sv-img sv-img-r sv-mb" style={v(0)}>
                    <Shot w={maaKali} ratio="4 / 5" />
                  </div>
                  <span className="sv-tag" style={{ display: "block", marginTop: "20px" }}>
                    {maaKali.tag}
                  </span>
                  <h3 style={{ marginTop: "8px", fontSize: "32px" }}>{maaKali.name}</h3>
                  <p>{maaKali.desc}</p>
                </a>
              </div>

              <div className="sv-work-row" style={{ marginTop: "96px", alignItems: "flex-end" }}>
                <a href="#contact" className="sv-work-card" style={{ flex: "4 1 300px" }}>
                  <span className="sv-tag" style={{ display: "block" }}>
                    {skippy.tag}
                  </span>
                  <h3
                    style={{
                      margin: "8px 0 20px",
                      fontFamily: "var(--f-display)",
                      fontWeight: 300,
                      fontSize: "44px",
                      lineHeight: 0.95,
                      letterSpacing: "-0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    Skippy
                    <br />
                    Education
                  </h3>
                  <div className="sv-img sv-img-l sv-mb" style={v(0)}>
                    <Shot w={skippy} ratio="1 / 1" />
                  </div>
                  <p style={{ marginTop: "14px" }}>{skippy.desc}</p>
                </a>
                <a href="#contact" className="sv-work-card" style={{ flex: "6 1 440px" }}>
                  <div className="sv-img sv-img-r sv-mb" style={v(0)}>
                    <Shot w={didveri} ratio="3 / 2" />
                  </div>
                  <div className="sv-work-meta sv-fade" style={v(1)}>
                    <h3 style={{ fontWeight: 800, fontSize: "40px", letterSpacing: "0.02em" }}>{didveri.name}</h3>
                    <span className="sv-tag">{didveri.tag}</span>
                  </div>
                  <p>{didveri.desc}</p>
                </a>
              </div>

              <div className="sv-work-more">
                <a href="#contact" className="sv-work-card sv-img sv-img-l sv-mb" style={{ ...v(0), flex: "1 1 520px" }}>
                  <Shot w={migration} ratio="21 / 8" />
                </a>
                <div className="sv-fade" style={{ ...v(1), flex: "0 1 380px" }}>
                  <span className="sv-tag" style={{ display: "block" }}>
                    {migration.tag}
                  </span>
                  <h3
                    style={{
                      margin: "8px 0 0",
                      fontFamily: "var(--f-head)",
                      fontWeight: 700,
                      fontSize: "36px",
                      lineHeight: 1.05,
                    }}
                  >
                    {migration.name}
                  </h3>
                  <p style={{ margin: "10px 0 0", color: "var(--mist)", fontSize: "15px" }}>{migration.desc}</p>
                  <p className="sv-tag" style={{ margin: "28px 0 0", color: "var(--mist)" }}>
                    ALSO TRUSTED BY
                  </p>
                  <ul className="sv-clientlist">
                    {moreClients.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="sv-link" style={{ marginTop: "24px" }}>
                    Start your project
                  </a>
                </div>
              </div>
            </div>

            <div className="sv-m-only">
              <WorkSwipe count={work.length}>
                {work.map((w, i) => (
                  <a key={w.name} href="#contact" className="sv-work-card sv-fade" style={v(i)}>
                    <div className="sv-img sv-mb">
                      <Shot w={w} ratio="4 / 5" />
                    </div>
                    <span className="sv-tag">{w.tag}</span>
                    <h3>{w.name}</h3>
                    <p>{w.short}</p>
                  </a>
                ))}
              </WorkSwipe>
            </div>
          </div>
        </section>

        {/* ── 05 impact ── */}
        <section id="impact" aria-label="Impact" className="sv-impact sv-morph" data-reveal>
          <div className="sv-inner sv-exit">
            <p className="sv-kicker sv-fade">05 — IMPACT</p>
            <div className="sv-impact-top">
              <p className="sv-big sv-mb">
                <span className="sv-mask">
                  <span className="sv-up" style={v(0)}>
                    <CountUp to={200.2} decimals={1} suffix="K" span={0.7} />
                  </span>
                </span>
              </p>
              <div className="sv-impact-note sv-fade" style={v(2)}>
                <span className="sv-label">VIEWS ON ONE CAROUSEL</span>
                <p>
                  Posted for What&apos;s Happening Australia to announce Albatross Nepal&apos;s Australia tour. 877
                  interactions, almost all on Instagram.
                </p>
              </div>
            </div>
            <div className="sv-impact-row">
              <div>
                <p className="n sv-mb sv-display" style={{ fontWeight: 800 }}>
                  <span className="sv-mask">
                    <span className="sv-up" style={v(1)}>
                      <CountUp to={13} pad={2} />
                    </span>
                  </span>
                </p>
                <p className="t sv-fade" style={v(2)}>
                  brands served across Nepal, Australia and the US
                </p>
              </div>
              <div>
                <p className="n sv-mb sv-display" style={{ fontWeight: 300 }}>
                  <span className="sv-mask">
                    <span className="sv-up" style={v(2)}>
                      <CountUp to={10} pad={2} />
                    </span>
                  </span>
                </p>
                <p className="t sv-fade" style={v(3)}>
                  websites and platforms launched
                </p>
              </div>
              <div>
                <p className="n sv-mb sv-syne" style={{ fontWeight: 800, letterSpacing: "-0.04em" }}>
                  <span className="sv-mask">
                    <span className="sv-up" style={v(3)}>
                      <CountUp to={5} pad={2} />
                    </span>
                  </span>
                </p>
                <p className="t sv-fade" style={v(4)}>
                  brands whose social media we run
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 06 studio ── */}
        <section id="studio" aria-label="Studio" className="sv-bg-ink sv-studio sv-morph" data-reveal style={{ overflow: "hidden" }}>
          <div className="sv-inner sv-exit">
            <div className="sv-studio-head">
              <p className="sv-kicker sv-fade">06 — STUDIO</p>
              <h2 className="sv-h2 sv-mb">
                <span className="sv-mask sv-kr a">
                  <span className="sv-up" style={v(0)}>
                    Not just digital.
                  </span>
                </span>
                <span className="b">
                  <span className="sv-mask sv-kl">
                    <span className="sv-up" style={v(1)}>
                      Built
                    </span>
                  </span>
                  <span className="sv-mask sv-kl">
                    <span className="sv-up" style={v(2)}>
                      to last.
                    </span>
                  </span>
                </span>
              </h2>
            </div>
            <figure className="sv-studio-fig">
              <div aria-hidden="true" className="frame" />
              <div className="pic sv-img sv-img-r sv-mb" style={v(2)}>
                <Image
                  className="sv-kb"
                  src="/eternal/crown-detail.webp"
                  alt="Close-up of the crown and champagne mast of The Eternal Form"
                  width={1200}
                  height={900}
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
            </figure>
            <div className="sv-studio-copy">
              <p className="sv-fade" style={v(0, 300)}>
                AI, software, websites, creative design and marketing under one team in Bhaktapur, Nepal, working with
                businesses in Nepal, Australia and the US.
              </p>
              <ul className="sv-ticks">
                <li className="sv-fade" style={v(4)}>
                  Direct access to the people doing the work
                </li>
                <li className="sv-fade" style={v(5)}>
                  Clear timelines and pricing before we start
                </li>
                <li className="sv-fade" style={v(6)}>
                  Support after launch
                </li>
                <li className="sv-fade" style={v(7)}>
                  Technology planned around how your business grows
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── 07 process ── */}
        <section id="process" aria-label="Process" className="sv-section sv-bg-navy sv-process sv-morph" data-reveal>
          <div className="sv-inner sv-exit" style={{ paddingBottom: "136px" }}>
            <div className="sv-proc-head">
              <div>
                <p className="sv-kicker sv-fade">07 — PROCESS</p>
                <h2 className="sv-h2 sv-display sv-mb">
                  <span className="sv-mask sv-kr a">
                    <span className="sv-up" style={v(0)}>
                      <span className="ln-a">From</span> <span className="ln-a">possibility</span>
                    </span>
                  </span>
                  <span className="sv-mask sv-kl b">
                    <span className="sv-up" style={v(1)}>
                      to reality.
                    </span>
                  </span>
                </h2>
              </div>
              <p id="process-pct" className="sv-tag" aria-hidden="true" style={{ margin: 0 }}>
                PROGRESS 00%
              </p>
            </div>
            <ProcessTrack items={steps} />
          </div>
        </section>

        {/* ── 08 contact + 09 booking ── */}
        <section id="contact" aria-label="Start a project" className="sv-section sv-bg-ink sv-contact sv-morph" data-reveal>
          <div className="sv-inner">
            <div aria-hidden="true" className="sv-contact-art sv-par">
              <Image
                className="sv-float2 sv-mb"
                src="/eternal/opened.webp"
                alt=""
                width={1200}
                height={1200}
                sizes="(max-width: 760px) 340px, 44vw"
              />
            </div>
            <p className="sv-kicker sv-fade rel">08 — CONTACT</p>
            <h2 className="sv-h2 sv-display sv-mb rel">
              <span className="sv-mask sv-kl a">
                <span className="sv-up" style={v(0)}>
                  <span className="w">Ready</span> <span className="w">to build</span>
                </span>
              </span>
              <span className="sv-mask sv-kr b">
                <span className="sv-up" style={v(1)}>
                  <span className="w">what&apos;s</span> <span className="w">next?</span>
                </span>
              </span>
            </h2>
            <p className="sv-contact-lead sv-fade rel" style={v(2)}>
              Let&apos;s turn your next big idea into something real.
            </p>
            <div className="sv-contact-ctas sv-fade rel" style={v(3)}>
              <a href="#contact-form" className="sv-btn">
                Start a Project
                <ArrowUpRight />
              </a>
              <a href="#book" className="sv-btn-ghost">
                Book a free 30-minute consultation
              </a>
            </div>

            <ContactForm />

            <div className="sv-contact-info sv-fade" style={v(5)}>
              <a href={site.whatsapp.link()} target="_blank" rel="noopener">
                <span className="sv-label">WHATSAPP / PHONE</span>
                <span className="v">{site.whatsapp.display}</span>
              </a>
              {site.email ? (
                <a href={`mailto:${site.email}`}>
                  <span className="sv-label">EMAIL</span>
                  <span className="v">
                    <BreakableEmail email={site.email} />
                  </span>
                </a>
              ) : null}
              <div>
                <span className="sv-label">STUDIO</span>
                <span className="v">{site.address}</span>
              </div>
            </div>

            <div id="book" className="sv-book sv-fade" style={v(6)}>
              <div>
                <p className="sv-kicker">09 — BOOK A CALL</p>
                <h3>Book a free 30-minute consultation</h3>
                <p className="sv-book-copy">
                  Pick a day, then choose a time that suits you. You&apos;ll get a confirmation by email.
                </p>
                <p className="sv-tag" style={{ margin: "14px 0 0" }}>
                  30 MIN · FREE · NO OBLIGATION
                </p>
              </div>
              <BookingPicker />
            </div>
          </div>
          <div aria-hidden="true" className="sv-wm-outline sv-wm">
            <span className="sv-d-only">SHASVADA</span>
            <span className="sv-m-only">SHAS</span>
          </div>
        </section>
      </main>

      <footer id="footer" className="sv-footer" data-reveal>
        <div aria-hidden="true" className="sv-wm-solid sv-wm">
          <span>
            <span className="sv-d-only">SHASVADA</span>
            <span className="sv-m-only">SHAS</span>
          </span>
        </div>
        <div aria-hidden="true" className="sv-wm-solid sv-wm sv-m-only" style={{ height: "auto", lineHeight: 0.92 }}>
          VADA
        </div>
        <div className="sv-foot-cols sv-fade">
          <div className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo */}
            <img src="/brand/lockup-silver.svg" alt="Shasvada Infotech" width={120} height={30} />
            <p>Eternal competence. AI, software, design and marketing from Bhaktapur, Nepal.</p>
          </div>
          <nav aria-label="Footer" className="narrow">
            <span className="sv-label">NAVIGATE</span>
            <a href="#top">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="wide">
            <span className="sv-label">SERVICES</span>
            <span className="item">AI and automation</span>
            <span className="item">Web and digital experiences</span>
            <span className="item">Software and apps</span>
            <span className="item">Brand identity and UI/UX</span>
            <span className="item">SEO, social and ads</span>
            <span className="item">Hosting and support</span>
          </div>
          <div className="wide">
            <span className="sv-label">CONTACT</span>
            <a href={site.whatsapp.link()} target="_blank" rel="noopener">
              WhatsApp {site.whatsapp.display}
            </a>
            {site.email ? (
              <a href={`mailto:${site.email}`} style={{ overflowWrap: "break-word" }}>
                <BreakableEmail email={site.email} />
              </a>
            ) : null}
            <span className="item">Bhaktapur, Nepal</span>
          </div>
          {socials.length ? (
            <nav aria-label="Social" className="narrow">
              <span className="sv-label">FOLLOW</span>
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener">
                  {s.label}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
        <div className="sv-foot-base">
          <span>© {year} SHASVADA INFOTECH</span>
          <span>
            <span className="sv-d-only">27.6710° N, 85.4298° E</span>
            <span className="sv-m-only">27.67°N 85.43°E</span>
          </span>
        </div>
      </footer>
    </div>
  );
}

/** An email address that may wrap before the "@" rather than mid-word. */
function BreakableEmail({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at <= 0) return <>{email}</>;
  return (
    <>
      {email.slice(0, at)}
      <wbr />
      {email.slice(at)}
    </>
  );
}
