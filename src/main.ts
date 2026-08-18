import './style.css'
import { dictionaries, LANGS, getInitialLang, setStoredLang, type Lang } from './i18n'
import { initTheme, toggleTheme } from './theme'

const STONE_CLASSES = ['marble-white', 'marble-black', 'granite', 'travertine', 'onyx', 'slate', 'quartzite', 'limestone']
const GALLERY_CLASSES = ['marble-white', 'travertine', 'granite', 'onyx', 'limestone', 'slate']

const iconSun = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`
const iconMoon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>`
const iconMenu = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`
const iconClose = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`
const iconPin = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12Z"/><circle cx="12" cy="9" r="2.4"/></svg>`
const iconPhone = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>`
const iconMail = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`
const iconClock = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`
const iconQuote = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.3 6C6.4 7.5 5 9.7 5 12.6c0 2.2 1.3 3.7 3.2 3.7 1.6 0 2.8-1.2 2.8-2.8 0-1.5-1-2.6-2.4-2.7.3-1.4 1.4-2.6 3-3.4L9.3 6Zm8.4 0c-2.9 1.5-4.3 3.7-4.3 6.6 0 2.2 1.3 3.7 3.2 3.7 1.6 0 2.8-1.2 2.8-2.8 0-1.5-1-2.6-2.4-2.7.3-1.4 1.4-2.6 3-3.4L17.7 6Z"/></svg>`
const iconDiamond = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 9h16M9 3h6l5 6-10 12L4 9l5-6Z"/></svg>`
const iconCheck = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>`
const iconChat = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H8l-4 4V5Z"/></svg>`
const iconDocument = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>`
const iconTool = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2 2.6-2.6Z"/></svg>`
const iconTruck = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7.5" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>`
const iconWhatsapp = `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16.04 3C9.37 3 3.98 8.39 3.98 15.06c0 2.66.87 5.13 2.35 7.13L4.5 29l7-1.8a12.02 12.02 0 0 0 4.54.9h.01c6.67 0 12.06-5.39 12.06-12.06C28.11 8.39 22.71 3 16.04 3Zm7.02 17.24c-.3.83-1.72 1.6-2.37 1.7-.6.09-1.36.13-2.2-.14-.5-.16-1.15-.37-1.98-.73-3.49-1.5-5.77-5.04-5.94-5.28-.17-.23-1.42-1.89-1.42-3.6 0-1.72.9-2.56 1.22-2.9.32-.35.7-.43.93-.43.23 0 .47 0 .67.01.21.01.5-.08.79.6.3.7 1 2.43 1.09 2.6.09.18.15.39.03.63-.12.23-.18.38-.36.58-.18.21-.38.46-.54.62-.18.18-.37.37-.16.72.21.35.94 1.55 2.02 2.51 1.39 1.24 2.56 1.62 2.91 1.8.35.18.56.15.76-.09.21-.24.88-1.03 1.11-1.38.23-.35.47-.29.79-.18.32.12 2.03.96 2.38 1.13.35.18.58.26.67.41.09.15.09.85-.2 1.68Z"/></svg>`
const iconInstagram = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/></svg>`

const PROCESS_ICONS = [iconChat, iconDocument, iconTool, iconTruck]
const WHATSAPP_NUMBER = '212662383537'
const PHONE_DISPLAY = '+212 662-383537'
const PHONE_TEL = '+212662383537'
const EMAIL_ADDRESS = 'contact@pierre-ayoub.ma'
const INSTAGRAM_URL = 'https://www.instagram.com/pierres.ourika'

let currentLang: Lang = getInitialLang()

function t() {
  return dictionaries[currentLang]
}

function renderNav(): string {
  const d = t()
  return `
    <a class="nav-link" data-scroll href="#stones">${d.nav.stones}</a>
    <a class="nav-link" data-scroll href="#services">${d.nav.services}</a>
    <a class="nav-link" data-scroll href="#gallery">${d.nav.gallery}</a>
    <a class="nav-link" data-scroll href="#why">${d.nav.about}</a>
    <a class="nav-link" data-scroll href="#contact">${d.nav.contact}</a>
  `
}

function renderLangSwitch(idPrefix: string): string {
  return `
    <div class="lang-switch" role="group" aria-label="${t().lang_label}">
      ${LANGS.map(
        (l) => `<button type="button" class="lang-btn${l.code === currentLang ? ' active' : ''}" data-lang="${l.code}" data-group="${idPrefix}" aria-pressed="${l.code === currentLang}">${l.label}</button>`
      ).join('')}
    </div>
  `
}

function render() {
  const d = t()
  const app = document.querySelector<HTMLDivElement>('#app')!

  app.innerHTML = `
    <a href="#main" class="skip-link">Skip to content</a>
    <header class="site-header">
      <div class="header-inner">
        <a href="#top" class="brand" data-scroll>
          <span class="brand-mark">${iconDiamond}</span>
          <span class="brand-name">PIERRE <em>D'AYOUB</em></span>
        </a>
        <nav class="main-nav" aria-label="Main">${renderNav()}</nav>
        <div class="header-actions">
          ${renderLangSwitch('desktop')}
          <button type="button" class="icon-btn theme-toggle" id="theme-toggle" aria-label="${d.theme.dark}">
            <span class="theme-icon theme-icon-sun">${iconSun}</span>
            <span class="theme-icon theme-icon-moon">${iconMoon}</span>
          </button>
          <a class="btn btn-primary btn-sm nav-cta" data-scroll href="#contact">${d.nav.cta}</a>
          <button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-label="${d.menu_toggle}" aria-expanded="false">
            <span class="menu-icon-open">${iconMenu}</span>
            <span class="menu-icon-close">${iconClose}</span>
          </button>
        </div>
      </div>
      <div class="mobile-menu" id="mobile-menu">
        <div class="mobile-menu-inner">
          <nav class="mobile-nav" aria-label="Mobile">${renderNav()}</nav>
          <a class="btn btn-primary" data-scroll href="#contact">${d.nav.cta}</a>
          ${renderLangSwitch('mobile')}
        </div>
      </div>
    </header>

    <main id="main">
      <section class="hero" id="top">
        <div class="hero-texture stone-tex marble-white" aria-hidden="true"></div>
        <div class="hero-inner">
          <p class="eyebrow reveal">${d.hero.eyebrow}</p>
          <h1 class="hero-title reveal">${d.hero.title}</h1>
          <p class="hero-subtitle reveal">${d.hero.subtitle}</p>
          <div class="hero-actions reveal">
            <a class="btn btn-primary" data-scroll href="#contact">${d.hero.cta_primary}</a>
            <a class="btn btn-outline" data-scroll href="#stones">${d.hero.cta_secondary}</a>
          </div>
        </div>
      </section>

      <section class="trust-bar">
        <div class="trust-inner">
          ${d.trust.items
            .map(
              (item) => `
            <div class="trust-item"><span class="trust-icon">${iconCheck}</span><span>${item}</span></div>`
            )
            .join('')}
        </div>
      </section>

      <section class="stats">
        <div class="stats-inner">
          <div class="stat reveal"><span class="stat-num">20+</span><span class="stat-label">${d.stats.years}</span></div>
          <div class="stat reveal"><span class="stat-num">500+</span><span class="stat-label">${d.stats.projects}</span></div>
          <div class="stat reveal"><span class="stat-num">8</span><span class="stat-label">${d.stats.types}</span></div>
          <div class="stat reveal"><span class="stat-num">300+</span><span class="stat-label">${d.stats.clients}</span></div>
        </div>
      </section>

      <section class="section" id="stones">
        <div class="section-head reveal">
          <p class="eyebrow">${d.stones.eyebrow}</p>
          <h2>${d.stones.title}</h2>
          <p class="section-sub">${d.stones.subtitle}</p>
        </div>
        <div class="stone-grid">
          ${d.stones.items
            .map(
              (s, i) => `
            <article class="stone-card reveal">
              <div class="stone-tex ${STONE_CLASSES[i]}" aria-hidden="true"></div>
              <div class="stone-card-body">
                <h3>${s.name}</h3>
                <p>${s.desc}</p>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </section>

      <section class="section section-alt" id="services">
        <div class="section-head reveal">
          <p class="eyebrow">${d.services.eyebrow}</p>
          <h2>${d.services.title}</h2>
          <p class="section-sub">${d.services.subtitle}</p>
        </div>
        <div class="service-grid">
          ${d.services.items
            .map(
              (s, i) => `
            <article class="service-card reveal">
              <span class="service-num">0${i + 1}</span>
              <h3>${s.title}</h3>
              <p>${s.desc}</p>
            </article>`
            )
            .join('')}
        </div>
      </section>

      <section class="section" id="why">
        <div class="section-head reveal">
          <p class="eyebrow">${d.why.eyebrow}</p>
          <h2>${d.why.title}</h2>
          <p class="section-sub">${d.why.subtitle}</p>
        </div>
        <div class="why-grid">
          ${d.why.items
            .map(
              (w) => `
            <div class="why-item reveal">
              <h3>${w.title}</h3>
              <p>${w.desc}</p>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <section class="section section-alt" id="gallery">
        <div class="section-head reveal">
          <p class="eyebrow">${d.gallery.eyebrow}</p>
          <h2>${d.gallery.title}</h2>
          <p class="section-sub">${d.gallery.subtitle}</p>
        </div>
        <div class="gallery-grid">
          ${d.gallery.items
            .map(
              (g, i) => `
            <figure class="gallery-tile reveal">
              <div class="stone-tex ${GALLERY_CLASSES[i]}" aria-hidden="true"></div>
              <figcaption>
                <h3>${g.title}</h3>
                <span>${g.place}</span>
              </figcaption>
            </figure>`
            )
            .join('')}
        </div>
      </section>

      <section class="section testimonials">
        <div class="section-head reveal">
          <p class="eyebrow">${d.testimonials.eyebrow}</p>
          <h2>${d.testimonials.title}</h2>
        </div>
        <div class="testimonial-grid">
          ${d.testimonials.items
            .map(
              (tst) => `
            <figure class="testimonial-card reveal">
              <span class="quote-icon">${iconQuote}</span>
              <blockquote>${tst.quote}</blockquote>
              <figcaption><strong>${tst.name}</strong><span>${tst.role}</span></figcaption>
            </figure>`
            )
            .join('')}
        </div>
      </section>

      <section class="section section-alt process">
        <div class="section-head reveal">
          <p class="eyebrow">${d.process.eyebrow}</p>
          <h2>${d.process.title}</h2>
          <p class="section-sub">${d.process.subtitle}</p>
        </div>
        <div class="process-grid">
          ${d.process.steps
            .map(
              (step, i) => `
            <div class="process-step reveal">
              <div class="process-icon">${PROCESS_ICONS[i]}</div>
              <span class="process-num">0${i + 1}</span>
              <h3>${step.title}</h3>
              <p>${step.desc}</p>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <section class="section contact" id="contact">
        <div class="contact-grid">
          <div class="contact-info reveal">
            <p class="eyebrow">${d.contact.eyebrow}</p>
            <h2>${d.contact.title}</h2>
            <p class="section-sub">${d.contact.subtitle}</p>
            <ul class="info-list">
              <li><span class="info-icon">${iconPin}</span><div><strong>${d.contact.info_address_label}</strong><span>${d.contact.info_address}</span></div></li>
              <li><span class="info-icon">${iconPhone}</span><div><strong>${d.contact.info_phone_label}</strong><a href="tel:${PHONE_TEL}" dir="ltr">${PHONE_DISPLAY}</a></div></li>
              <li><span class="info-icon">${iconMail}</span><div><strong>${d.contact.info_email_label}</strong><a href="mailto:${EMAIL_ADDRESS}" dir="ltr">${EMAIL_ADDRESS}</a></div></li>
              <li><span class="info-icon">${iconClock}</span><div><strong>${d.contact.info_hours_label}</strong><span>${d.contact.info_hours}</span></div></li>
            </ul>
          </div>
          <form class="contact-form reveal" id="contact-form" novalidate>
            <div class="form-row">
              <label for="f-name">${d.contact.form_name}</label>
              <input id="f-name" name="name" type="text" required autocomplete="name" />
            </div>
            <div class="form-row">
              <label for="f-email">${d.contact.form_email}</label>
              <input id="f-email" name="email" type="email" required autocomplete="email" />
            </div>
            <div class="form-row">
              <label for="f-phone">${d.contact.form_phone}</label>
              <input id="f-phone" name="phone" type="tel" autocomplete="tel" />
            </div>
            <div class="form-row">
              <label for="f-message">${d.contact.form_message}</label>
              <textarea id="f-message" name="message" rows="4" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">${d.contact.form_submit}</button>
            <p class="form-success" id="form-success" hidden>${d.contact.form_success}</p>
          </form>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="brand-mark">${iconDiamond}</span>
          <span class="brand-name">PIERRE <em>D'AYOUB</em></span>
        </div>
        <p class="footer-tagline">${d.footer.tagline}</p>
        <nav class="footer-nav" aria-label="Footer">${renderNav()}</nav>
        <div class="footer-social">
          <a class="icon-btn" href="${INSTAGRAM_URL}" target="_blank" rel="noopener" aria-label="Instagram">${iconInstagram}</a>
          <a class="icon-btn" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(d.whatsapp.message)}" target="_blank" rel="noopener" aria-label="${d.whatsapp.aria}">${iconWhatsapp}</a>
        </div>
        <p class="footer-rights">&copy; ${new Date().getFullYear()} Pierre d'Ayoub — ${d.footer.rights}</p>
      </div>
    </footer>

    <a class="whatsapp-float" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(d.whatsapp.message)}" target="_blank" rel="noopener" aria-label="${d.whatsapp.aria}">
      ${iconWhatsapp}
    </a>
  `

  wireInteractions()
  observeReveals()
}

function wireInteractions() {
  document.documentElement.lang = currentLang
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr'
  document.title = t().meta.title

  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang as Lang
      if (lang === currentLang) return
      currentLang = lang
      setStoredLang(lang)
      closeMobileMenu()
      render()
    })
  })

  document.querySelectorAll<HTMLAnchorElement>('[data-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || ''
      if (!href.startsWith('#')) return
      e.preventDefault()
      closeMobileMenu()
      if (href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  })

  const themeBtn = document.getElementById('theme-toggle')
  themeBtn?.addEventListener('click', () => {
    const next = toggleTheme()
    themeBtn.setAttribute('aria-label', next === 'dark' ? t().theme.light : t().theme.dark)
  })

  const menuBtn = document.getElementById('menu-toggle')
  menuBtn?.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open')
    menuBtn.setAttribute('aria-expanded', String(open))
  })

  const form = document.getElementById('contact-form') as HTMLFormElement | null
  form?.addEventListener('submit', (e) => {
    e.preventDefault()
    const success = document.getElementById('form-success')
    if (success) success.hidden = false
    form.reset()
  })
}

function closeMobileMenu() {
  document.body.classList.remove('menu-open')
  document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'false')
}

function observeReveals() {
  const els = document.querySelectorAll('.reveal')
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

initTheme()
render()
