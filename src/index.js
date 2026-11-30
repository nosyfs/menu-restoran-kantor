 // Mengimpor modul input sinkron untuk terminal
 
// ----------------------------------------------------------------------------
// [PROGRESS 2 - Jumat, 27 Nov 2026] DEFINISI TIPE DATA, KONSTANTA & VARIABEL
// Mencakup: interface/type entitas, tipe string, number, boolean, const & let
// ----------------------------------------------------------------------------
 
// Struktur entitas Menu (daftar menu restoran yang tersedia)

















 
// Konstanta tetap untuk batas diskon (sama dengan aturan diskon pada proyek awal) dan pembulatan pembayaran
const BATAS_DISKON_PEGAWAI = 250000; // Belanja minimal pegawai agar mendapat diskon (Rp250.000)
const BATAS_DISKON_UMUM = 500000;    // Belanja minimal pelanggan umum agar mendapat diskon (Rp500.000)
const BATAS_DISKON_TENGAH = 500000;  // Batas total belanja untuk diskon tingkat tengah (Rp500.000)
const BATAS_DISKON_BESAR = 1000000;  // Total belanja di atas batas ini mendapat diskon tertinggi (Rp1.000.000)
const KELIPATAN_BULAT = 100;         // Pembulatan ke bawah ke kelipatan ratusan rupiah
 
// Variabel kontrol aplikasi dan counter ID pesanan (menggunakan let karena nilainya berubah)
let jalan = true;      // Penanda perulangan menu utama aktif/berhenti
let counterPesanan = 3; // Pencacah untuk membuat ID pesanan baru yang unik
 
// Data awal (seed data) daftar menu restoran "Noer Chinefood" (10 menu)
const daftarMenu = [
    { id: "M001", nama: "Nasi Goreng Chili", kategori: "Makanan", harga: 18000, tersedia: true },
    { id: "M002", nama: "Bakmi", kategori: "Makanan", harga: 15000, tersedia: true },
    { id: "M003", nama: "Fuyunghai", kategori: "Makanan", harga: 15000, tersedia: true },
    { id: "M004", nama: "Capcay", kategori: "Makanan", harga: 12000, tersedia: true },
    { id: "M005", nama: "Koloke", kategori: "Makanan", harga: 20000, tersedia: true },
    { id: "D001", nama: "Es Teh", kategori: "Minuman", harga: 5000, tersedia: true },
    { id: "D002", nama: "Teh Tarik", kategori: "Minuman", harga: 7000, tersedia: true },
    { id: "D003", nama: "Es Campur", kategori: "Minuman", harga: 10000, tersedia: true },
    { id: "D004", nama: "Air Putih", kategori: "Minuman", harga: 4000, tersedia: true },
    { id: "D005", nama: "Jus", kategori: "Minuman", harga: 8000, tersedia: false }, // Contoh menu sedang kosong
];
 
// Data awal (seed data) pesanan aktif (2 pesanan contoh)
let daftarPesanan = [
    { id: "P001", menuId: "M001", namaMenu: "Nasi Goreng Chili", kategori: "Makanan", harga: 18000, porsi: 2 },
    { id: "P002", menuId: "D001", namaMenu: "Es Teh", kategori: "Minuman", harga: 5000, porsi: 2 },
];
 
