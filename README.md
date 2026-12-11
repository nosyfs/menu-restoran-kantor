Kelas / Kelompok   : T1B / Kelompok-9

Judul / Tema       : Noer Chinefood/Menu Restoran kantor

Link Repo Public   : https://github.com/nosyfs/menu-restoran-kantor

# Noer Chinefood
Aplikasi pemesanan makanan dan minuman berbasis terminal (console) menggunakan TypeScript. Proyek tim UAS Pemrograman Dasar, Program Studi Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya (Kelas T1-B, Kelompok 9). Dosen pengampu: Salnan Ratih Asriningtias, ST., MT.

# Deskripsi
Noer Chinefood membantu pelanggan restoran menyusun pesanan langsung dari terminal: menambah, melihat, mengubah, dan menghapus pesanan, mencari menu, lalu membayar dan mencetak nota. Diskon dihitung otomatis berdasarkan status pembeli (Pegawai atau Umum) dan total belanja, kemudian total bayar dibulatkan ke bawah ke kelipatan Rp100.

Seluruh data disimpan di memori (array) dan diawali 10 menu (5 makanan, 5 minuman) serta 2 pesanan contoh. Data akan kembali ke kondisi awal setiap program dijalankan ulang.

# Fitur
1. Create:Pilih menu berdasarkan ID (contoh M001, D001), isi jumlah porsi. Menu yang habis ditolak, porsi harus bilangan bulat positif, ID pesanan dibuat otomatis (P003, dst.). Ketik 0 untuk batal.
2. Read: Menampilkan seluruh pesanan beserta total sementara, lalu detail satu pesanan berdasarkan ID. Ada pesan khusus jika pesanan kosong atau ID tidak ditemukan.
3. Update: Mengganti menu dan/atau jumlah porsi berdasarkan ID. Kolom yang dikosongkan (Enter) mempertahankan nilai lama.
4. Delete: Menghapus pesanan berdasarkan ID dengan konfirmasi (Y/N).
5. Search: Pencarian nama menu tanpa membedakan huruf besar/kecil, dengan filter tambahan kategori dan harga maksimum. Menampilkan jumlah hasil.
6. Pembayaran & Nota: Memilih status pembeli, menghitung diskon, mencetak nota, lalu mengosongkan pesanan.

# Cara Instal dan Menjalankan
Prasyarat: Node.js dan npm sudah terpasang.
```
bash

git clone https://github.com/nosyfs/menu-restoran-kantor.git
cd menu-restoran-kantor
npm install
npx tsc
node dist/index.js
```

# Kontribusi Anggota
|  Nama Anggota  | NIM | Akun GitHub | Fitur / Bagian Kode | Pull Request Utama |
|---|---|---|---|---|
| Noer Syifa Sugiyanto |263140700111035| (@nosyfs) | Fondasi (tipe data dan data awal), fitur read, fitur update, Flowchart|https://github.com/nosyfs/menu-restoran-kantor/pull/9|
| Airilsyah Ramadhan |263140700111051| (@rielcount) | Fondasi (Fungsi perhitungan), fitur create, fitur delete|https://github.com/nosyfs/menu-restoran-kantor/pull/10|
| Mario Jhony Gunawan |263140700111047| (@mariojg-hebat) | Fondasi (tampilan menu dan fungsi bantu), fitur search, fitur pembayaran|https://github.com/nosyfs/menu-restoran-kantor/pull/12|


## Rencana Pengembangan Project
Proses pengembangan di lakukan secara berkala sebagai berikut :
1. Membuat Resipitory dan mempersiapkan Typescript.
2. Penyusunan Proposal dan Analisis Msalah
3. Pembuatan Flowchart dan Pembuatan kerangka data
4. Pengimplentasian fitur dan input dasar
5. Penyusunan Seluruh struktur koding
6. Evaluasi seluruh data koding
7. Finalisasi program koding
8. penyusunan Laporan.docx dan penyelesaian Readme.md

