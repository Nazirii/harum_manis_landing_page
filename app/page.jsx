'use client'

import { useEffect, useState } from 'react'
import { Hero } from '@/components/hero'
import { AboutSection } from '@/components/about-section'
import { CategoryNav } from '@/components/category-nav'
import { ProductList } from '@/components/product-list'
import { ContactSection } from '@/components/contact-section'
import { BottomNav } from '@/components/bottom-nav'

export default function Home() {
  const [showDesktopWarning, setShowDesktopWarning] = useState(false)

  useEffect(() => {
    const checkWidth = () => {
      setShowDesktopWarning(window.innerWidth > 768)
    }
    
    checkWidth()
    window.addEventListener('resize', checkWidth)
    
    return () => window.removeEventListener('resize', checkWidth)
  }, [])

  return (
    <div className="min-h-screen bg-background pb-20 overflow-x-hidden">
      {/* Desktop Warning - Fullscreen Overlay */}
      {showDesktopWarning && (
        <div className="fixed inset-0 bg-gradient-to-br from-[#EDE920] via-[#E25A12] to-[#EDE920] z-50 flex items-center justify-center animate-fade-in">
          <div className="max-w-md mx-4 bg-white rounded-3xl shadow-2xl p-8 text-center">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-[#EDE920] to-[#E25A12] rounded-full mx-auto flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Versi Desktop Belum Tersedia</h2>
              <p className="text-gray-600 mb-6">Website ini dioptimalkan untuk tampilan mobile. Silakan buka dari smartphone atau tablet untuk pengalaman terbaik.</p>
            </div>
            <div className="space-y-3">
              <button 
                onClick={() => setShowDesktopWarning(false)}
                className="w-full bg-gradient-to-r from-[#EDE920] to-[#E25A12] text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition"
              >
                Lanjutkan Tetap Lihat
              </button>
              <p className="text-xs text-gray-500">Atau scan QR code di smartphone Anda</p>
            </div>
          </div>
        </div>
      )}

      <div className="animate-fade-in-up">
        <Hero />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <AboutSection />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <ProductList />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        <CategoryNav />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <ContactSection />
      </div>
      <BottomNav />
    </div>
  )
}
