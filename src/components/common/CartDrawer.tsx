import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../../context/ShopContext'

export default function CartDrawer() {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, cartSubtotal } = useShop()

  if (!isCartOpen) return null

  const freeShippingThreshold = 250
  const progressToFreeShipping = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)
  const amountRemaining = Math.max(0, freeShippingThreshold - cartSubtotal)

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity cursor-pointer"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-stone-900" />
              <h2 className="text-base font-medium tracking-wide uppercase text-stone-900">
                Shopping Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>
            </div>
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart"
              className="p-2 text-stone-400 hover:text-black transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Complimentary Shipping Progress */}
          <div className="bg-stone-50 px-6 py-3 border-b border-stone-200 text-left">
            <p className="text-xs text-stone-600 mb-1.5 font-medium">
              {amountRemaining === 0 ? (
                <span className="text-emerald-700 font-semibold">
                  ✓ You have unlocked Complimentary Shipping!
                </span>
              ) : (
                <>
                  Add <span className="font-semibold text-black">${amountRemaining}</span> more for complimentary shipping.
                </>
              )}
            </p>
            <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-black h-full transition-all duration-500 ease-out"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto px-6 py-6 divide-y divide-stone-100 text-left">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="w-12 h-12 text-stone-300 mb-4 stroke-1" />
                <p className="text-base font-light text-stone-800 mb-1">Your bag is empty</p>
                <p className="text-xs text-stone-400 mb-6">Discover our curated wardrobe staples.</p>
                <Link
                  to="/shop"
                  onClick={closeCart}
                  className="px-6 py-3 bg-black text-white text-xs uppercase tracking-widest font-medium hover:bg-stone-800 transition"
                >
                  Explore Collections
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="py-4 flex gap-4">
                  {/* Thumbnail */}
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover object-center bg-stone-100 rounded-xs flex-shrink-0"
                  />

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-xs font-medium text-stone-900 pr-2 line-clamp-1">
                          {item.product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id, item.size)}
                          className="text-stone-400 hover:text-red-600 transition cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center gap-3 text-[11px] text-stone-500">
                        <span>Size: <strong className="text-stone-800">{item.size}</strong></span>
                        {item.color && (
                          <span>Color: <strong className="text-stone-800">{item.color}</strong></span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Controller */}
                      <div className="flex items-center border border-stone-200 rounded-xs">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                          className="px-2.5 py-1 text-stone-600 hover:text-black transition cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-medium text-stone-900">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          className="px-2.5 py-1 text-stone-600 hover:text-black transition cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-semibold text-stone-900">
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {cart.length > 0 && (
            <div className="border-t border-stone-200 px-6 py-6 bg-stone-50 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-600 uppercase tracking-wider text-xs">Subtotal</span>
                <span className="font-semibold text-stone-900 text-base">${cartSubtotal}</span>
              </div>
              <p className="text-[11px] text-stone-500 text-left">
                Taxes and complimentary duties calculated at checkout.
              </p>

              <button
                type="button"
                onClick={() => alert('Proceeding to checkout with ' + cart.length + ' item(s)!')}
                className="w-full py-4 bg-black text-white text-xs uppercase tracking-widest font-semibold hover:bg-stone-800 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Checkout Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

