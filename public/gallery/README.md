Taruh file foto-foto galeri Anda di dalam folder ini (misalnya `1.jpg`, `2.png`, dsb).
Setelah itu, buka file `components/Gallery.tsx` dan ubah nilai `imageUrl` menjadi path lokal seperti `/gallery/1.jpg`.

Contoh:
```typescript
{
  id: 1,
  title: 'Judul Foto',
  category: 'Modern',
  imageUrl: '/gallery/foto-hantaran-1.jpg',
  caption: 'Deskripsi hantaran foto 1',
}
```
