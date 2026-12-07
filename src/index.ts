import * as readlineSync from "readline-sync"; // Mengimpor modul input sinkron untuk terminal
 
// ----------------------------------------------------------------------------
// [PROGRESS 2 - Jumat, 27 Nov 2026] DEFINISI TIPE DATA, KONSTANTA & VARIABEL
// Mencakup: interface/type entitas, tipe string, number, boolean, const & let
// ----------------------------------------------------------------------------
 
// Struktur entitas Menu (daftar menu restoran yang tersedia)
interface Menu {
    id: string;         // Kode unik menu, contoh: "M001"
    nama: string;       // Nama makanan atau minuman
    kategori: string;   // Kategori menu: "Makanan" atau "Minuman"
    harga: number;      // Harga satuan dalam Rupiah
    tersedia: boolean;  // Status ketersediaan menu
}
 
// Struktur entitas Pesanan (data pesanan aktif yang dikelola dengan CRUD)
interface Pesanan {
    id: string;         // Kode unik pesanan, contoh: "P001"
    menuId: string;     // ID menu yang dipesan
    namaMenu: string;   // Nama menu yang dipesan
    kategori: string;   // Kategori menu ("Makanan" atau "Minuman")
    harga: number;      // Harga satuan saat dipesan
    porsi: number;      // Jumlah porsi pesanan (bilangan bulat positif)
}
 
// Konstanta tetap untuk batas diskon (sama dengan aturan diskon pada proyek awal) dan pembulatan pembayaran
const BATAS_DISKON_PEGAWAI: number = 250000; // Belanja minimal pegawai agar mendapat diskon (Rp250.000)
const BATAS_DISKON_UMUM: number = 500000;    // Belanja minimal pelanggan umum agar mendapat diskon (Rp500.000)
const BATAS_DISKON_TENGAH: number = 500000;  // Batas total belanja untuk diskon tingkat tengah (Rp500.000)
const BATAS_DISKON_BESAR: number = 1000000;  // Total belanja di atas batas ini mendapat diskon tertinggi (Rp1.000.000)
const KELIPATAN_BULAT: number = 100;         // Pembulatan ke bawah ke kelipatan ratusan rupiah
 
// Variabel kontrol aplikasi dan counter ID pesanan (menggunakan let karena nilainya berubah)
let jalan: boolean = true;      // Penanda perulangan menu utama aktif/berhenti
let counterPesanan: number = 3; // Pencacah untuk membuat ID pesanan baru yang unik
 
