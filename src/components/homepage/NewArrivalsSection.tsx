import { Link } from 'react-router-dom'
// import { mockProducts } from '../../data/mockProducts'
// import ProductCard from '../common/ProductCard'

export default function NewArrivalsSection() {
  // const newArrivals = mockProducts.filter((p) => p.isNewArrival)

  return (
    <section id="new-arrivals" className="py-16 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-10 text-left">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-stone-500 font-medium block mb-1">
              Fresh Off The Atelier
            </span>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-gray-900">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs uppercase tracking-widest text-stone-600 hover:text-black font-medium transition mt-2 sm:mt-0"
          >
            View All Arrivals →
          </Link>
        </div>

        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div> */}
      </div>
    </section>
  )
}

