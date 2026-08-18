import './style.css'

/* ── Haven — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The garden', href: 'index.html' },
  { key: 'join', label: 'Join', href: 'join.html' },
  { key: 'grow', label: 'What we grow', href: 'grow.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/haven/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/haven/index.html" aria-label="Haven — home">
        <span class="brand-mark">H</span>
        <span class="brand-name">Haven<sup>Rotterdam</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-leaf" href="/haven/join.html">Join</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/haven/index.html" aria-label="Haven — home">
            <span class="brand-mark">H</span>
            <span class="brand-name">Haven<sup>Rotterdam</sup></span>
          </a>
          <p class="footer-tag">Eighty-four plots, one greenhouse, six chickens and a very opinionated compost heap — on a quarter hectare that used to be a railyard.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The garden</h4>
            <ul>
              <li><a href="/haven/index.html">Home</a></li>
              <li><a href="/haven/join.html">Join</a></li>
              <li><a href="/haven/grow.html">What we grow</a></li>
              <li><a href="/haven/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/haven/contact.html">Binnenhavenweg 8, Rotterdam</a></li>
              <li><a href="mailto:post@haventuin.nl">post@haventuin.nl</a></li>
              <li><a href="tel:+31104682710">+31 10 468 27 10</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>This Sunday</h4>
            <ul>
              <li><span style="color:var(--ink-soft)">Open 10:00–13:00, all welcome</span></li>
              <li><span style="color:var(--ink-soft)">Harvest table: tomatoes &amp; lettuce</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Haven volkstuin. Grow dinner, grow neighbours.</span>
        <span class="grow">The compost heap has opinions</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the shed reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Dank je, ${name}. Your letter is on the shed table — expect an answer within a week.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
