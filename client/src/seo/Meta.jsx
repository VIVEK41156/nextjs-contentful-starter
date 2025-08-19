export default function Meta({ title = 'Modern Business', description = 'Modern business website boilerplate', image = '/favicon.svg' }) {
  document.title = title
  const setMeta = (name, content) => {
    let tag = document.querySelector(`meta[name="${name}"]`)
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', name)
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', content)
  }
  setMeta('description', description)
  setMeta('og:title', title)
  setMeta('og:description', description)
  setMeta('og:image', image)
  return null
}

