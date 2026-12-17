export default function AboutUs() {
  return (
    <div className="py-20 max-w-4xl mx-auto px-6 text-left">
      <span className="text-xs uppercase tracking-[0.25em] text-stone-500 font-medium block mb-3">
        Our Story
      </span>
      <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-gray-900 mb-8">
        Crafted for Longevity & Distinction
      </h1>

      <div className="space-y-6 text-stone-700 leading-relaxed text-base sm:text-lg">
        <p>
          Founded on the principle that genuine style does not fade with the turning of seasons,
          <strong> VELORA</strong> crafts modern luxury essentials with timeless restraint.
        </p>
        <p>
          Every silhouette is conceived with mindful proportions, premium fabrics, and ethical
          workmanship. We collaborate with master artisans worldwide to deliver pieces that feel
          as exceptional as they look.
        </p>
        <p>
          Whether you are assembling a foundational capsule wardrobe or seeking statement pieces
          for life’s defining moments, Velora is your partner in enduring elegance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-stone-200">
        <div>
          <h3 className="text-2xl font-light text-stone-900 mb-1">Sustainable</h3>
          <p className="text-stone-500 text-sm">Responsibly sourced materials crafted to endure.</p>
        </div>
        <div>
          <h3 className="text-2xl font-light text-stone-900 mb-1">Tailored</h3>
          <p className="text-stone-500 text-sm">Precision cutting and impeccable silhouettes.</p>
        </div>
        <div>
          <h3 className="text-2xl font-light text-stone-900 mb-1">Timeless</h3>
          <p className="text-stone-500 text-sm">Aesthetic values that outlive seasonal trends.</p>
        </div>
      </div>
    </div>
  )
}

