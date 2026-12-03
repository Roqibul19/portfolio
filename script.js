// Mobile menu
const nav = document.getElementById('nav')
const navToggle = document.getElementById('navToggle')
const navLinks = document.getElementById('navLinks')

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open')
  navToggle.classList.toggle('open', isOpen)
  navToggle.setAttribute('aria-expanded', isOpen)
  navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu')
})

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open')
    navToggle.classList.remove('open')
    navToggle.setAttribute('aria-expanded', 'false')
  })
})

// Navbar border + back-to-top button on scroll
const toTop = document.getElementById('toTop')

const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 10)
  toTop.classList.toggle('show', window.scrollY > 600)
}
window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

// Highlight the nav link of the section on screen
const sections = document.querySelectorAll('main section[id]')
const linkMap = new Map(
  [...navLinks.querySelectorAll('a')].map((a) => [a.getAttribute('href').slice(1), a]),
)

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      linkMap.forEach((a) => a.classList.remove('active'))
      linkMap.get(entry.target.id)?.classList.add('active')
    })
  },
  { rootMargin: '-45% 0px -50% 0px' },
)
sections.forEach((section) => sectionObserver.observe(section))

// Reveal elements as they scroll into view
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12 },
)
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))

// Contact form opens the visitor's email app with the message filled in
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault()
  const form = e.target
  const name = form.name.value.trim()
  const email = form.email.value.trim()
  const subject = form.subject.value
  const message = form.message.value.trim()

  const body = `${message}\n\n— ${name} (${email})`
  window.location.href =
    'mailto:roqibul192@gmail.com' +
    `?subject=${encodeURIComponent(`${subject} - from ${name}`)}` +
    `&body=${encodeURIComponent(body)}`
})

// Footer year
document.getElementById('year').textContent = new Date().getFullYear()
