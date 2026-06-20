import { ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Hantaran Pernikahan"
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-offwhite/95 via-offwhite/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-champagne-dark">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <span className="text-sm font-medium text-sage-600">Rating 5.0 di Google</span>
          </div>

          <h1 className="font-playfair text-4xl md:text-6xl font-bold leading-tight mb-6 text-sage-900">
            Sempurnakan Momen <br />
            <span className="text-champagne-dark italic">Spesial Anda</span>
          </h1>

          <p className="text-lg md:text-xl text-sage-900/80 mb-8 max-w-lg leading-relaxed">
            Sewa box dan jasa hias hantaran pernikahan premium di Sukodono. Desain estetik, elegan, dan dilengkapi layanan antar-jemput.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-sage-600 hover:bg-sage-900 text-white px-8 py-4 rounded-full text-base font-medium transition-all hover:shadow-lg hover:-translate-y-1">
              Konsultasi Gratis <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#services" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-sage-50 text-sage-900 border border-sage-100 px-8 py-4 rounded-full text-base font-medium transition-all">
              Lihat Katalog
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
