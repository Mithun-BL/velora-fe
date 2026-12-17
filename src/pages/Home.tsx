import HeroBanner from '../components/homepage/HeroBanner'
import CategoriesSection from '../components/homepage/CategoriesSection'
import NewArrivalsSection from '../components/homepage/NewArrivalsSection'
import BestsellersSection from '../components/homepage/BestsellersSection'

export default function Home() {
  return (
    <div className="flex flex-col bg-white">
      <HeroBanner />
      <CategoriesSection />
      <NewArrivalsSection />
      <BestsellersSection />
    </div>
  )
}
