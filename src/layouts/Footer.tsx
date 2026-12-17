import { Link } from 'react-router-dom'
import { ShieldCheck, RefreshCw, Truck, ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      {/* Brand Value Propositions */}
      <div className="border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-stone-800 rounded-full text-white">
              <Truck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-medium text-white uppercase tracking-wider">Complimentary Shipping</h4>
              <p className="text-xs text-stone-400 mt-0.5">On all domestic orders over $250</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-stone-800 rounded-full text-white">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-medium text-white uppercase tracking-wider">Effortless Returns</h4>
              <p className="text-xs text-stone-400 mt-0.5">30-day complimentary return window</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-stone-800 rounded-full text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-medium text-white uppercase tracking-wider">Artisanal Integrity</h4>
              <p className="text-xs text-stone-400 mt-0.5">Crafted with ethically certified European mills</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-5 gap-12 text-left">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <Link to="/" className="text-2xl font-light tracking-widest uppercase text-white inline-block">
            Velora
          </Link>
          <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
            Style beyond seasons. Discover curated luxury apparel and elevated essentials engineered for lifelong wear.
          </p>

          {/* Newsletter Form */}
          <div className="pt-2">
            <label htmlFor="newsletter" className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-2">
              Join the Society
            </label>
            <p className="text-xs text-stone-400 mb-3">
              Receive private previews, lookbook releases, and exclusive invites.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex max-w-sm">
              <input
                id="newsletter"
                type="email"
                placeholder="Enter your email"
                className="w-full bg-stone-800 text-white placeholder-stone-500 text-xs px-4 py-3 rounded-l-sm border border-stone-700 focus:outline-none focus:border-stone-400"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-white text-stone-900 px-4 py-3 rounded-r-sm hover:bg-stone-200 transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Collections */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-white font-medium mb-4">Collections</h4>
          <ul className="space-y-2.5 text-xs text-stone-400">
            <li><Link to="/" className="hover:text-white transition">New Arrivals</Link></li>
            <li><Link to="/" className="hover:text-white transition">Women's Wardrobe</Link></li>
            <li><Link to="/" className="hover:text-white transition">Men's Tailoring</Link></li>
            <li><Link to="/" className="hover:text-white transition">Cashmere & Knitwear</Link></li>
            <li><Link to="/" className="hover:text-white transition">Leather Accessories</Link></li>
          </ul>
        </div>

        {/* Client Care */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-white font-medium mb-4">Client Care</h4>
          <ul className="space-y-2.5 text-xs text-stone-400">
            <li><Link to="/contact-us" className="hover:text-white transition">Concierge Support</Link></li>
            <li><Link to="/contact-us" className="hover:text-white transition">Shipping & Delivery</Link></li>
            <li><Link to="/contact-us" className="hover:text-white transition">Returns & Exchanges</Link></li>
            <li><Link to="/contact-us" className="hover:text-white transition">Size Guide</Link></li>
            <li><Link to="/contact-us" className="hover:text-white transition">Care Instructions</Link></li>
          </ul>
        </div>

        {/* The House */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-white font-medium mb-4">The House</h4>
          <ul className="space-y-2.5 text-xs text-stone-400">
            <li><Link to="/about-us" className="hover:text-white transition">Our Story</Link></li>
            <li><Link to="/about-us" className="hover:text-white transition">Sustainability</Link></li>
            <li><Link to="/about-us" className="hover:text-white transition">Atelier & Mills</Link></li>
            <li><Link to="/about-us" className="hover:text-white transition">Press & Editorial</Link></li>
            <li><Link to="/about-us" className="hover:text-white transition">Careers</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800 py-6 text-xs text-stone-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} VELORA. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-stone-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-stone-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-stone-400 cursor-pointer">Cookie Preferences</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

