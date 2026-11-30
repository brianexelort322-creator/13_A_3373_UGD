class PengirimNotifikasi {
    constructor(nama) {
        this.nama = nama;
    }
    kirim(tujuan, pesan) {
        throw new Error("Method kirim() wajib diimplementasikan!");
    }
}
class EmailNotifier extends PengirimNotifikasi {
    constructor(nama) {
        super(nama);
    }
    kirim(tujuan, pesan) {
        console.log(`[EMAIL] ${this.nama} -> ${tujuan}: ${pesan}`);
    }
}
class WhatsAppNotifier extends PengirimNotifikasi {
    constructor(nama) {
        super(nama);
    }
    kirim(tujuan, pesan) {
        console.log(`[WA] ${this.nama} -> ${tujuan}: ${pesan}`);
    }
}
class PagerRusak extends PengirimNotifikasi {
    constructor(nama) {
        super(nama);
    }
}
class LayananPesanan {
    constructor(pengirim) {
        LayananPesanan.validasi(pengirim);
        this.pengirim = pengirim;
    }
    static validasi(pengirim) {
        if (!(pengirim instanceof PengirimNotifikasi)) {
            throw new Error("Pengirim harus turunan PengirimNotifikasi!");
        }
    }
    gantiPengirim(pengirimBaru) {
        LayananPesanan.validasi(pengirimBaru);
        this.pengirim = pengirimBaru;
        console.log(`[INFO] Pengirim diganti ke ${pengirimBaru.nama}.`);
    }
    buatPesanan(kodePesanan, tujuan) {
        console.log(`[PESANAN] ${kodePesanan} berhasil dibuat.`);
        this.pengirim.kirim(tujuan, `Pesanan ${kodePesanan} sedang diproses.`);
    }
}
// ===== Kode pengujian =====
console.log("=== ORDER NOTIFICATION SERVICE ===");
let layanan;
try {
    const email = new EmailNotifier("Email_3373");
    layanan = new LayananPesanan(email);
    layanan.buatPesanan("PSN-01", "budi@mail.com");
} catch (error) {
    console.log(`[GAGAL] ${error.message}`);
}
try {
    const whatsapp = new WhatsAppNotifier("WhatsApp_3373");
    layanan.gantiPengirim(whatsapp);
    layanan.buatPesanan("PSN-02", "081234567890");
} catch (error) {
    console.log(`[GAGAL] ${error.message}`);
}
try {
    const pager = new PagerRusak("Pager_3373");
    layanan.gantiPengirim(pager);
    layanan.buatPesanan("PSN-03", "pager-01");
} catch (error) {
    console.log(`[GAGAL] ${error.message}`);
}
try {
    const pengirimBiasa = { kirim() {} };
    const layananBaru = new LayananPesanan(pengirimBiasa);
} catch (error) {
    console.log(`[GAGAL] ${error.message}`);
}