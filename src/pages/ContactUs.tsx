import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactUs() {
  return (
    <div className="py-20 max-w-5xl mx-auto px-6 text-left">
      <div className="text-center max-w-xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.25em] text-stone-500 font-medium block mb-2">
          Concierge & Support
        </span>
        <h1 className="text-4xl font-light tracking-tight text-gray-900 mb-4">
          Get In Touch
        </h1>
        <p className="text-stone-600 text-sm sm:text-base">
          Our client advisors are here to assist you with order inquiries, styling appointments, and feedback.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8 bg-stone-50 p-8 rounded-sm">
          <div>
            <h2 className="text-xl font-medium text-gray-900 mb-6">Direct Channels</h2>
            <div className="space-y-5 text-stone-700 text-sm">
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-stone-500" />
                <span>concierge@velora.com</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-stone-500" />
                <span>+1 (800) 456-7890</span>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="w-5 h-5 text-stone-500" />
                <span>742 Fifth Avenue, New York, NY 10019</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-200">
            <h3 className="text-sm uppercase tracking-wider text-stone-500 font-semibold mb-2">Hours</h3>
            <p className="text-stone-700 text-sm">Monday – Friday: 9am – 8pm EST</p>
            <p className="text-stone-700 text-sm">Saturday – Sunday: 10am – 6pm EST</p>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-xs uppercase tracking-wider font-medium text-stone-700 mb-2">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Eleanor Vance"
              className="w-full px-4 py-3 border border-stone-300 rounded-sm focus:outline-none focus:border-black text-sm"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs uppercase tracking-wider font-medium text-stone-700 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="eleanor@example.com"
              className="w-full px-4 py-3 border border-stone-300 rounded-sm focus:outline-none focus:border-black text-sm"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs uppercase tracking-wider font-medium text-stone-700 mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="How can we assist you today?"
              className="w-full px-4 py-3 border border-stone-300 rounded-sm focus:outline-none focus:border-black text-sm"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-black text-white text-xs uppercase tracking-widest font-semibold hover:bg-stone-800 transition cursor-pointer"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </div>
  )
}
