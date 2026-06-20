import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Silver',
    price: 'Mulai Rp 50.000',
    unit: '/ box',
    description: 'Cocok untuk hantaran sederhana yang elegan.',
    features: [
      'Sewa Box Kayu / Akrilik Standar',
      'Hiasan Bunga Artifisial Basic',
      'Alas Kain Satin',
      'Pita Premium'
    ]
  },
  {
    name: 'Gold',
    price: 'Mulai Rp 75.000',
    unit: '/ box',
    description: 'Pilihan terpopuler dengan dekorasi lebih mewah.',
    isPopular: true,
    features: [
      'Sewa Box Akrilik Premium',
      'Hiasan Bunga Artifisial Premium',
      'Alas Kain Bludru / Tile',
      'Pita & Ornamen Tambahan',
      // 'Gratis Antar Jemput (Maks 5km)'
    ]
  },
  {
    name: 'Platinum',
    price: 'Mulai Rp 100.000',
    unit: '/ box',
    description: 'Desain eksklusif dan custom sesuai tema pernikahan.',
    features: [
      'Sewa Box Akrilik Hexagon / Custom',
      'Hiasan Bunga Kering & Artifisial',
      'Alas Custom',
      'Lampu LED (Opsional)',
      //'Gratis Antar Jemput (Maks 10km)'
    ]
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-sage-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-sage-900 mb-4">Paket Harga</h2>
          <p className="text-sage-600">Pilih paket yang sesuai dengan kebutuhan dan budget pernikahan Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div key={index} className={`relative bg-white rounded-3xl p-8 border transition-transform ${pkg.isPopular ? 'border-champagne-dark shadow-xl md:scale-105 z-10' : 'border-sage-100 shadow-sm'}`}>
              {pkg.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-champagne-dark text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                  TERPOPULER
                </div>
              )}
              <h3 className="font-playfair text-2xl font-bold text-sage-900 mb-2">{pkg.name}</h3>
              <p className="text-sage-600 text-sm mb-6">{pkg.description}</p>
              <div className="mb-8">
                <span className="text-3xl font-bold text-sage-900">{pkg.price}</span>
                <span className="text-sage-600">{pkg.unit}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" />
                    <span className="text-sage-900 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/6282233125794?text=Halo%20Hantaran%20Mutiara,%20saya%20tertarik%20dengan%20Paket%20${pkg.name}.%20Bisa%20minta%20informasi%20lebih%20lanjut?`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center py-3 rounded-xl font-medium transition-colors ${pkg.isPopular ? 'bg-sage-600 hover:bg-sage-900 text-white' : 'bg-sage-100 hover:bg-sage-200 text-sage-900'}`}
              >
                Pilih Paket
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
