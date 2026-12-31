import ProductActions from './ProductActions'
import { Link } from 'react-router-dom'
import type { Product } from '../../types/product'
import {
  formatPrice,
  getCategoryLabel,
  getImageUrl,
} from '../../utils/formatters'

interface ProductCardProps {
  product: Product
  imageAspect?: 'landscape' | 'portrait'
}

export default function ProductCard({
  product,
  imageAspect = 'landscape',
}: ProductCardProps) {
  return (
    <article className="group">
      <div>
        <Link
          to={`/products/${product.id}`}
          className={`relative block overflow-hidden bg-ivory ${
            imageAspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'
          }`}
        >
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain"
          />

          {!product.inStock && (
            <span className="absolute left-4 top-4 z-20 bg-charcoal px-3 py-2 text-xs text-white">
              Out of stock
            </span>
          )}
        </Link>

        <div className="py-5">
          <p className="text-xs uppercase tracking-widest text-muted">
            {getCategoryLabel(product.category)}
          </p>

          <Link to={`/products/${product.id}`}>
            <h3 className="mt-2 text-2xl text-walnut md:text-3xl">
              {product.name}
            </h3>
          </Link>
          <ProductActions product={product} />
        </div>

        <p className="mt-3 text-sm font-semibold text-walnut">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  )
}
