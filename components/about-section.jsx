export function AboutSection() {
  return (
    <section className="px-4 py-8 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100 rounded-full opacity-30 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="relative z-10 flex items-center gap-6">
        {/* Profile Image */}
        <div className="flex-shrink-0">
            <img 
              src="/gambar/Mamak.png" 
              alt="Harum Manis"
              className="w-50 object-cover drop-shadow-xl"
            />
        </div>

        {/* Content */}
        <div className="flex-1">
          <p className="text-[#E25A12] text-sm font-semibold mb-1">Tentang Kami</p>
          <h2 className="text-2xl font-bold mb-3 text-[#E25712]">
            Harum Manis
          </h2>
          <div className="w-20 h-1 bg-[#EDE920] mb-3"></div>
          <p className="text-sm text-gray-500 leading-relaxed mb-4">
            Produsen oleh-oleh olahan kacang khas Sulawesi Selatan yang terpercaya. Menghadirkan cita rasa autentik dengan kualitas terbaik untuk setiap pelanggan.
          </p>
          
          {/* Info Badge */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-gradient-to-r from-[#EDE920] to-[#E25A12] rounded-full px-4 py-2 shadow-md">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs font-semibold text-white">Produk Berkualitas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
