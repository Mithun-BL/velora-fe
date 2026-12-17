import { Link } from 'react-router-dom'

export default function BestsellersSection() {

  return (
    <section id="bestsellers" className="py-20 max-w-7xl mx-auto px-6 w-full">
      <div className="flex flex-col sm:flex-row items-baseline justify-between mb-10 text-left">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-stone-500 font-medium block mb-1">
            Client Favorites
          </span>
          <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-gray-900">
            Timeless Bestsellers
          </h2>
        </div>
        <Link
          to="/about-us"
          className="text-xs uppercase tracking-widest text-stone-600 hover:text-black font-medium transition mt-2 sm:mt-0"
        >
          Read Our Craft Story →
        </Link>
      </div>

      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {bestSellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div> */}
    </section>
  )
}