// Data awal (seed data) daftar menu restoran "Noer Chinefood" (10 menu)
const daftarMenu: Menu[] = [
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
let daftarPesanan: Pesanan[] = [
    { id: "P001", menuId: "M001", namaMenu: "Nasi Goreng Chili", kategori: "Makanan", harga: 18000, porsi: 2 },
    { id: "P002", menuId: "D001", namaMenu: "Es Teh", kategori: "Minuman", harga: 5000, porsi: 2 },
];
 
// ----------------------------------------------------------------------------
// [PROGRESS 2 - Jumat, 27 Nov 2026] FUNGSI BANTU & PERHITUNGAN BERTIPE
// Mencakup: fungsi dengan return nilai hitung, fungsi void, operator aritmatika,
// perbandingan, logika, compound, dan seleksi kondisi (if, switch, nested 3 tingkat)
// ----------------------------------------------------------------------------

// Fungsi bertipe number dengan parameter: menghitung subtotal satu pesanan (harga * porsi)
function hitungSubtotal(harga: number, porsi: number): number {
    // Menggunakan operator aritmatika perkalian (*)
    return harga * porsi;
}

// Fungsi bertipe number tanpa parameter: menghitung total seluruh pesanan menggunakan loop for...of & compound (+=)
function hitungTotalBelanja(): number {
    let total: number = 0; // Inisialisasi akumulator total belanja
    for (const item of daftarPesanan) {
        const subtotal: number = hitungSubtotal(item.harga, item.porsi); // Hitung subtotal tiap item
        total += subtotal; // Menggunakan operator compound assignment (+=)
    }
    return total; // Mengembalikan total belanja sebelum diskon
}

// Fungsi bertipe number dengan parameter: menentukan persentase diskon berdasarkan status dan total belanja
// Memuat seleksi kondisi if majemuk (&&) dan nested 3 tingkat (if -> if -> if/else if)
function tentukanPersentaseDiskon(status: string, totalBelanja: number): number {
    let persenDiskon: number = 0; // Nilai default diskon 0%

    // Tingkat 1: cek status pembeli
    if (status === "pegawai") {
        // Tingkat 2: cek apakah memenuhi syarat minimal diskon pegawai
        if (totalBelanja >= BATAS_DISKON_PEGAWAI && totalBelanja > 0) {
            // Tingkat 3: tentukan besaran persentase berdasarkan nominal total belanja
            if (totalBelanja > BATAS_DISKON_BESAR) {
                persenDiskon = 20; // Diskon 20% untuk pegawai belanja di atas Rp1.000.000
            } else if (totalBelanja >= BATAS_DISKON_TENGAH) {
                persenDiskon = 15; // Diskon 15% untuk pegawai belanja Rp500.000 - Rp1.000.000
            } else {
                persenDiskon = 10; // Diskon 10% untuk pegawai belanja Rp250.000 - Rp499.999
            }
        }
    } else if (status === "umum") {
        // Tingkat 2: cek apakah memenuhi syarat minimal diskon umum
        if (totalBelanja >= BATAS_DISKON_UMUM && totalBelanja > 0) {
            // Tingkat 3: tentukan besaran persentase berdasarkan nominal total belanja
            if (totalBelanja > BATAS_DISKON_BESAR) {
                persenDiskon = 15; // Diskon 15% untuk umum belanja di atas Rp1.000.000
            } else {
                persenDiskon = 10; // Diskon 10% untuk umum belanja Rp500.000 - Rp1.000.000
            }
        }
    }

    return persenDiskon; // Mengembalikan persentase diskon (angka 0..20)
}
// Fungsi bertipe number dengan parameter: membulatkan nominal pembayaran ke bawah ke kelipatan ratusan
function bulatkanKeRatusan(nominal: number): number {
    // Menggunakan operator aritmatika modulo (%) dan pengurangan (-)
    const sisa: number = nominal % KELIPATAN_BULAT;
    return nominal - sisa;
}

// Fungsi bertipe number dengan parameter: menghitung nominal potongan harga dari persentase diskon
function hitungPotongan(totalBelanja: number, persenDiskon: number): number {
    let potongan: number = totalBelanja;
    potongan *= persenDiskon;   
    potongan /= 100; // Mengubah persentase diskon menjadi nominal
    return Math.round(potongan); // Dibulatkan ke rupiah terdekat
}

// Fungsi bertipe number dengan parameter: menghitung total yang dibayar setelah dikurangi potongan lalu dibulatkan
function hitungTotalBayar(totalBelanja: number, potongan: number): number {
    let sisaBayar: number = totalBelanja; // Mulai dari total sebelum diskon
    sisaBayar -= potongan;                // Compound assignment pengurangan (-=)
    return bulatkanKeRatusan(sisaBayar);  // Dibulatkan ke bawah ke ratusan rupiah
}

// Fungsi bertipe number tanpa parameter: menghitung rata-rata harga per porsi dari seluruh pesanan
function hitungRataRataPerPorsi(): number {
    let totalPorsi: number = 0; // Akumulator jumlah porsi
    daftarPesanan.forEach((item: Pesanan) => {
        totalPorsi += item.porsi; // Menjumlahkan porsi tiap pesanan
    });
    // Operator perbandingan !== mencegah pembagian dengan nol
    if (totalPorsi !== 0) {
        return hitungTotalBelanja() / totalPorsi; // Operator aritmatika pembagian (/)
    }
    return 0;
}

// Fungsi bertipe boolean dengan parameter: memvalidasi input bilangan bulat positif (bukan NaN dan > 0)
function validasiBilanganBulatPositif(nilai: number): boolean {
    // Menggunakan operator perbandingan dan logika (||, !, <=)
    if (Number.isNaN(nilai) || !Number.isInteger(nilai) || nilai <= 0) {
        return false; // Input tidak valid
    }
    return true; // Input valid
}

// Fungsi bertipe void tanpa parameter: menampilkan daftar menu restoran ke terminal
function tampilkanDaftarMenu(): void {
    console.log("\n============================================================");
    console.log("                  DAFTAR MENU NOER CHINEFOOD              ");
    console.log("============================================================");
    // Menggunakan perulangan for standar dengan index
    for (let i: number = 0; i < daftarMenu.length; i++) {
        const m: Menu = daftarMenu[i]!; // Mengambil elemen menu pada index ke-i
        const statusTersedia: string = m.tersedia ? "Tersedia" : "Habis"; // Operator ternary
        console.log(
            `${i + 1}. [${m.id}] ${m.nama} (${m.kategori}) - Rp${m.harga.toLocaleString("id-ID")} | ${statusTersedia}`
        );
    }
    console.log("============================================================");
}
// ----------------------------------------------------------------------------
// [PROGRESS 2 - Jumat, 27 Nov 2026] MENU UTAMA & LOOP PERULANGAN (WHILE + SWITCH)
// Program terus berulang sampai pengguna memilih opsi Keluar (0)
// ----------------------------------------------------------------------------
function jalankanAplikasi(): void {
    // Perulangan utama aplikasi menggunakan while
    while (jalan) {
        console.log("\n--------------------------------------------");
        console.log("          NOER CHINEFOOD - MENU UTAMA       ");
        console.log("--------------------------------------------");
        console.log("1. Tambah Pesanan (Create)");
        console.log("2. Lihat Pesanan (Read)");
        console.log("3. Ubah Pesanan (Update)");
        console.log("4. Hapus Pesanan (Delete)");
        console.log("5. Cari Menu (Search)");
        console.log("6. Bayar dan Cetak Nota");
        console.log("0. Keluar");
        console.log("--------------------------------------------");

        const pilihanInput: string = readlineSync.question("Pilih menu (0-6): ").trim();
        const pilihan: number = Number(pilihanInput);

        // Validasi dasar jika input bukan angka bulat
        if (pilihanInput === "" || Number.isNaN(pilihan) || !Number.isInteger(pilihan)) {
            console.log("Input menu tidak valid! Masukkan angka 0 sampai 6.");
            continue; // Lanjut ke iterasi menu utama berikutnya
        }

        // Seleksi kondisi switch dengan minimal 3 case + default dan break yang tepat
        switch (pilihan) {
            case 1:
                tambahPesanan();
                break;
            case 2:
                lihatPesanan();
                break;
            case 3:
                ubahPesanan();
                break;
            case 4:
                hapusPesanan();
                break;
            case 5:
                cariMenu();
                break;
            case 6:
                bayarDanCetakNota();
                break;
            case 0:
                jalan = false; // Menghentikan perulangan while menu utama
                console.log("\nTerima kasih telah berkunjung ke Noer Chinefood!");
                break;
            default:
                console.log("Pilihan tidak tersedia! Silakan pilih angka 0 sampai 6.");
                break;
        }
    }
}

// Memulai eksekusi program utama aplikasi console TypeScript
jalankanAplikasi();

// ----------------------------------------------------------------------------
// FITUR CREATE (TAMBAH PESANAN) & VALIDASI
// Alur: pilih menu -> isi jumlah porsi -> buat ID unik -> simpan -> tampilkan
// ----------------------------------------------------------------------------

// Fungsi bantu: membuat ID pesanan unik (P001, P002, dst.)
function buatIdPesananBaru(): string {
    let id: string = `P${String(counterPesanan).padStart(3, "0")}`;

    // Jika ID sudah dipakai, naikkan counter sampai menemukan ID yang kosong
    while (daftarPesanan.some((p: Pesanan) => p.id === id)) {
        counterPesanan++;
        id = `P${String(counterPesanan).padStart(3, "0")}`;
    }

    counterPesanan++; // Siapkan counter untuk pesanan berikutnya
    return id;
}

function tambahPesanan(): void {
    tampilkanDaftarMenu(); // Tampilkan daftar menu agar pengguna bisa memilih ID

    // ------------------------------------------------------------------
    // LANGKAH 1: Pilih menu (ulangi sampai ID valid dan menu tersedia)
    // ------------------------------------------------------------------
    let menuDipilih: Menu | undefined = undefined;

    while (!menuDipilih) {
        const inputIdMenu: string = readlineSync
            .question("Masukkan ID Menu (contoh: M001 atau D001, ketik 0 untuk batal): ")
            .trim()
            .toUpperCase();

        // Batalkan proses
        if (inputIdMenu === "0") {
            console.log("Penambahan pesanan dibatalkan.");
            return;
        }

        // Input tidak boleh kosong
        if (inputIdMenu === "") {
            console.log("Error: ID menu tidak boleh kosong!");
            continue;
        }

        // Cari menu berdasarkan ID
        const ditemukan: Menu | undefined = daftarMenu.find(
            (item: Menu) => item.id === inputIdMenu
        );

        if (!ditemukan) {
            console.log(`Error: Menu dengan ID "${inputIdMenu}" tidak ditemukan.`);
        } else if (!ditemukan.tersedia) {
            console.log(`Error: Menu "${ditemukan.nama}" sedang habis/tidak tersedia.`);
        } else {
            menuDipilih = ditemukan; // Valid -> loop berhenti
        }
    }

    // ------------------------------------------------------------------
    // LANGKAH 2: Isi jumlah porsi (harus bilangan bulat > 0)
    // ------------------------------------------------------------------
    let porsiValid: number = 0;

    while (porsiValid <= 0) {
        const inputPorsi: string = readlineSync
            .question("Masukkan jumlah porsi: ")
            .trim();

        if (inputPorsi === "") {
            console.log("Error: Jumlah porsi tidak boleh kosong!");
            continue;
        }

        const angkaPorsi: number = Number(inputPorsi);

        if (!validasiBilanganBulatPositif(angkaPorsi)) {
            console.log("Error: Jumlah porsi harus berupa angka bulat positif (lebih dari 0)!");
            continue;
        }

        porsiValid = angkaPorsi; // Valid -> loop berhenti
    }

    // ------------------------------------------------------------------
    // LANGKAH 3: Buat objek pesanan baru
    // ------------------------------------------------------------------
    const pesananBaru: Pesanan = {
        id: buatIdPesananBaru(),
        menuId: menuDipilih.id,
        namaMenu: menuDipilih.nama,
        kategori: menuDipilih.kategori,
        harga: menuDipilih.harga, // Disalin agar perubahan harga menu tidak mengubah pesanan lama
        porsi: porsiValid,
    };

    // ------------------------------------------------------------------
    // LANGKAH 4: Simpan ke array dan tampilkan hasil
    // ------------------------------------------------------------------
    daftarPesanan.push(pesananBaru);

    const subtotalBaru: number = hitungSubtotal(pesananBaru.harga, pesananBaru.porsi);

    console.log(
        `\nBerhasil! Pesanan [${pesananBaru.id}] ${pesananBaru.namaMenu} x${pesananBaru.porsi} ditambahkan (Subtotal: Rp${subtotalBaru.toLocaleString("id-ID")}).`
    );
}


// ----------------------------------------------------------------------------
// [PROGRESS 4 - Rabu, 2 Des 2026] FITUR READ (LIHAT SEMUA & DETAIL BY ID)
// Mencakup: tampil seluruh data rapi, detail by ID via find/findIndex, loop,
// serta pesan khusus jika data kosong atau ID tidak ditemukan
// ----------------------------------------------------------------------------
function lihatPesanan(): void {
    console.log("\n============================================================");
    console.log("                     DAFTAR PESANAN AKTIF                   ");
    console.log("============================================================");

    // Kasus tepi: cek apakah array pesanan masih kosong
    if (daftarPesanan.length === 0) {
        console.log("Belum ada pesanan yang tercatat saat ini.");
        return;
    }

    // Menampilkan seluruh data pesanan menggunakan forEach()
    daftarPesanan.forEach((pesanan: Pesanan, index: number) => {
        const subtotal: number = hitungSubtotal(pesanan.harga, pesanan.porsi);
        console.log(
            `${index + 1}. ID: ${pesanan.id} | ${pesanan.namaMenu} [${pesanan.kategori}] | ` +
            `Harga: Rp${pesanan.harga.toLocaleString("id-ID")} | Porsi: ${pesanan.porsi} | ` +
            `Subtotal: Rp${subtotal.toLocaleString("id-ID")}`
        );
    });

    const totalSementara: number = hitungTotalBelanja();
    console.log("------------------------------------------------------------");
    console.log(`Total Sementara (Sebelum Diskon): Rp${totalSementara.toLocaleString("id-ID")}`);
    console.log("============================================================");

    // Menanyakan apakah pengguna ingin melihat detail satu pesanan berdasarkan ID
    const lihatDetail: string = readlineSync
        .question("Ingin melihat detail satu pesanan berdasarkan ID? (Y/N): ")
        .trim()
        .toUpperCase();

    if (lihatDetail === "Y") {
        const cariId: string = readlineSync.question("Masukkan ID Pesanan (contoh: P001): ").trim().toUpperCase();

        // Menggunakan findIndex() untuk mencari posisi data berdasarkan ID
        const idx: number = daftarPesanan.findIndex((item: Pesanan) => item.id === cariId);

        // Menggunakan find() untuk mengambil objek pesanan berdasarkan ID
        const detailPesanan: Pesanan | undefined = daftarPesanan.find((item: Pesanan) => item.id === cariId);

        if (idx === -1 || !detailPesanan) {
            console.log(`Pesanan dengan ID "${cariId}" tidak ditemukan.`);
        } else {
            const subtotalDetail: number = hitungSubtotal(detailPesanan.harga, detailPesanan.porsi);
            console.log("\n--- DETAIL PESANAN ---");
            console.log(`Index Array   : ${idx}`);
            console.log(`ID Pesanan    : ${detailPesanan.id}`);
            console.log(`ID Menu       : ${detailPesanan.menuId}`);
            console.log(`Nama Menu     : ${detailPesanan.namaMenu}`);
            console.log(`Kategori      : ${detailPesanan.kategori}`);
            console.log(`Harga Satuan  : Rp${detailPesanan.harga.toLocaleString("id-ID")}`);
            console.log(`Jumlah Pogit i  : ${detailPesanan.porsi}`);
            console.log(`Subtotal      : Rp${subtotalDetail.toLocaleString("id-ID")}`);
            console.log("----------------------");
        }
    }
}

// ----------------------------------------------------------------------------
// [PROGRESS 5] FITUR UPDATE (UBAH PESANAN BERDASARKAN ID)
// Mencakup: cari by ID, tampilkan data lama, opsi lewati input kosong,
// validasi menu tersedia & jumlah porsi bilangan bulat positif
// ----------------------------------------------------------------------------
function ubahPesanan(): void {
    console.log("\n============================================================");
    console.log("                        UBAH PESANAN                        ");
    console.log("============================================================");

    if (daftarPesanan.length === 0) {
        console.log("Belum ada pesanan yang dapat diubah.");
        return;
    }

    daftarPesanan.forEach((pesanan: Pesanan, index: number) => {
        const subtotal: number = hitungSubtotal(pesanan.harga, pesanan.porsi);
        console.log(
            `${index + 1}. ID: ${pesanan.id} | ${pesanan.namaMenu} | Porsi: ${pesanan.porsi} | Subtotal: Rp${subtotal.toLocaleString("id-ID")}`
        );
    });

    const inputId: string = readlineSync
        .question("Masukkan ID Pesanan yang ingin diubah (contoh: P001, ketik 0 untuk batal): ")
        .trim()
        .toUpperCase();

    if (inputId === "0" || inputId === "") {
        console.log("Perubahan pesanan dibatalkan.");
        return;
    }

    const idxTarget: number = daftarPesanan.findIndex((item: Pesanan) => item.id === inputId);
    const pesananLama: Pesanan | undefined = daftarPesanan[idxTarget];

    if (idxTarget === -1 || !pesananLama) {
        console.log(`Error: Pesanan dengan ID "${inputId}" tidak ditemukan.`);
        return;
    }

    const subtotalLama: number = hitungSubtotal(pesananLama.harga, pesananLama.porsi);
    console.log("\n--- DATA PESANAN SAAT INI ---");
    console.log(`ID Pesanan   : ${pesananLama.id}`);
    console.log(`ID & Nama    : [${pesananLama.menuId}] ${pesananLama.namaMenu} (${pesananLama.kategori})`);
    console.log(`Harga Satuan : Rp${pesananLama.harga.toLocaleString("id-ID")}`);
    console.log(`Jumlah Porsi : ${pesananLama.porsi}`);
    console.log(`Subtotal     : Rp${subtotalLama.toLocaleString("id-ID")}`);
    console.log("-----------------------------");

    tampilkanDaftarMenu();

    // 1. Ubah menu (kosongkan untuk mempertahankan menu lama)
    let menuBaru: Menu = {
        id: pesananLama.menuId,
        nama: pesananLama.namaMenu,
        kategori: pesananLama.kategori,
        harga: pesananLama.harga,
        tersedia: true,
    };

    while (true) {
        const inputMenuBaru: string = readlineSync
            .question(`Masukkan ID Menu baru (kosongkan/Enter untuk tetap [${pesananLama.menuId}] ${pesananLama.namaMenu}): `)
            .trim()
            .toUpperCase();

        if (inputMenuBaru === "") {
            break;
        }

        const ditemukan: Menu | undefined = daftarMenu.find((m: Menu) => m.id === inputMenuBaru);
        if (!ditemukan) {
            console.log(`Error: Menu dengan ID "${inputMenuBaru}" tidak ditemukan.`);
        } else if (!ditemukan.tersedia) {
            console.log(`Error: Menu "${ditemukan.nama}" sedang habis/tidak tersedia.`);
        } else {
            menuBaru = ditemukan;
            break;
        }
    }

    // 2. Ubah jumlah porsi (kosongkan untuk mempertahankan porsi lama)
    let porsiBaru: number = pesananLama.porsi;

    while (true) {
        const inputPorsiBaru: string = readlineSync
            .question(`Masukkan jumlah porsi baru (kosongkan/Enter untuk tetap ${pesananLama.porsi}): `)
            .trim();

        if (inputPorsiBaru === "") {
            break;
        }

        const angkaPorsi: number = Number(inputPorsiBaru);
        if (!validasiBilanganBulatPositif(angkaPorsi)) {
            console.log("Error: Jumlah porsi harus berupa angka bulat positif (lebih dari 0)!");
            continue;
        }

        porsiBaru = angkaPorsi;
        break;
    }

    // 3. Simpan pembaruan ke array pesanan
    const pesananDiperbarui: Pesanan = {
        id: pesananLama.id,
        menuId: menuBaru.id,
        namaMenu: menuBaru.nama,
        kategori: menuBaru.kategori,
        harga: menuBaru.harga,
        porsi: porsiBaru,
    };

    daftarPesanan[idxTarget] = pesananDiperbarui;

    const subtotalBaru: number = hitungSubtotal(pesananDiperbarui.harga, pesananDiperbarui.porsi);
    console.log(
        `\nBerhasil! Pesanan [${pesananDiperbarui.id}] diperbarui menjadi ${pesananDiperbarui.namaMenu} x${pesananDiperbarui.porsi} (Subtotal: Rp${subtotalBaru.toLocaleString("id-ID")}).`
    );
}
// ----------------------------------------------------------------------------
// [PROGRESS 5 - Jumat, 4 Des 2026] DELETE PESANAN
//  hapus data by ID dengan konfirmasi Y/N menggunakan splice()
// ----------------------------------------------------------------------------
function hapusPesanan(): void {
    console.log("\n--- HAPUS PESANAN ---");

    // Cek jika daftar pesanan kosong
    if (daftarPesanan.length === 0) {
        console.log("Belum ada pesanan yang dapat dihapus.");
        return;
    }

    const targetId: string = readlineSync.question("Masukkan ID Pesanan yang ingin dihapus: ").trim().toUpperCase();
    const indexTarget: number = daftarPesanan.findIndex((item: Pesanan) => item.id === targetId);

    // Pesan jika ID tidak ditemukan
    if (indexTarget === -1) {
        console.log(`Pesanan dengan ID "${targetId}" tidak ditemukan.`);
        return;
    }

    const pesananDihapus: Pesanan = daftarPesanan[indexTarget]!;
    const konfirmasi: string = readlineSync
        .question(`Yakin ingin menghapus pesanan [${pesananDihapus.id}] ${pesananDihapus.namaMenu}? (Y/N): `)
        .trim()
        .toUpperCase();

    // Konfirmasi penghapusan Y/N
    if (konfirmasi === "Y") {
        // Menghapus 1 elemen pada posisi indexTarget menggunakan splice()
        daftarPesanan.splice(indexTarget, 1);
        console.log(`Pesanan [${pesananDihapus.id}] ${pesananDihapus.namaMenu} berhasil dihapus.`);
    } else {
        console.log("Penghapusan pesanan dibatalkan.");
    }
}
// ----------------------------------------------------------------------------
// [PROGRESS 6 - Senin, 7 Des 2026] FITUR SEARCH (KATA KUNCI + FILTER)
// Mencakup: pencarian case-insensitive + filter kategori & harga maksimum +
// array.filter() + menampilkan jumlah hasil & pesan jika tidak ditemukan
// ----------------------------------------------------------------------------
function cariMenu(): void {
    console.log("\n--- CARI MENU NOER CHINEFOOD ---");

    let kataKunci: string = "";

    // Validasi kata kunci tidak boleh kosong
    while (kataKunci === "") {
        kataKunci = readlineSync.question("Masukkan kata kunci nama menu: ").trim().toLowerCase();
        if (kataKunci === "") {
            console.log("Error: Kata kunci pencarian tidak boleh kosong!");
        }
    }

    // Filter tambahan 1: kategori menu (opsional, Enter untuk semua kategori)
    const inputKategori: string = readlineSync
        .question("Filter kategori (Makanan/Minuman, tekan Enter untuk semua): ")
        .trim()
        .toLowerCase();

    // Filter tambahan 2: batas harga maksimum (opsional, Enter untuk tanpa batas harga)
    let batasHargaMaks: number | null = null;
    while (true) {
        const inputHarga: string = readlineSync
            .question("Filter harga maksimum Rp (tekan Enter untuk tanpa batas): ")
            .trim();

        if (inputHarga === "") {
            break; // Tanpa filter harga maksimum
        }

        const hargaAngka: number = Number(inputHarga);
        if (Number.isNaN(hargaAngka) || hargaAngka < 0) {
            console.log("Error: Harga maksimum harus berupa angka 0 atau lebih!");
            continue;
        }

        batasHargaMaks = hargaAngka;
        break;
    }

    // Penyaringan data menggunakan filter() dengan pencocokan kata kunci case-insensitive dan filter tambahan
    const hasilPencarian: Menu[] = daftarMenu.filter((menu: Menu) => {
        const cocokNama: boolean = menu.nama.toLowerCase().includes(kataKunci);
        const cocokKategori: boolean =
            inputKategori === "" || menu.kategori.toLowerCase() === inputKategori;
        const cocokHarga: boolean =
            batasHargaMaks === null || menu.harga <= batasHargaMaks;

        return cocokNama && cocokKategori && cocokHarga;
    });

    console.log(`\nJumlah hasil ditemukan: ${hasilPencarian.length}`);

    if (hasilPencarian.length === 0) {
        console.log("Menu yang sesuai dengan kriteria pencarian tidak ditemukan.");
        return;
    }

    // Menampilkan hasil pencarian yang cocok
    hasilPencarian.forEach((item: Menu, idx: number) => {
        const ketersediaan: string = item.tersedia ? "Tersedia" : "Habis";
        console.log(
            `${idx + 1}. [${item.id}] ${item.nama} | Kategori: ${item.kategori} | ` +
            `Harga: Rp${item.harga.toLocaleString("id-ID")} | Status: ${ketersediaan}`
        );
    });
}
// [PROGRESS 7 - Jumat, 11 Des 2026] PEMBAYARAN, DISKON & CETAK NOTA
// Mengembangkan logika pembayaran & diskon dari proyek awal ke alur aplikasi UAS
// ----------------------------------------------------------------------------
function bayarDanCetakNota(): void {
    console.log("\n============================================================");
    console.log("                   PEMBAYARAN & CETAK NOTA                  ");
    console.log("============================================================");

    // Cek apakah ada pesanan yang akan dibayar
    if (daftarPesanan.length === 0) {
        console.log("Belum ada pesanan untuk dibayar.");
        return;
    }

    let statusPembeli: string = "";

    // Loop validasi status pembeli (harus "pegawai" atau "umum")
    while (statusPembeli !== "pegawai" && statusPembeli !== "umum") {
        statusPembeli = readlineSync.question("Masukkan Status Pembeli (Pegawai/Umum): ").trim().toLowerCase();
        if (statusPembeli !== "pegawai" && statusPembeli !== "umum") {
            console.log("Error: Status tidak valid! Masukkan 'Pegawai' atau 'Umum'.");
        }
    }

    const totalSebelumDiskon: number = hitungTotalBelanja();
    const persenDiskon: number = tentukanPersentaseDiskon(statusPembeli, totalSebelumDiskon);

    // Hitung nominal potongan harga (dibulatkan ke rupiah terdekat)
    const potongan: number = hitungPotongan(totalSebelumDiskon, persenDiskon);
    const totalBayar: number = hitungTotalBayar(totalSebelumDiskon, potongan);
    const totalHemat: number = totalSebelumDiskon - totalBayar;

    console.log("\n-------------------- RINCIAN NOTA --------------------");
    for (const pesanan of daftarPesanan) {
        const sub: number = hitungSubtotal(pesanan.harga, pesanan.porsi);
        console.log(`- ${pesanan.namaMenu} (${pesanan.porsi} x Rp${pesanan.harga.toLocaleString("id-ID")}) = Rp${sub.toLocaleString("id-ID")}`);
    }
    console.log("------------------------------------------------------");
    console.log(`Status Pembeli        : ${statusPembeli === "pegawai" ? "Pegawai" : "Umum"}`);
    console.log(`Total Sebelum Diskon  : Rp${totalSebelumDiskon.toLocaleString("id-ID")}`);
    console.log(`Diskon                : ${persenDiskon}%`);
    console.log(`Potongan Harga        : Rp${potongan.toLocaleString("id-ID")}`);
    console.log(`Total Yang Dibayar    : Rp${totalBayar.toLocaleString("id-ID")}`);
    console.log(`Total Hemat           : Rp${totalHemat.toLocaleString("id-ID")}`);
    console.log(`Rata-rata Per Porsi   : Rp${Math.round(hitungRataRataPerPorsi()).toLocaleString("id-ID")}`);

    // Seleksi kondisi pesan apresiasi diskon
    if (persenDiskon > 0 && potongan > 0) {
        console.log(`Keterangan            : Selamat, Anda mendapatkan diskon!`);
    } else {
        console.log(`Keterangan            : Belum ada diskon untuk transaksi ini.`);
    }
    console.log("============================================================");

    // Kosongkan daftar pesanan setelah transaksi selesai dibayar
    daftarPesanan = [];
    console.log("Transaksi selesai. Daftar pesanan telah dikosongkan.");
}