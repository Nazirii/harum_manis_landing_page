'use client'

export function ProductDetailModal({ product, isOpen, onClose }) {
  if (!isOpen || !product) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center animate-fade-in" onClick={onClose}>
      <div 
        className="bg-white rounded-t-3xl w-full max-w-lg max-h-[85vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle Bar */}
        <div className="sticky top-0 bg-white pt-3 pb-2 flex justify-center">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>

        {/* Product Image */}
        <div className="px-6 pb-4">
          <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-4">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-contain p-4"
            />
            <button 
              onClick={onClose}
              className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition"
            >
              <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Product Info */}
          <div className="mb-4">
            <p className="text-sm text-[#E25A12] font-semibold mb-1">{product.category}</p>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-medium text-gray-900">{product.rating}</span>
                <span className="text-sm text-gray-400">({product.reviews} ulasan)</span>
              </div>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-[#EDE920] to-[#E25A12] bg-clip-text text-transparent">
              Rp {product.price.toLocaleString('id-ID')}
            </p>
          </div>

          {/* Sertifikasi */}
          <div className="mb-4 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl">
            <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#E25A12]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Sertifikasi
            </h3>
            <div className="flex gap-2">
              <span className="px-3 py-1.5 bg-white border-2 border-[#E25A12] text-[#E25A12] rounded-lg text-xs font-semibold">
                ✓ Halal MUI
              </span>
              <span className="px-3 py-1.5 bg-white border-2 border-[#E25A12] text-[#E25A12] rounded-lg text-xs font-semibold">
                ✓ BPOM
              </span>
            </div>
          </div>

          {/* Deskripsi */}
          <div className="mb-4">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Deskripsi Produk</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {product.description || 'Produk oleh-oleh khas Sidoarjo dengan cita rasa autentik dan kualitas terbaik. Dibuat dengan bahan pilihan dan proses yang higienis untuk kepuasan pelanggan.'}
            </p>
          </div>

          {/* Komposisi */}
          <div className="mb-4">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Komposisi</h3>
            <p className="text-sm text-gray-600">
              {product.ingredients || 'Tepung terigu, gula, mentega, telur, susu, dan bahan alami pilihan.'}
            </p>
          </div>

          {/* Informasi Tambahan */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Informasi Tambahan</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Berat</span>
                <span className="font-semibold">{product.weight || '250 gram'}</span>
              </div>
              <div className="flex justify-between">
                <span>Masa Simpan</span>
                <span className="font-semibold">{product.shelfLife || '30 hari'}</span>
              </div>
              <div className="flex justify-between">
                <span>Kemasan</span>
                <span className="font-semibold">{product.packaging || 'Box eksklusif'}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="sticky bottom-0 bg-white pt-4 pb-6 space-y-2">
           
          </div>
        </div>
      </div>
    </div>
  )
}
