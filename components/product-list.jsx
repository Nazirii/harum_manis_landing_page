'use client'

import { useState } from 'react'
import { ProductDetailModal } from './product-detail-modal'

const products = [
  {
    id: 1,
    name: "Kue Kacang ",
    price: 18000,
    rating: 4.9,
    reviews: 256,
    image: '/gambar/kacang.png',
    category: 'Kacang',
    custom:'w-[200px]',
    description: 'Kacang telur khas Sidoarjo dengan rasa manis gurih yang pas. Dibuat dari kacang pilihan dan gula berkualitas.',
    ingredients: 'Kacang tanah, gula pasir, tepung terigu, telur, mentega, vanili',
    weight: '180 gram',
    shelfLife: '45 hari',
    packaging: 'Box eksklusif'
  },
  {
    id: 2,
    name: "Kacang Lumpur ",
    price: 18000,
    rating: 4.8,
    reviews: 189,
    image: '/gambar/lumpur.png',
    category: 'Lumpur',
    custom:'rotate-6 w-[150px]',
    description: 'Lumpur Lapindo asli khas Sidoarjo dengan tekstur lembut dan rasa cokelat yang kaya.',
    ingredients: 'Cokelat premium, susu, mentega, telur, tepung terigu, gula',
    weight: '180 gram',
    shelfLife: '30 hari',
    packaging: 'Box premium'
  },
  {
    id: 3,
    name: "Kue Kacang ",
    price: 18000,
    rating: 4.9,
    reviews: 256,
    image: '/gambar/kacang.png',
    category: 'Kacang',
    custom:'w-[200px]',
    description: 'Kacang telur khas Sidoarjo dengan rasa manis gurih yang pas. Dibuat dari kacang pilihan dan gula berkualitas.',
    ingredients: 'Kacang tanah, gula pasir, tepung terigu, telur, mentega, vanili',
    weight: '180 gram',
    shelfLife: '45 hari',
    packaging: 'Box eksklusif'
  },
  {
    id: 4,
    name: "Kacang Lumpur ",
    price: 18000,
    rating: 4.8,
    reviews: 189,
    image: '/gambar/lumpur.png',
    category: 'Lumpur',
    custom:'rotate-6 w-[150px]',
    description: 'Lumpur Lapindo asli khas Sidoarjo dengan tekstur lembut dan rasa cokelat yang kaya.',
    ingredients: 'Cokelat premium, susu, mentega, telur, tepung terigu, gula',
    weight: '180 gram',
    shelfLife: '30 hari',
    packaging: 'Box premium'
  },
];

export function ProductList() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleProductClick = (product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setTimeout(() => setSelectedProduct(null), 300)
  }
  return (
    <section className="px-4 py-6 ">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-700">Produk Kami</h2>
        <button className="text-sm text-yellow-500 font-semibold hover:text-green-700">
          See more
        </button>
      </div>

      {/* HORIZONTAL SCROLL */}
      <div className="flex gap-4 pt-6 overflow-x-auto no-scrollbar ">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onClick={() => handleProductClick(product)} />
        ))}
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal 
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}

function ProductCard({ product, onClick }) {
  return (
    <div className="relative flex-none w-[200px] cursor-pointer" onClick={onClick}>

      {/* Card container */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 pt-24 pb-3 px-3 mt-16">
        <p className="text-xs text-gray-500 mb-5"></p>

        <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 leading-snug">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-2">
          <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs font-medium text-gray-900">{product.rating}</span>
          <span className="text-xs text-gray-400">| {product.reviews}</span>
        </div>

        <p className="text-lg font-bold text-gray-900">Rp.{String(product.price)}</p>
      </div>

      {/* Floating Image */}
      <div className="absolute top-0 left-0 right-0 flex justify-center items-center h-40 z-0">
        <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition z-20">
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318..." />
          </svg>
        </button>

        <img
          src={product.image}
          alt={product.name}
          className={`${product.custom} object-contain drop-shadow-2xl transform hover:scale-110 transition-all duration-300`}
        />
      </div>

    </div>
  );
}
