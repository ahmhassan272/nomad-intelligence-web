'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

/* ──────────────── SVG ICONS ──────────────── */

function QrIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 18h1v3" />
    </svg>
  );
}
function WebIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
    </svg>
  );
}
function BotIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v4M8 16h0M16 16h0" />
    </svg>
  );
}
function AnalyticsIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M18 20V10M12 20V4M6 20v-6" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function ChevronDown() {
  return (
    <svg className="faq-chevron" viewBox="0 0 24 24" fill="none" strokeWidth="2">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 7L2 7" />
    </svg>
  );
}
function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}

const serviceIcons = { qr: QrIcon, web: WebIcon, bot: BotIcon, analytics: AnalyticsIcon };

/* ──────────────── INTERSECTION OBSERVER HOOK ──────────────── */

function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/* ──────────────── NAVBAR ──────────────── */

function Navbar() {
  const { lang, toggleLang, theme, toggleTheme, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container navbar-inner">
          <a href="#" className="navbar-logo">
            <Image src="/logo.png" alt="Nomad Intelligence" width={40} height={40} priority />
            <span>Nomad Intelligence</span>
          </a>

          <div className="navbar-links">
            <a href="#services" onClick={(e) => handleNavClick(e, '#services')}>{t.nav.services}</a>
            <a href="#pricing" onClick={(e) => handleNavClick(e, '#pricing')}>{t.nav.pricing}</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>{t.nav.contact}</a>

            <button className="lang-toggle" onClick={toggleLang} aria-label="Toggle language" id="lang-toggle">
              <span className={`lang-option ${lang === 'hu' ? 'active' : ''}`}>HU</span>
              <span className={`lang-option ${lang === 'en' ? 'active' : ''}`}>EN</span>
            </button>

            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme" id="theme-toggle">
              <div className="theme-toggle-track">
                <div className="theme-toggle-knob">
                  {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
                </div>
              </div>
            </button>

            <a
              href="mailto:nomadintelligence@outlook.com?subject=Ingyenes AI Audit"
              className="btn btn-primary nav-cta"
              id="nav-cta"
            >
              {t.nav.cta}
            </a>
          </div>

          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            id="hamburger"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <a href="#services" onClick={(e) => handleNavClick(e, '#services')}>{t.nav.services}</a>
        <a href="#pricing" onClick={(e) => handleNavClick(e, '#pricing')}>{t.nav.pricing}</a>
        <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>{t.nav.contact}</a>
        <button className="lang-toggle" onClick={toggleLang} aria-label="Toggle language">
          <span className={`lang-option ${lang === 'hu' ? 'active' : ''}`}>HU</span>
          <span className={`lang-option ${lang === 'en' ? 'active' : ''}`}>EN</span>
        </button>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          <div className="theme-toggle-track">
            <div className="theme-toggle-knob">
              {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
            </div>
          </div>
        </button>
        <a
          href="mailto:nomadintelligence@outlook.com?subject=Ingyenes AI Audit"
          className="btn btn-primary"
        >
          {t.nav.cta}
        </a>
      </div>
    </>
  );
}

/* ──────────────── HERO ──────────────── */

function Hero() {
  const { t } = useLanguage();

  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${2 + Math.random() * 4}px`,
    duration: `${8 + Math.random() * 12}s`,
    delay: `${Math.random() * 10}s`,
    opacity: 0.15 + Math.random() * 0.25,
  }));

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-grid" />
      </div>

      <div className="hero-particles">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          AI-Powered Restaurant Automation
        </div>

        <h1 className="hero-headline">
          <span className="line1">{t.hero.headline1}</span>
          <span className="line2">{t.hero.headline2}</span>
        </h1>

        <p className="hero-subtitle">{t.hero.subtitle}</p>

        <div className="hero-actions">
          <a
            href="mailto:nomadintelligence@outlook.com?subject=Ingyenes AI Audit"
            className="btn btn-primary"
            id="hero-cta"
          >
            {t.hero.cta}
            <ArrowRight />
          </a>
          <a href="#services" className="btn btn-secondary" id="hero-learn-more">
            {t.hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ──────────────── STATS ──────────────── */

function Stats() {
  const { t } = useLanguage();
  const ref = useReveal();

  return (
    <section className="section stats" id="stats">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <h2 className="section-title">{t.stats.title}</h2>
          <p className="section-subtitle">{t.stats.subtitle}</p>
        </div>
        <div className="stats-grid">
          {t.stats.items.map((item, i) => (
            <StatCard key={i} value={item.value} label={item.label} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ value, label, delay }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay * 150);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div className="stat-card reveal" ref={ref}>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* ──────────────── SERVICES ──────────────── */

function Services() {
  const { t } = useLanguage();
  const ref = useReveal();

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <h2 className="section-title">{t.services.title}</h2>
          <p className="section-subtitle">{t.services.subtitle}</p>
        </div>
        <div className="services-grid">
          {t.services.items.map((svc, i) => {
            const Icon = serviceIcons[svc.icon];
            return <ServiceCard key={i} icon={<Icon />} title={svc.title} description={svc.description} delay={i} />;
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, description, delay }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay * 120);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div className="service-card reveal" ref={ref}>
      <div className="service-icon">{icon}</div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{description}</p>
    </div>
  );
}

/* ──────────────── PROCESS ──────────────── */

function Process() {
  const { t } = useLanguage();
  const ref = useReveal();

  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <h2 className="section-title">{t.process.title}</h2>
          <p className="section-subtitle">{t.process.subtitle}</p>
        </div>
        <div className="process-steps">
          {t.process.steps.map((step, i) => (
            <ProcessStep key={i} step={step} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, delay }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay * 200);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div className="process-step reveal" ref={ref}>
      <div className="step-number">{step.number}</div>
      <h3 className="step-title">{step.title}</h3>
      <p className="step-desc">{step.description}</p>
    </div>
  );
}

/* ──────────────── PRICING ──────────────── */

function Pricing() {
  const { t } = useLanguage();
  const ref = useReveal();

  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <h2 className="section-title">{t.pricing.title}</h2>
          <p className="section-subtitle">{t.pricing.subtitle}</p>
        </div>
        <div className="pricing-grid">
          {t.pricing.plans.map((plan, i) => (
            <PricingCard key={i} plan={plan} badge={t.pricing.badge} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingCard({ plan, badge, delay }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay * 150);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div className={`pricing-card reveal ${plan.popular ? 'popular' : ''}`} ref={ref}>
      {plan.popular && <div className="pricing-badge">{badge}</div>}
      <h3 className="pricing-name">{plan.name}</h3>
      <p className="pricing-desc">{plan.description}</p>

      <div className="pricing-price-block">
        <div className="pricing-setup">
          <span className="pricing-amount">{plan.setupPrice}</span>
          <span className="pricing-label">{plan.setupLabel}</span>
        </div>
        <p className="pricing-plus">+</p>
        <div className="pricing-monthly">
          <div className="pricing-monthly-row">
            <span className="pricing-monthly-amount">{plan.monthlyPrice}</span>
            <span className="pricing-monthly-label">HUF / {plan.monthlyPeriod}</span>
          </div>
          <span className="pricing-optional">{plan.monthlyOptional}</span>
        </div>
      </div>

      <div className="pricing-features">
        {plan.features.map((feat, i) => (
          <div key={i} className="pricing-feature">
            <span className="pricing-check">
              <CheckIcon />
            </span>
            {feat}
          </div>
        ))}
      </div>

      <a
        href="mailto:nomadintelligence@outlook.com?subject=Ingyenes AI Audit"
        className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'} pricing-cta`}
        id={`pricing-cta-${plan.name.toLowerCase()}`}
      >
        {plan.cta}
      </a>
    </div>
  );
}

