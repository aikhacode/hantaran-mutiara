import { Gift, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sage-900 text-sage-50 py-12 border-t border-sage-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <a href="#" className="flex items-center gap-2 text-white mb-4">
              <Gift className="w-6 h-6 text-champagne-dark" />
              <span className="font-playfair font-bold text-xl tracking-wide">Hantaran Mutiara</span>
            </a>
            <p className="text-sage-200 text-sm leading-relaxed max-w-xs">
              Menyediakan layanan sewa box dan jasa hias hantaran pernikahan premium di Sukodono, Sidoarjo dengan desain elegan dan estetik.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Tautan Cepat</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="text-sage-200 hover:text-white text-sm transition-colors">Layanan Kami</a></li>
              <li><a href="#pricing" className="text-sage-200 hover:text-white text-sm transition-colors">Paket Harga</a></li>
              <li><a href="#contact" className="text-sage-200 hover:text-white text-sm transition-colors">Hubungi Kami</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Sosial Media</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-sage-800 flex items-center justify-center hover:bg-sage-700 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-sage-800 flex items-center justify-center hover:bg-sage-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-sage-800 text-center text-sage-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Hantaran Mutiara. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
