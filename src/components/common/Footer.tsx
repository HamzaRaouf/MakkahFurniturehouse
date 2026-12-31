import { useCategories, getCategoryLabel } from '../../hooks/useCategories'
import { Link } from 'react-router-dom'
import { ExternalLink, MapPin } from 'lucide-react'

const customerLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Makkah Furniture House', path: '/about' },
  { name: 'Search Products', path: '/search' },
  { name: 'Wishlist', path: '/wishlist' },
  { name: 'Shopping Cart', path: '/cart' },
  { name: 'Admin Access', path: '/admin' },
]

export default function Footer() {
  const dynamicCategories = useCategories()
  const collections = [
    { name: 'All Furniture', path: '/collections' },
    ...dynamicCategories.map(category => ({
      name: getCategoryLabel(category),
      path: '/collections/' + encodeURIComponent(category)
    }))
  ]

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="page-container py-8 md:py-20">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <Link to="/" className="font-display text-2xl leading-tight tracking-wide sm:text-3xl">
              Makkah Furniture House
            </Link>
            <p className="mt-4 text-sm text-gold">
              Furniture for Every Home
            </p>
            <p className="mt-5 text-sm leading-relaxed text-sand">
              Thoughtfully designed furniture for beautiful,
              comfortable and enduring spaces.
            </p>
            <address className="mt-5 not-italic">
              <a
                href="https://www.google.com/maps/place/Makkah+Furniture+House+Narowal/@32.1050437,74.8676322,17z/data=!3m1!4b1!4m6!3m5!1s0x39195385f87e9759:0x5da6e77fb6f16a4c!8m2!3d32.1050437!4d74.8676322!16s%2Fg%2F12mkwb3cb?authuser=0&hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Makkah Furniture House location on Google Maps"
                className="inline-flex items-start gap-2 text-sm leading-relaxed text-sand transition hover:text-white"
              >
                <MapPin size={16} className="mt-1 shrink-0" aria-hidden="true" />
                <span>Shop No. 2, Eidgah Rd, Mohalla Abbas Nagar, Narowal, 51600, Pakistan</span>
                <ExternalLink size={14} className="mt-1 shrink-0" aria-hidden="true" />
              </a>
            </address>
            <a
              href="https://www.facebook.com/share/16hba6Ee4F/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-sand transition hover:text-white"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="22" height="22" rx="4" fill="#1877F2" />
                <path
                  d="M13.5 20v-7h2.35l.35-2.75H13.5V8.5c0-.8.23-1.35 1.4-1.35h1.4V4.7c-.67-.08-1.34-.13-2.02-.13-2.01 0-3.38 1.23-3.38 3.5v2.18H8.6V13h2.3v7h2.6Z"
                  fill="white"
                />
              </svg>
              Facebook <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Collections</h2>
            <nav aria-label="Footer collections" className="flex flex-col gap-1 md:gap-3">
              {collections.map((item) => (
                <Link key={item.path} to={item.path}
                  className="text-sm text-sand transition hover:text-white">
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Explore</h2>
            <nav aria-label="Footer navigation" className="flex flex-col gap-1 md:gap-3">
              {customerLinks.map((item) => (
                <Link key={item.path} to={item.path}
                  className="text-sm text-sand transition hover:text-white">
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="mb-3 font-display text-2xl">Our Philosophy</h2>
            <p className="text-sm leading-relaxed text-sand">
              Natural inspiration, timeless design and thoughtful
              details for contemporary living.
            </p>
            <Link to="/about"
              className="mt-5 inline-block border-b border-gold pb-1 text-sm text-gold">
              Discover our story
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-xs text-sand">
          <p>© {new Date().getFullYear()} Makkah Furniture House. All rights reserved.</p>
          <p>Furniture e-commerce demonstration.</p>
        </div>
      </div>
    </footer>
  )
}
