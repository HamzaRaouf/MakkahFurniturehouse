import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import Container from '../components/ui/Container'
import WhatsAppIcon from '../components/common/WhatsAppIcon'
import { useProductStore } from '../store/productStore'
import { useShoppingStore } from '../store/shoppingStore'
import { formatPrice, getImageUrl } from '../utils/formatters'
import { createWhatsAppUrl } from '../utils/whatsapp'

export default function CartPage() {
  const [orderNoteOpen, setOrderNoteOpen] = useState(false)
  const [orderNote, setOrderNote] = useState('')
  const products = useProductStore((s) => s.products)
  const { cart: storedCart, removeFromCart, updateQuantity, clearCart } = useShoppingStore()
  const activeIds = new Set(products.map(product => product.id))
  const cart = storedCart.filter(item => activeIds.has(item.productId))
  const subtotal = cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId)
    return total + (product?.inStock ? product.price * item.quantity : 0)
  }, 0)
  const unavailable = cart.some((item) =>
    !products.find((p) => p.id === item.productId)?.inStock
  )
  const orderMessage = [
    'Hello Makkah Furniture House, I would like to place an order:',
    ...cart.map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return `- ${product?.name ?? 'Furniture'} x ${item.quantity} - ${
        product ? formatPrice(product.price * item.quantity) : 'Unavailable'
      }`
    }),
    `Subtotal: ${formatPrice(subtotal)}`,
    'Please confirm delivery charges and availability.',
    ...(orderNote.trim() ? [`Order note: ${orderNote.trim()}`] : []),
  ].join('\n')
  const whatsappCheckoutUrl = createWhatsAppUrl(orderMessage)

  return (
    <>
      <Container className="pt-5 md:pt-7">
        <h1 className="font-display text-3xl text-walnut md:text-5xl">
          Shopping Bag
        </h1>
      </Container>
      <Container className="pb-12 pt-5 md:pb-20 md:pt-7">
      {cart.length === 0 ? (
        <div className="py-20 text-center">
          <ShoppingBag size={48} className="mx-auto mb-5 text-gold" />
          <h2 className="font-display text-3xl">Your cart is empty</h2>
          <p className="my-5 text-muted">Discover furniture worth coming home to.</p>
          <Link to="/collections" className="inline-block bg-walnut px-8 py-3 text-white">
            Explore collections
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:gap-10">
          <div className="space-y-4">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId)
              return (
                <article key={item.productId} className="grid grid-cols-[96px_minmax(0,1fr)] items-start gap-3 border-b border-line py-5 sm:grid-cols-[128px_minmax(0,1fr)_auto_auto] sm:items-center sm:gap-5">
                  {product && (
                    <Link to={`/products/${product.id}`}>
                      <img src={getImageUrl(product.image)} alt={product.name} className="h-28 w-24 rounded-sm bg-ivory object-contain sm:h-36 sm:w-32" />
                    </Link>
                  )}
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-2xl">{product?.name ?? 'Removed product'}</h2>
                    <p className="text-sm text-muted">
                      {product?.inStock ? formatPrice(product.price) : 'Unavailable'}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-3 rounded-full border border-line px-2">
                      <button aria-label="Decrease quantity" onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="flex h-9 w-9 items-center justify-center"><Minus size={15} /></button>
                      <span className="min-w-4 text-center">{item.quantity}</span>
                      <button aria-label="Increase quantity" disabled={!product?.inStock || item.quantity >= 99} onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="flex h-9 w-9 items-center justify-center disabled:opacity-40"><Plus size={15} /></button>
                    </div>
                  </div>
                  <div className="col-start-2 flex items-center justify-between gap-3 sm:col-start-auto sm:contents">
                    <span className="break-words text-sm font-semibold sm:text-base">{product?.inStock ? formatPrice(product.price * item.quantity) : '—'}</span>
                    <button aria-label={`Remove ${product?.name ?? 'product'}`} onClick={() => removeFromCart(item.productId)} className="p-2 text-muted hover:text-error"><Trash2 size={19} /></button>
                  </div>
                </article>
              )
            })}
            <button onClick={clearCart} className="text-sm text-muted underline">Clear cart</button>
          </div>
          <aside className="h-fit min-w-0 border border-line bg-cream p-4 sm:p-7 lg:sticky lg:top-32">
            <h2 className="mb-6 font-display text-3xl">Order Summary</h2>
            <div className="flex flex-wrap justify-between gap-3 border-b border-line pb-4">
              <span>Subtotal</span><strong>{formatPrice(subtotal)}</strong>
            </div>
            <p className="my-5 text-sm text-muted">Delivery charges are not included.</p>
            {unavailable && <p className="mb-4 text-sm text-error">Remove unavailable products before proceeding.</p>}
            <button
              type="button"
              aria-expanded={orderNoteOpen}
              aria-controls="order-note"
              onClick={() => setOrderNoteOpen((open) => !open)}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2 text-sm text-walnut transition hover:bg-sand"
            >
              Order note <Plus size={16} />
            </button>
            {orderNoteOpen && (
              <label htmlFor="order-note" className="mb-4 block text-sm text-muted">
                Delivery or order instructions
                <textarea
                  id="order-note"
                  value={orderNote}
                  onChange={(event) => setOrderNote(event.target.value)}
                  rows={3}
                  maxLength={500}
                  className="mt-2 w-full resize-y border border-line bg-white p-3 text-charcoal"
                  placeholder="Add any details for your order"
                />
              </label>
            )}
            {unavailable ? (
              <button disabled className="w-full cursor-not-allowed bg-[#25D366] px-5 py-4 font-semibold text-white opacity-50">
                <WhatsAppIcon size={19} />
                Checkout via WhatsApp
              </button>
            ) : (
              <a
                href={whatsappCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#25D366] px-5 py-4 text-center font-semibold text-white transition hover:bg-[#20bd5a] focus-visible:outline-walnut"
              >
                <WhatsAppIcon size={19} />
                Checkout via WhatsApp
              </a>
            )}
            <Link to="/collections" className="mt-5 block text-center text-sm underline">Continue shopping</Link>
          </aside>
        </div>
      )}
      </Container>
    </>
  )
}
