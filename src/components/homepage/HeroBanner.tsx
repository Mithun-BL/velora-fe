import { Link } from 'react-router-dom'
import heroImage from '../../assets/hero.png'

interface HeroBannerProps {
  season?: string
  title?: string
  italicWord?: string
  subtitle?: string
  primaryCtaText?: string
  primaryCtaLink?: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
}

export default function HeroBanner({
  season = 'New Season 2026',
  title = 'Style Beyond',
  italicWord = 'Seasons',
  subtitle = 'Explore timeless silhouettes and curated wardrobe essentials designed for effortless, everyday luxury.',
  primaryCtaText = 'Shop Collection',
  primaryCtaLink = '/shop',
  secondaryCtaText = 'Our Philosophy',
  secondaryCtaLink = '/about-us',
}: HeroBannerProps) {
  return (
    <section className="relative bg-stone-100 overflow-hidden py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="space-y-6 text-left">
          <span className="text-xs uppercase tracking-[0.25em] text-stone-500 font-medium">
            {season}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-gray-900 leading-[1.1]">
            {title} <span className="italic font-serif">{italicWord}</span>
          </h1>
          <p className="text-stone-600 text-base sm:text-lg max-w-lg leading-relaxed">
            {subtitle}
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to={primaryCtaLink}
              className="px-8 py-3.5 bg-black text-white text-xs tracking-widest uppercase font-medium hover:bg-stone-800 transition inline-block cursor-pointer"
            >
              {primaryCtaText}
            </Link>
            <Link
              to={secondaryCtaLink}
              className="px-8 py-3.5 border border-black text-black text-xs tracking-widest uppercase font-medium hover:bg-black hover:text-white transition inline-block cursor-pointer"
            >
              {secondaryCtaText}
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative flex justify-center">
          <img
            src={heroImage}
            alt="Velora Collection Hero"
            className="w-full max-w-md lg:max-w-lg object-cover rounded-sm shadow-xl"
          />
        </div>
      </div>
    </section>
  )
}

