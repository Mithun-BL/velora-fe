import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [wishlist] = useState<any[]>([])
  const [cartCount] = useState<number>(0)

  const openCart = () => {
    console.log('Open cart')
  }

  return (
    <header className="border-b border-gray-100 bg-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-stone-700 hover:text-black cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo */}
        <NavLink to="/" className="text-2xl font-semibold tracking-widest uppercase text-gray-950">
          Velora
        </NavLink>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm tracking-wide transition-colors ${
                isActive ? 'text-black font-semibold' : 'text-gray-500 hover:text-black'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `text-sm tracking-wide transition-colors ${
                isActive ? 'text-black font-semibold' : 'text-gray-500 hover:text-black'
              }`
            }
          >
            Shop
          </NavLink>
          <NavLink
            to="/about-us"
            className={({ isActive }) =>
              `text-sm tracking-wide transition-colors ${
                isActive ? 'text-black font-semibold' : 'text-gray-500 hover:text-black'
              }`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/contact-us"
            className={({ isActive }) =>
              `text-sm tracking-wide transition-colors ${
                isActive ? 'text-black font-semibold' : 'text-gray-500 hover:text-black'
              }`
            }
          >
            Contact Us
          </NavLink>
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-5 text-gray-700">
          <Link
            to="/shop"
            aria-label="Search Collection"
            className="hover:text-black transition-colors cursor-pointer p-1"
          >
            <Search className="w-5 h-5" />
          </Link>

          {/* Wishlist Link */}
          <Link
            to="/shop"
            aria-label="Wishlist"
            className="relative hover:text-black transition-colors cursor-pointer p-1"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Shopping Bag Button */}
          <button
            type="button"
            onClick={openCart}
            aria-label="Shopping Cart"
            className="relative hover:text-black transition-colors cursor-pointer p-1"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-scale-in">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white px-6 py-6 space-y-4 text-left shadow-lg">
          <NavLink
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base tracking-wide text-stone-800 hover:text-black font-medium"
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base tracking-wide text-stone-800 hover:text-black font-medium"
          >
            Shop All Collections
          </NavLink>
          <NavLink
            to="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base tracking-wide text-stone-800 hover:text-black font-medium"
          >
            About Us
          </NavLink>
          <NavLink
            to="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base tracking-wide text-stone-800 hover:text-black font-medium"
          >
            Contact Us
          </NavLink>
        </div>
      )}
    </header>
  )
}
