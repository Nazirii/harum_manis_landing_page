import { AboutSection } from "./about-section";

export function Hero() {
  return (
    <section className="bg-gradient-to-b via-[#EDE920] from-[#E25A12] to-[#ffffff] px-4 py-12 z-0">
      {/* Top Bar with Search and Icons */}
      <div className="flex items-center gap-3 mb-6 ">
       
        
      </div>
      <div className="relative">

      {/* Promo Banner */}
        <div className="bg-transparent rounded-2xl shadow-sm flex-row items-center relative ">
        <img src="/logo/logo.png" className="z-10 relative"></img>
        <img src="/gambar/lumpur.png" className="absolute bottom-0 w-[150px] z-1 -rotate-6 left-10"></img>
        <img src="/gambar/kacang.png" className="absolute bottom-[-15] w-[250px] z-1 rotate-10 right-0"></img>

        {/* <div className="flex-1 p-6">
          <p className="text-xs font-semibold text-gray-600 mb-1">#FASHION DAY</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">80% OFF</h1>
          <p className="text-xs text-gray-600 mb-4">Discover fashion that suits to<br />your style</p>
          
        </div> */}

      </div>
          </div>
      {/* <AboutSection/> */}
    </section>
  )
}
