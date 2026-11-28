import Image from "next/image";
import Link from "next/link";
import {
  about,
  clientGets,
  clientPath,
  closing,
  comparison,
  faq,
  footer,
  header,
  hero,
  noTemplate,
  pain,
  problems,
  resultAreas,
  solution,
  systemOwner,
  timeline,
  value,
  video,
  whoFor,
} from "@/content/site";
import { getAsset, inkPanelStyle } from "@/content/assets";
import { Constellation } from "@/components/Constellation";
import { CookieBanner } from "@/components/CookieBanner";
import { HeroArt, NoTemplateArt } from "@/components/HeroArt";
import { MediaSlot } from "@/components/MediaSlot";
import { PageEffects } from "@/components/PageEffects";
import { Cta, CtaRow, Logo, Marked, Open } from "@/components/ui";
import {
  Calendar,
  Chat,
  Check,
  Cross,
  Diamond,
  Facebook,
  Funnel,
  Gears,
  Handshake,
  Magnet,
  Play,
  Plus,
  Scale,
  Script,
  Search,
  StarMark,
  Target,
  Users,
  Wave,
} from "@/components/Icons";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function Home() {
  return (
    <>
      <PageEffects />

      {/* 1. Header — client links hidden at launch */}
      <header className="header">
        <div className="container header__inner">
          <Logo />
          <nav className="header__nav" aria-label="Chính">
            {header.nav.map((n) => (
              <Link key={n.label} href={n.href} className="header__link">
                {n.label}
              </Link>
            ))}
            <Cta small />
          </nav>
        </div>
      </header>

      <main>
        {/* 2. Hero — key-figure row and client logo strip hidden at launch */}
        <section className="hero">
          <div className="container hero__grid">
            <div>
              <span className="eyebrow" data-hero>
                {hero.eyebrow}
              </span>
              <h1 className="h1 hero__title" data-hero>
                {hero.title}
              </h1>
              <p className="lead hero__sub" data-hero>
                {hero.sub}
              </p>
              <ul className="hero__list" data-hero>
                {hero.bullets.map((b) => (
                  <li key={b.text}>
                    <span>
                      {b.text} {b.open && <Open>{b.open}</Open>}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="cta-row" data-hero>
                <Cta />
              </div>
              <p className="hero__pilot" data-hero>
                {hero.pilot}
              </p>
            </div>
            <div className="hero__art">
              <MediaSlot slot="heroArt" aspect="1 / 1" priority fallback={<HeroArt />} />
            </div>
          </div>
        </section>

        {/* 3. Video */}
        <section className="section--tight">
          <div className="container center">
            <h2 className="h2" data-reveal style={{ maxWidth: 900, marginInline: "auto" }}>
              <Marked text={video.title} word="lựa chọn nổi bật" />
            </h2>
            <div className="video-slot" data-reveal role="img" aria-label="Chỗ dành cho video của nhà đồng sáng lập">
              {getAsset("cofounderVideo").poster && (
                <Image className="video-slot__poster" src={getAsset("cofounderVideo").poster!} alt="" fill sizes="(min-width: 1180px) 1180px, 100vw" />
              )}
              <div className="video-slot__play">
                <Play />
              </div>
              <Open>{video.open}</Open>
            </div>
            <CtaRow center />
          </div>
        </section>

        {/* 4. Three problems */}
        <section className="section--tight">
          <div className="container">
            <div className="panel-cream">
              <h2 className="h2" data-reveal style={{ maxWidth: 760 }}>
                {problems.title}
              </h2>
              <div className="problems">
                {problems.items.map((p, i) => {
                  const Icon = [Magnet, Wave, Scale][i];
                  return (
                    <div className="problem" key={p.title} data-reveal>
                      <div className="problem__label">
                        <span className="problem__icon">
                          <Icon />
                        </span>
                        {p.title}
                      </div>
                      <p className="problem__text">{cap(p.text)}</p>
                    </div>
                  );
                })}
              </div>
              <Open block>{problems.open}</Open>
            </div>
          </div>
        </section>

        {/* 5. The pain in detail */}
        <section className="section--tight">
          <div className="container">
            <div className="panel-ink" data-reveal style={inkPanelStyle()}>
              <span className="star-badge" aria-hidden>
                <StarMark size={22} />
              </span>
              <h2 className="h2" style={{ color: "#fff", maxWidth: 720, paddingRight: 48 }}>
                {pain.title}
              </h2>
              <p className="pain__body" style={{ color: "var(--on-ink-muted)" }}>
                {pain.text}
              </p>
            </div>
          </div>
        </section>

        {/* 6. Solution preview */}
        <section className="section--tight">
          <div className="container split">
            <p className="solution__text" data-reveal>
              {solution.text}
            </p>
            <div data-reveal>
              <MediaSlot slot="solutionPhoto" />
            </div>
          </div>
        </section>

        {/* 7. Five steps to growth — pinned constellation scroll animation */}
        <Constellation />

        {/* 8. No template solution */}
        <section className="section">
          <div className="container split">
            <div>
              <h2 className="h2" data-reveal>
                <Marked text={noTemplate.title} word="khuôn mẫu" />
              </h2>
              <p className="lead" style={{ marginTop: 16 }} data-reveal>
                {noTemplate.text}
              </p>
              <CtaRow />
            </div>
            <div data-reveal>
              <MediaSlot slot="noTemplateArt" fallback={<NoTemplateArt />} />
            </div>
          </div>
        </section>

        {/* 9. Four result areas */}
        <section className="section--tight">
          <div className="container">
            <h2 className="h2 center" data-reveal style={{ maxWidth: 820, marginInline: "auto" }}>
              <Marked text={resultAreas.title} word="ổn định" />
            </h2>
            <div className="grid-4">
              {resultAreas.items.map((r, i) => {
                const Icon = [Diamond, Gears, Funnel, Handshake][i];
                return (
                  <div className="card" key={r.title} data-reveal>
                    <div className="card__icon">
                      <Icon />
                    </div>
                    <h3>{r.title}</h3>
                    <ul className="checks">
                      {r.points.map((pt) => (
                        <li key={pt}>
                          <Check size={20} />
                          <span>{cap(pt)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. From self-employed to system owner */}
        <section className="section--tight">
          <div className="container">
            <div className="panel-ink split" data-reveal style={inkPanelStyle()}>
              <span className="star-badge" aria-hidden>
                <StarMark size={22} />
              </span>
              <MediaSlot slot="systemOwnerPhoto" />
              <div className="on-ink">
                <h2 className="h2">{systemOwner.title}</h2>
                <p style={{ marginTop: 16, fontSize: 17 }}>{systemOwner.text}</p>
                <div className="cta-row">
                  <Cta />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. What clients get */}
        <section className="section">
          <div className="container">
            <h2 className="h2 center" data-reveal style={{ maxWidth: 760, marginInline: "auto" }}>
              <Marked text={clientGets.title} word="Stella" />
            </h2>
            <div className="center" style={{ marginTop: 14 }}>
              <Open>{clientGets.open}</Open>
            </div>
            <div className="grid-3">
              {clientGets.items.map((c, i) => {
                const Icon = [Search, Chat, Calendar, Script, Funnel, Target][i];
                return (
                  <div className="card" key={c.title} data-reveal>
                    <div className="card__icon">
                      <Icon />
                    </div>
                    <h3>{c.title}</h3>
                    <p>{cap(c.text)}</p>
                  </div>
                );
              })}
            </div>
            <CtaRow center />
          </div>
        </section>

        {/* 12. Comparison */}
        <section className="section--tight">
          <div className="container">
            <h2 className="h2" data-reveal>
              <Marked text={comparison.title} word="cần gì" />
            </h2>
            <div className="compare">
              {comparison.columns.map((col, ci) => {
                const stella = ci === 2;
                return (
                  <div className={stella ? "compare__col compare__col--stella" : "compare__col"} key={col} data-reveal>
                    <div className="compare__head">
                      <span className="badge">{stella ? <StarMark size={20} /> : ci === 0 ? <Users size={20} /> : <Funnel size={20} />}</span>
                      {col}
                    </div>
                    <ul className="compare__list">
                      {comparison.rows.map((row) => (
                        <li key={row[ci]}>
                          {stella ? <Check size={20} /> : <Cross size={20} />}
                          <span>{row[ci]}</span>
                        </li>
                      ))}
                    </ul>
                    {stella && (
                      <div className="cta-row" style={{ marginTop: 24 }}>
                        <Cta small />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <Open block>{comparison.open}</Open>
          </div>
        </section>

        {/* 13. Who it is for */}
        <section className="section" id="doi-tuong">
          <div className="container">
            <h2 className="h2" data-reveal>
              <Marked text={whoFor.title} word="không" />
            </h2>
            <div className="fit">
              <div className="fit__box fit__box--yes" data-reveal>
                <span className="fit__icon">
                  <Check size={20} />
                </span>
                <p>{whoFor.fit}</p>
              </div>
              <div className="fit__box fit__box--no" data-reveal>
                <span className="fit__icon">
                  <Cross size={20} />
                </span>
                <p>{whoFor.notFit}</p>
              </div>
            </div>
            <Open block>{whoFor.open}</Open>
            <div style={{ marginTop: 24 }}>
              <a className="btn-ghost" href="#cau-hoi">
                {whoFor.more}
              </a>
            </div>
          </div>
        </section>

        {/* 14. Case studies — hidden at launch */}

        {/* 15. Value statement */}
        <section className="section--tight">
          <div className="container">
            <h2 className="h2 center" data-reveal style={{ maxWidth: 900, marginInline: "auto" }}>
              <Marked text={value.title} word="chốt khách dễ hơn" />
            </h2>
            <div className="panel-ink split" style={{ marginTop: 40, ...inkPanelStyle() }} data-reveal>
              <MediaSlot slot="valuePhoto" />
              <div className="on-ink">
                <h3 className="h3">
                  {value.sub} <Open>{value.subOpen}</Open>
                </h3>
                <div className="stats">
                  {value.stats.map((s) => (
                    <div className="stat" key={s.label}>
                      <div className="stat__value">
                        {s.prefix && <small>{s.prefix}</small>}
                        <span data-count={s.value}>{s.value}</span>
                        {s.suffix && <small>{s.suffix}</small>}
                      </div>
                      <div className="stat__label">{s.label}</div>
                    </div>
                  ))}
                </div>
                <p className="value__extra">
                  <StarMark size={18} style={{ color: "var(--gold)" }} /> {value.extra}
                </p>
                <p className="value__note">
                  {value.note} <Open>{value.noteOpen}</Open>. {value.disclaimer}
                </p>
                <div className="cta-row">
                  <Cta />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 16. Four-step client path */}
        <section className="section">
          <div className="container">
            <h2 className="h2 center" data-reveal>
              <Marked text={clientPath.title} word="Stella" />
            </h2>
            <div className="path">
              {clientPath.items.map((c, i) => (
                <div className="path__item" key={c.title} data-reveal>
                  <div className="path__num" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{cap(c.text)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 17. Testimonials — hidden at launch */}

        {/* 18. About us */}
        <section className="section--tight">
          <div className="container split">
            <div>
              <h2 className="h2" data-reveal>
                {about.title}
              </h2>
              <p className="lead" style={{ marginTop: 16 }} data-reveal>
                {about.text}
              </p>
              <CtaRow />
            </div>
            <div data-reveal>
              <MediaSlot slot="teamPhoto" />
            </div>
          </div>
        </section>

        {/* 19. Timeline */}
        <section className="section">
          <div className="container">
            <h2 className="h2 center" data-reveal>
              {timeline.title}
            </h2>
            <div className="timeline">
              <svg className="timeline__road" viewBox="0 0 1100 380" preserveAspectRatio="none" aria-hidden>
                <path d="M20 340 C 220 340, 260 120, 470 130 S 760 300, 900 200 S 1040 90, 1090 60" fill="none" stroke="#F0E2CB" strokeWidth="26" strokeLinecap="round" />
                <path className="road-line" d="M20 340 C 220 340, 260 120, 470 130 S 760 300, 900 200 S 1040 90, 1090 60" fill="none" stroke="#F2B04B" strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray="1" />
              </svg>
              <div className="timeline__items">
                {timeline.items.map((t) => (
                  <div className="milestone" key={t} data-reveal>
                    <span className="milestone__year">20__</span>
                    <div>
                      <Open>{t}</Open>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 20. FAQ */}
        <section className="section--tight" id="cau-hoi">
          <div className="container">
            <h2 className="h2 center" data-reveal>
              {faq.title}
            </h2>
            <div className="faq">
              {faq.items.map((f) => (
                <details key={f.q} data-reveal>
                  <summary>
                    {f.q}
                    <span className="plus" aria-hidden>
                      <Plus size={18} />
                    </span>
                  </summary>
                  <div className="faq__answer">
                    {f.link ? (
                      <>
                        Xem danh sách ở phần <a href={f.link}>“Stella không dành cho tất cả mọi người”</a>.
                      </>
                    ) : (
                      f.a
                    )}{" "}
                    {f.open && <Open>{f.open}</Open>}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 21. Closing call */}
        <section className="section--tight">
          <div className="container">
            <div className="panel-ink split" data-reveal style={inkPanelStyle()}>
              <span className="star-badge" aria-hidden>
                <StarMark size={22} />
              </span>
              <MediaSlot slot="closingPhoto" />
              <div className="on-ink">
                <h2 className="h2">{closing.title}</h2>
                <p style={{ marginTop: 16, fontSize: 17 }}>{closing.text}</p>
                <div className="cta-row">
                  <Cta />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 22. Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div style={{ display: "grid", gap: 14, justifyItems: "start" }}>
              <Logo />
              <span className="fb-link">
                <Facebook /> Facebook <Open>{footer.facebookOpen}</Open>
              </span>
            </div>
            <div className="footer__notes">
              <p>{footer.disclaimer}</p>
              <p>{footer.businessOnly}</p>
              <p>
                {footer.project} {footer.ownerOpen}: <Open>owner</Open> Liên hệ: <Open>{footer.contactOpen}</Open>
              </p>
              <Open>{footer.legalOpen}</Open>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© Stella</span>
            <nav className="footer__links" aria-label="Pháp lý">
              {footer.links.map((l) => (
                <a key={l} href="#" aria-disabled="true">
                  {l}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>

      {/* 23. Cookie banner (UI only, no tracking loaded) */}
      <CookieBanner />
    </>
  );
}
