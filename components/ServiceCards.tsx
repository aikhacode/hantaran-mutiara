import { Box, Sparkles, Gem } from 'lucide-react';

const services = [
  {
    icon: <Box className="w-8 h-8 text-champagne-dark" />,
    title: 'Sewa Box Premium',
    description: 'Pilihan box akrilik dan kayu jati belanda dengan desain minimalis dan elegan untuk seserahan Anda.'
  },
  {
    icon: <Sparkles className="w-8 h-8 text-champagne-dark" />,
    title: 'Jasa Hias Hantaran',
    description: 'Rangkaian bunga artifisial premium dan penataan barang yang rapi, estetik, dan disesuaikan dengan tema.'
  },
  {
    icon: <Gem className="w-8 h-8 text-champagne-dark" />,
    title: 'Perlengkapan Mahar',
    description: 'Pembuatan frame mahar custom, ring box, dan aksesoris pelengkap pernikahan lainnya.'
  }
];

export default function ServiceCards() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-sage-900 mb-4">Layanan Kami</h2>
          <p className="text-sage-600">Solusi lengkap untuk kebutuhan hantaran dan seserahan pernikahan Anda dengan sentuhan profesional.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-offwhite p-8 rounded-2xl border border-sage-100 hover:shadow-xl hover:border-champagne-dark transition-all duration-300 group">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="font-playfair text-xl font-bold text-sage-900 mb-3">{service.title}</h3>
              <p className="text-sage-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