/* ──────────────── FAQ ──────────────── */

function FAQ() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(null);
  const ref = useReveal();

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <h2 className="section-title">{t.faq.title}</h2>
        </div>
        <div className="faq-list">
          {t.faq.items.map((item, i) => (
            <div key={i} className={`faq-item ${openIdx === i ? 'open' : ''}`}>
              <button
                className="faq-question"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                id={`faq-${i}`}
              >
                {item.q}
                <ChevronDown />
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────── CONTACT ──────────────── */

function Contact() {
  const { t } = useLanguage();
  const ref = useReveal();

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>{t.contact.subtitle}</h3>
            <p>{t.contact.orEmail}</p>

            <a href="mailto:nomadintelligence@outlook.com" className="contact-email-link" id="contact-email">
              <MailIcon />
              {t.contact.email}
            </a>

            <a
              href="mailto:nomadintelligence@outlook.com?subject=Ingyenes AI Audit"
              className="btn btn-primary"
              style={{ width: '100%', textAlign: 'center' }}
              id="contact-cta"
            >
              {t.contact.cta}
              <ArrowRight />
            </a>
          </div>

          <form
            className="contact-form"
            action={`mailto:nomadintelligence@outlook.com`}
            method="POST"
            encType="text/plain"
            id="contact-form"
          >
            <div className="form-group">
              <label htmlFor="contact-name">{t.contact.formName}</label>
              <input type="text" id="contact-name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email-input">{t.contact.formEmail}</label>
              <input type="email" id="contact-email-input" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-restaurant">{t.contact.formRestaurant}</label>
              <input type="text" id="contact-restaurant" name="restaurant" />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">{t.contact.formMessage}</label>
              <textarea id="contact-message" name="message" required />
            </div>
            <button type="submit" className="btn btn-primary form-submit" id="contact-submit">
              {t.contact.formSend}
              <ArrowRight />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ──────────────── FOOTER ──────────────── */

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Image src="/logo.png" alt="Nomad Intelligence" width={32} height={32} />
            <div className="footer-brand-text">
              <span className="footer-brand-name">Nomad Intelligence</span>
              <span className="footer-brand-tagline">{t.footer.tagline}</span>
            </div>
          </div>

          <div className="footer-links">
            <a href="mailto:nomadintelligence@outlook.com">{t.contact.emailLabel}: nomadintelligence@outlook.com</a>
          </div>
        </div>

        <div className="footer-bottom">{t.footer.rights}</div>
      </div>
    </footer>
  );
}

/* ──────────────── LANDING PAGE ──────────────── */

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
