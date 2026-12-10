Kelas / Kelompok   : T1B / Kelompok-9

Judul / Tema       : Noer Chinefood/Menu Restoran kantor

Link Repo Public   : https://github.com/nosyfs/menu-restoran-kantor

# Noer Chinefood
Sistem Pesanan dan Kasir Restoran berbasis terminal (console) menggunakan TypeScript. Proyek tim UAS Mata Kuliah Pemrograman Dasar, Program Studi Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya (Kelas T1-B, Kelompok 9).

# Deskripsi
Noer Chinefood membantu pengguna menyusun dan mengelola pesanan makanan serta minuman restoran secara interaktif melalui terminal, lengkap dengan pencarian menu, perhitungan total belanja, potongan diskon berdasarkan status pembeli (pegawai atau umum) dan nominal transaksi, pembulatan pembayaran ke bawah kelipatan Rp100, serta pencetakan nota. Seluruh data dikelola di memori menggunakan array bertipe (Menu[] dan Pesanan[]) dengan data awal (seed data) berupa 10 menu (M001–D005) dan 2 contoh pesanan aktif (P001–P002).

# Fitur
1. Menu Utama (0–6): Menu berulang hingga keluar (0) dengan penanganan input dan pilihan tidak valid.
2. Create: Tambah pesanan baru dengan validasi ID menu, ketersediaan, dan porsi positif, ID unik, lalu hitung subtotal.
3. Read: Tampil semua pesanan beserta total sementara, detail per ID, serta pesan saat data kosong.
4. Update: Ubah jumlah porsi berdasarkan ID dengan validasi input dan perbarui subtotal.
5. Delete: Hapus pesanan berdasarkan ID dengan konfirmasi Y/N serta penanganan ID tidak ada.
6. Search: Cari menu berdasarkan kata kunci (tidak sensitif kapital) dan filter tambahan, lengkap dengan jumlah hasil.
7. Pembayaran & Nota: Hitung diskon status/nominal, pembulatan ke bawah kelipatan Rp100, rata-rata per porsi, cetak nota, lalu kosongkan pesanan.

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



**Mata Kuliah:** Pemrogaman Dasar

**Tahun Akademik:** 2026/2027
