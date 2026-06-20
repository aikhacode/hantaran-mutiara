export default function MapLocation() {
  return (
    <section className="bg-sage-50 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-sage-900 mb-4">Lokasi Kami</h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Kunjungi workshop kami untuk melihat katalog box dan mendiskusikan dekorasi hantaran impian Anda secara langsung.
          </p>
        </div>
        <div className="w-full max-w-6xl mx-auto h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-lg border border-sage-200">
       
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d834.5847358368002!2d112.67347864825396!3d-7.404225998516516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zN8KwMjQnMTUuMiJTIDExMsKwNDAnMjguNyJF!5e1!3m2!1sen!2sid!4v1774332968764!5m2!1sen!2sid" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Lokasi Hantaran Mutiara"
            className="w-full h-full"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
