import Image from "next/image";
import Link from "next/link";
import { getAsset } from "@/content/assets";
import { getCopy } from "@/lib/locale";
import { LangSwitch } from "@/components/LangSwitch";
import { PageEffects } from "@/components/PageEffects";
import { Cta, Logo, Open } from "@/components/ui";
import { Plus } from "@/components/Icons";

export default async function Home() {
  const { lang, t } = await getCopy();
  const { clientGets, closing, faq, footer, header, hero, operations, problems, process, strategy, team, testimonials, whoFor, ui } = t;
  const heroPhoto = getAsset("heroPhoto");
  const heroBg = getAsset("heroBg");
  const strategyPhoto = getAsset("strategyPhoto");
  const opsPhoto = getAsset("opsPhoto");
  const opsBg = getAsset("opsBg");
  const processPhoto = getAsset("processPhoto");
  const brandMark = getAsset("brandMark");
  const teamPhotos = [getAsset("team1"), getAsset("team2"), getAsset("team3"), getAsset("team4")];

  return (
    <>
      <PageEffects />

      <header className="header">
        <div className="container header__inner">
          <Logo label={ui.logoAria} />
          <nav className="header__nav" aria-label={ui.navLabel}>
            <LangSwitch lang={lang} label={ui.langLabel} />
            {header.nav.map((n) =>
              n.href.startsWith("/") ? (
                <Cta key={n.label} small label={n.label} />
              ) : (
                <Link key={n.label} href={n.href} className="header__link">
                  {n.label}
                </Link>
              ),
            )}
          </nav>
        </div>
      </header>

      <main>
        {/* Hero — brown block, brand-first, floating cards */}
        <section className="hero">
          {heroBg.src && (
            <Image className="hero__bg" src={heroBg.src} alt="" fill sizes="100vw" priority />
          )}
          <div className="container hero__grid">
            <div>
              <div className="hero__brand" data-hero>
                Stella
              </div>
              <h1 className="h1 hero__title" data-hero>
                {hero.title}
              </h1>
              <p className="lead hero__sub" data-hero>
                {hero.sub}
              </p>
              <p className="lead hero__supporting" data-hero>
                {hero.supporting}
              </p>
              <div className="cta-row" data-hero>
                <Cta label={hero.cta} />
              </div>
              <p className="hero__pilot" data-hero>
                {hero.pilot}
              </p>
            </div>

            <div className="hero__stage" data-hero>
              <div className="float-card float-card--avatars" aria-hidden>
                {teamPhotos.slice(0, 3).map((p, i) =>
                  p.src ? (
                    <Image key={i} src={p.src} alt="" width={36} height={36} />
                  ) : null,
                )}
                <em>{ui.teamMore}</em>
              </div>

              <div className="float-card float-card--stat">
                <strong>{hero.floatStat.value}</strong>
                <span>{hero.floatStat.label}</span>
              </div>

              <div className="hero__photo">
                {heroPhoto.src && (
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt ?? ""}
                    width={heroPhoto.width}
                    height={heroPhoto.height}
                    priority
                    sizes="(min-width: 960px) 460px, 90vw"
                  />
                )}
              </div>

              <div className="float-card float-card--chart" aria-hidden>
                <svg viewBox="0 0 160 64" fill="none">
                  <path
                    d="M4 48 C 28 46, 36 28, 56 30 S 92 52, 112 24 S 140 10, 156 14"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="156" cy="14" r="4" fill="white" />
                </svg>
                <span>{hero.floatChartLabel}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Strategy */}
        <section className="section strategy" id={strategy.id}>
          <div className="container strategy__grid">
            <div className="strategy__media" data-reveal>
              <div className="strategy__photo">
                {strategyPhoto.src && (
                  <Image
                    src={strategyPhoto.src}
                    alt={strategyPhoto.alt ?? ""}
                    width={strategyPhoto.width}
                    height={strategyPhoto.height}
                    sizes="(min-width: 900px) 420px, 90vw"
                  />
                )}
                <p className="strategy__quote">{strategy.quote}</p>
              </div>
            </div>
            <div className="strategy__copy" data-reveal>
              <h2 className="h2">{strategy.title}</h2>
              <p className="lead">{strategy.text}</p>
              <div className="milestone-stack">
                {strategy.milestones.map((m) => (
                  <div className="milestone-chip" key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Operations — lavender */}
        <section className="section operations">
          {opsBg.src && (
            <Image className="operations__bg" src={opsBg.src} alt="" fill sizes="100vw" />
          )}
          <div className="container">
            <div className="operations__intro" data-reveal>
              <h2 className="h2">{operations.title}</h2>
              <p className="lead" style={{ marginTop: 14 }}>
                {operations.text}
              </p>
            </div>
            <div className="ops-grid">
              <div className="ops-card ops-card--photo" data-reveal>
                {opsPhoto.src && (
                  <Image
                    src={opsPhoto.src}
                    alt={opsPhoto.alt ?? ""}
                    width={opsPhoto.width}
                    height={opsPhoto.height}
                    sizes="(min-width: 820px) 55vw, 100vw"
                  />
                )}
              </div>
              <div className="ops-card ops-card--stack" data-reveal>
                <div
                  className="progress-card"
                  data-progress
                  style={{ ["--progress" as string]: `${operations.progressValue}%` }}
                >
                  <div className="progress-card__label">
                    <span>{operations.progressLabel}</span>
                    <span>{operations.progressValue}%</span>
                  </div>
                  <div className="progress-card__track">
                    <div className="progress-card__fill" />
                  </div>
                </div>
                {operations.cards.map((c) => (
                  <div className="ops-mini" key={c.title}>
                    <h3 className="h3">{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section process" id={process.id}>
          <div className="container">
            <div className="process__head" data-reveal>
              <h2 className="h2">{process.title}</h2>
              <p className="lead" style={{ marginTop: 14 }}>
                {process.text}
              </p>
            </div>
            <div className="process__stage">
              {process.steps.map((s, i) => (
                <div className={`step-float step-float--${i + 1}`} key={s.num} data-reveal>
                  <div className="step-float__num">{s.num}</div>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
              <div className="process__photo" data-reveal>
                {processPhoto.src && (
                  <Image
                    src={processPhoto.src}
                    alt={processPhoto.alt ?? ""}
                    width={processPhoto.width}
                    height={processPhoto.height}
                    sizes="(min-width: 960px) 40vw, 100vw"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section team" id={team.id}>
          <div className="container">
            <div className="team__head" data-reveal>
              <h2 className="h2">{team.title}</h2>
              <p className="lead" style={{ marginTop: 14 }}>
                {team.text}
              </p>
            </div>
            <div className="team-grid">
              {team.members.map((m, i) => {
                const photo = teamPhotos[i];
                return (
                  <article className="team-card" key={m.name} data-reveal>
                    <div className="team-card__photo">
                      {photo?.src && (
                        <Image
                          src={photo.src}
                          alt={photo.alt ?? m.name}
                          width={photo.width}
                          height={photo.height}
                          sizes="(min-width: 900px) 25vw, 45vw"
                        />
                      )}
                    </div>
                    <div>
                      <h3>{m.name}</h3>
                      <p>{m.role}</p>
                      {m.open && <Open>{m.open}</Open>}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section testimonials">
          <div className="container">
            <div className="testimonials__head" data-reveal>
              <h2 className="h2">{testimonials.title}</h2>
            </div>
            <div className="t-track" data-reveal>
              {testimonials.items.map((t, i) => (
                <blockquote
                  key={t.name}
                  className={i === 1 ? "t-card t-card--active" : "t-card"}
                >
                  <p className="t-card__quote">{t.quote}</p>
                  <footer className="t-card__meta">
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                    {t.open && (
                      <div style={{ marginTop: 10 }}>
                        <Open>{t.open}</Open>
                      </div>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Problems (kept from Stella content) */}
        <section className="section--tight problems">
          <div className="container">
            <h2 className="h2" data-reveal style={{ maxWidth: 720 }}>
              {problems.title}
            </h2>
            <div className="problem-list">
              {problems.items.map((p) => (
                <div className="problem-item" key={p.title} data-reveal>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What clients get */}
        <section className="section gets">
          <div className="container">
            <h2 className="h2 center" data-reveal style={{ maxWidth: 720, marginInline: "auto" }}>
              {clientGets.title}
            </h2>
            <div className="gets-grid">
              {clientGets.items.map((c) => (
                <div className="get-card" key={c.title} data-reveal>
                  <h3 className="h3">{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
            <div className="cta-row center" data-reveal>
              <Cta label={t.cta} />
            </div>
          </div>
        </section>

        {/* Who for */}
        <section className="section--tight fit-section" id="doi-tuong">
          <div className="container">
            <h2 className="h2" data-reveal>
              {whoFor.title}
            </h2>
            <div className="fit">
              <div className="fit__box fit__box--yes" data-reveal>
                <span className="fit__icon" aria-hidden>
                  ✓
                </span>
                <p>{whoFor.fit}</p>
              </div>
              <div className="fit__box fit__box--no" data-reveal>
                <span className="fit__icon" aria-hidden>
                  ×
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

        {/* FAQ */}
        <section className="section--tight faq-section" id="cau-hoi">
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
                        {ui.faqSee} <a href={f.link}>“{whoFor.title}”</a>.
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

        {/* Closing */}
        <section className="closing">
          <div className="container" data-reveal>
            <h2 className="h2">{closing.title}</h2>
            <p className="lead">{closing.text}</p>
            <div className="cta-row center">
              <Cta label={closing.cta} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer__brand">
            <div className="footer__mark" aria-hidden>
              {brandMark.src && (
                <Image src={brandMark.src} alt="" width={96} height={96} />
              )}
            </div>
            <div className="footer__word">Stella</div>
          </div>
          <div className="footer__top">
            <div>
              <Logo light label={ui.logoAria} />
              <div className="footer__social" aria-label={ui.socialLabel}>
                {footer.social.map((s) => (
                  <a key={s} href="#" aria-disabled="true">
                    {s}
                  </a>
                ))}
              </div>
              <p style={{ marginTop: 14 }}>
                Facebook <Open>{footer.facebookOpen}</Open>
              </p>
            </div>
            <div className="footer__notes">
              <p>{footer.disclaimer}</p>
              <p>{footer.businessOnly}</p>
              <p>
                {footer.project} {footer.ownerOpen}: <Open>owner</Open> {ui.contact}{" "}
                <Open>{footer.contactOpen}</Open>
              </p>
              <Open>{footer.legalOpen}</Open>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© Stella</span>
            <nav className="footer__links" aria-label={ui.legalLabel}>
              {footer.links.map((l) => (
                <a key={l} href="#" aria-disabled="true">
                  {l}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>

    </>
  );
}
