import Container from '@/src/components/ui/Container'
import { siteCopy } from '@/src/content/site'
import type { Lang } from '@/src/content/site'

export default function Footer({ lang }: { lang: Lang }) {
  const copy = siteCopy[lang].footer
  const name = lang === 'en' ? 'Yuan Su' : '苏禹安'
  const role = lang === 'en' ? 'Product & Service Designer' : '产品与服务设计师'

  return (
    <footer id="contact" className="border-t border-ink-4 bg-white py-12">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-ink-1">{name}</p>
            <p className="mt-0.5 text-sm text-ink-3">{role}</p>
          </div>

          <nav aria-label={lang === 'en' ? 'Social links' : '社交链接'}>
            <ul className="flex flex-wrap gap-6">
              {copy.socialLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="text-sm text-ink-3 transition-colors hover:text-ink-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-8 text-xs text-ink-3">{copy.copyright}</p>
      </Container>
    </footer>
  )
}
