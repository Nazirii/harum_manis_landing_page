export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Info */}
          <div>
            <h4 className="font-bold text-lg mb-2">UMKM Store</h4>
            <p className="text-sm opacity-75">Menyediakan produk berkualitas premium untuk kebutuhan Anda sejak 2024.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-3">Navigasi</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:opacity-75 transition">Beranda</a></li>
              <li><a href="#" className="hover:opacity-75 transition">Produk</a></li>
              <li><a href="#" className="hover:opacity-75 transition">Tentang Kami</a></li>
              <li><a href="#" className="hover:opacity-75 transition">Kontak</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold mb-3">Jam Operasional</h4>
            <ul className="space-y-1 text-sm opacity-75">
              <li>Senin - Jumat: 09:00 - 17:00</li>
              <li>Sabtu: 10:00 - 15:00</li>
              <li>Minggu: Tutup</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-6 text-center text-sm opacity-75">
          <p>&copy; 2025 UMKM Store. Semua hak dilindungi. | Dibuat dengan ❤️ untuk usaha kecil</p>
        </div>
      </div>
    </footer>
  )
}
