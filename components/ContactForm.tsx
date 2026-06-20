'use client';
import { useState } from 'react';
import { MapPin, Phone, Clock, Send } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    boxCount: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClickWA = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo Hantaran Mutiara, saya ingin bertanya tentang jasa hias hantaran. Mohon informasinya. Terima kasih.`;

    window.open(`https://wa.me/6282245815139?text=${text}`, '_blank');
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo Hantaran Mutiara, saya ingin bertanya tentang jasa hias hantaran.%0A%0A*Nama:* ${formData.name}%0A*Tanggal Acara:* ${formData.date}%0A*Jumlah Box:* ${formData.boxCount}%0A*Pesan Tambahan:* ${formData.message}%0A%0AMohon informasinya. Terima kasih.`;
    window.open(`https://wa.me/6282245815139?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">

          {/* Contact Info */}
          <div>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-sage-900 mb-6">Hubungi Kami</h2>
            <p className="text-sage-600 mb-10 leading-relaxed">
              Konsultasikan tema pernikahan dan kebutuhan hantaran Anda bersama kami. Kami siap mewujudkan seserahan impian Anda.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sage-50 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-sage-600" />
                </div>
                <div>
                  <h4 className="font-bold text-sage-900 mb-1">Lokasi Workshop</h4>
                  <p className="text-sage-600 text-sm leading-relaxed">Kav Telkom Blok A 16, Karangnongko, Pekarungan, Kec. Sukodono, Kabupaten Sidoarjo, Jawa Timur 61258</p>
                </div>
              </div>

              <div onClick={handleClickWA} className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sage-50 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-sage-600" />
                </div>
                <div>
                  <h4 className="font-bold text-sage-900 mb-1">WhatsApp</h4>
                  <p className="text-sage-600 text-sm">+62 822-4581-5139</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sage-50 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-sage-600" />
                </div>
                <div>
                  <h4 className="font-bold text-sage-900 mb-1">Jam Operasional</h4>
                  <p className="text-sage-600 text-sm">Senin - Minggu: 08.00 - 20.00 WIB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-sage-50 p-8 rounded-3xl border border-sage-100">
            <h3 className="font-playfair text-2xl font-bold text-sage-900 mb-6">Kirim Pesan</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-sage-900 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-500 bg-white"
                  placeholder="Nama Anda"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-sage-900 mb-1">Tanggal Acara</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-500 bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="boxCount" className="block text-sm font-medium text-sage-900 mb-1">Estimasi Box</label>
                  <input
                    type="number"
                    id="boxCount"
                    name="boxCount"
                    value={formData.boxCount}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-500 bg-white"
                    placeholder="Misal: 5"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-sage-900 mb-1">Pesan Tambahan</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-500 bg-white resize-none"
                  placeholder="Ceritakan tema atau warna yang Anda inginkan..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-sage-600 hover:bg-sage-900 text-white py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" /> Kirim via WhatsApp
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
