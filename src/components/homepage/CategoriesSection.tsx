import { ArrowRight } from 'lucide-react'

export default function CategoriesSection() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-6 w-full text-center">
      <span className="text-xs uppercase tracking-[0.25em] text-stone-500 font-medium block mb-2">
        Curated Portfolios
      </span>
      <h2 className="text-3xl font-light tracking-wide uppercase text-gray-900 mb-12">
        Essential Categories
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="group relative overflow-hidden bg-stone-100 p-8 text-left transition hover:shadow-lg border border-stone-200">
          <span className="text-xs uppercase tracking-widest text-stone-400">01</span>
          <h3 className="text-xl font-light text-gray-900 mt-2 mb-2">Women's Collection</h3>
          <p className="text-stone-500 text-xs mb-6">
            Minimalist draping, tailored outerwear, and silk essentials.
          </p>
          <a
            href="#new-arrivals"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-black font-semibold group-hover:gap-3 transition-all"
          >
            Discover <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="group relative overflow-hidden bg-stone-100 p-8 text-left transition hover:shadow-lg border border-stone-200">
          <span className="text-xs uppercase tracking-widest text-stone-400">02</span>
          <h3 className="text-xl font-light text-gray-900 mt-2 mb-2">Men's Wardrobe</h3>
          <p className="text-stone-500 text-xs mb-6">
            Structured coats, crisp overshirts, and unlined Italian wool.
          </p>
          <a
            href="#new-arrivals"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-black font-semibold group-hover:gap-3 transition-all"
          >
            Discover <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="group relative overflow-hidden bg-stone-100 p-8 text-left transition hover:shadow-lg border border-stone-200">
          <span className="text-xs uppercase tracking-widest text-stone-400">03</span>
          <h3 className="text-xl font-light text-gray-900 mt-2 mb-2">Leather Goods & More</h3>
          <p className="text-stone-500 text-xs mb-6">
            Hand-burnished leather totes, accessories, and shoes.
          </p>
          <a
            href="#new-arrivals"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-black font-semibold group-hover:gap-3 transition-all"
          >
            Discover <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}

