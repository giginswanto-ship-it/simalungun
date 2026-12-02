# Aplikasi Silsilah — Pola Marga-Marga Suku Simalungun

Aplikasi web interaktif yang memvisualisasikan silsilah **Pola Marga-Marga Suku Simalungun** (*SISADAPUR*: Sinaga, Saragih, Damanik, Purba) berdasarkan bagan referensi halaman 279.

## Fitur Utama

1. **Pohon Silsilah Interaktif**
   - Diagram pohon horizontal interaktif untuk 4 marga pokok (**Damanik**, **Purba**, **Sinaga**, **Saragih**), 11 cabang rumpun utama, 3 garis penerus/kerajaan Damanik, dan 55 sub-marga tercatat.
   - Mendukung geser kanvas (*pan*), perbesar/perkecil (*zoom*), sesuaikan layar (*fit to screen*), buka/tutup cabang (*expand/collapse*), filter per marga pokok, dan panel detail lengkap.
2. **Pencarian Cepat & Direktori Marga**
   - Cari marga, sub-marga, gelar (*Op. Barita*), maupun wilayah pamatang (*Sipolha, Siattar, Sidamanik, Bandar, Naga Huta, Bah Bolag, Timuraya*) lalu langsung sorot posisinya di pohon silsilah.
3. **Cek Hubungan & Panduan Tutur**
   - Bandingkan dua sub-marga dan selisih usia untuk melihat hubungan semarga/serumpun serta aturan sapaan (*tutur*) berdasarkan catatan NB pada bagan asli.
4. **Tambah Sub-Marga / Catatan Keluarga**
   - Mengikuti catatan **NB poin 2** (*sub marga dari setiap marga pokok belum lengkap seluruhnya*), pengguna dapat menambahkan sub-marga sendiri (tersimpan di `localStorage` peramban) serta mengekspor data dalam format JSON.
5. **Arsip Bagan Asli & Catatan (NB)**
   - Menampilkan gambar bagan asli halaman 279 beserta fitur perbesar gambar dan transkripsi 3 catatan penting (NB).

## Cara Menjalankan

### Cara 1 — Langsung Buka File (Tanpa Instalasi)
Klik dua kali file `index.html` untuk langsung membukanya di browser (Chrome, Edge, Firefox).

### Cara 2 — Jalankan Server Lokal (Node.js)
```bash
node server.js
```
Lalu buka `http://localhost:3000` di browser.
