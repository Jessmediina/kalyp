let observer = null

function getObserver() {
  if (observer) return observer
  if (typeof IntersectionObserver === 'undefined') return null
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          entry.target.classList.remove('reveal--pending')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  )
  return observer
}

export default {
  mounted(el, binding) {
    const delay = binding.value?.delay
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = reduce ? null : getObserver()
    if (!io) {
      el.classList.add('reveal', 'is-visible')
      return
    }

    el.classList.add('reveal', 'reveal--pending')
    io.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