## Progress Pengerjaan

### Progress 1
- [ ] Membuat Repository Hub(@nosyfs)
- [ ] Menyiapkan gitignore, tsconfig.json, src/index.ts (@rielcount)
- [ ] Menyusun Pembagian tugas setiap anggota (semua anggota)
- [ ] Laporan Bagian A: 1.1 Deskripsi Masalah dan 1.2 Decomposition (semua anggota)

### Progress 2
- [ ] Draft laporan di docs/ diperbarui: BAB I (1.3–1.5 menu utama), BAB II, dan Screenshot 1. (@nosyfs)
- [ ] Draft laporan di docs/ diperbarui: tabel 3.1 baris fondasi UTS (@rielcount)
- [ ] Flowchart alur menu utama (Bagian B) telah selesai dan ditempel di laporan BAB II (draf di docs/). (@nosyfs)
- [ ] Fondasi Materi UTS (Ekspresi & Operator, Seleksi Kondisi, Definisi struktur data & minimal 4 fungsi bertipe). (@rielcount)
- [ ] Fondasi Materi UTS ( Tipe Data & Variabel) (@nosyfs) 
- [ ]  Fondasi Materi UTS (Menu Utama berjalan). (@mariojg-hebat)
- [ ]  README.md (@mariojg-hebat)

### Progress 3
- [ ] Fitur Create, Validasi input dasar (@rielcount)
- [ ] Draft laporan di docs/ diperbarui: 1.5 langkah algoritma Create, Screenshot 2. (@nosyfs)
- [ ] Draft laporan di docs/ diperbarui: tabel 3.1 dan 3.2. (@rielcount)
- [ ] README.md (@mariojg-hebat)

### Progress 4
- [ ] Fitur Read detail satu data berdasarkan ID, tampil semua data, Penanganan kasus tepi. (@nosyfs)
- [ ] Draft laporan di docs/ diperbarui: 1.5 langkah algoritma Read, Screenshot 3 (@nosyfs)
- [ ] Draft laporan di docs/ diperbarui: tabel 3.1 (loop & find/findIndex), Screenshot 3, dan 3.2. (@rielcount)
- [ ] README.md (@mariojg-hebat)

### Progress 5
- [ ] Fitur Update berdasarkan ID (menampilkan data lama, opsi melewati kolom kosong, tetap tervalidasi) berjalan. (@nosyfs)
- [ ] Fitur Delete berdasarkan ID dilengkapi konfirmasi (Y/N) dan penghapusan array (splice/filter) berjalan. (@rielcount)
- [ ] Draft laporan di docs/ diperbarui: 1.5 langkah algoritma Update & Delete, Screenshot 4 dan 5 (@nosyfs)
- [ ]  Draft laporan di docs/ diperbarui: tabel 3.1 (splice/filter), serta 3.2. (@rielcount)
- [ ]  README.md (@mariojg-hebat)

### Progress 6
- [ ] Fitur Search (kata kunci case-insensitive + filter tambahan + tampilan jumlah hasil) telah berfungsi. (@mariojg-hebat)
- [ ] Fitur cetak nota (@mariojg-hebat)
- [ ] README.md (@mariojg-hebat)
- [ ] Draft laporan di docs/ diperbarui: 1.5 langkah algoritma Search, seluruh baris 3.1, Screenshot 6 (@rielcount)

### Progress 7
- [ ] Code freeze, laporan .docx final, README final (semua anggota)
- [ ] Screenshot hasil program dan bukti kontribusi GitHub

# Screenshot
![Screenshot 4](WhatsApp%20Image%202026-12-11%20at%2023.23.45.jpeg)

![Screenshot 1](WhatsApp%20Image%202026-12-11%20at%2023.22.18.jpeg)

![Screenshot 2](WhatsApp%20Image%202026-12-11%20at%2023.22.45.jpeg)

![Screenshot 3](WhatsApp%20Image%202026-12-11%20at%2023.23.34.jpeg)

