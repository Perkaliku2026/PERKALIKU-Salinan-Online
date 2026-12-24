// ========================================
// PERKALIKU
// Sistem Pergantian Layar
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const screenHome = document.getElementById("screenHome");
    const screenMenu = document.getElementById("screenMenu");

    // Saat aplikasi pertama dibuka
    screenHome.style.display = "flex";
    screenMenu.style.display = "none";

});


// ========================================
// MULAI PETUALANGAN
// ========================================

function mulaiPetualangan() {

    const screenHome = document.getElementById("screenHome");
    const screenMenu = document.getElementById("screenMenu");

    // Bersihkan class animasi sebelumnya
    screenHome.classList.remove("screen-masuk");
    screenMenu.classList.remove("screen-masuk");

    // Animasi Home keluar
    screenHome.classList.add("screen-keluar");

    setTimeout(() => {

        // Sembunyikan Home
        screenHome.style.display = "none";

        // Tampilkan Menu
        screenMenu.style.display = "block";

        // Animasi Menu masuk
        screenMenu.classList.remove("screen-keluar");
        screenMenu.classList.add("screen-masuk");

    }, 450);
}

// ========================================
// KEMBALI KE HALAMAN PEMBUKA
// ========================================

function kembaliKeHome() {

    const screenHome = document.getElementById("screenHome");
    const screenMenu = document.getElementById("screenMenu");

    // Bersihkan class animasi sebelumnya
    screenMenu.classList.remove("screen-masuk");
    screenHome.classList.remove("screen-masuk");

    // Animasi Menu keluar
    screenMenu.classList.add("screen-keluar");

    setTimeout(() => {

        // Sembunyikan Menu
        screenMenu.style.display = "none";

        // Tampilkan Home
        screenHome.style.display = "flex";

        // Animasi Home masuk
        screenHome.classList.remove("screen-keluar");
        screenHome.classList.add("screen-masuk");

    }, 450);
}

function bukaMenu(namaMenu) {

    const screenMenu = document.getElementById("screenMenu");
    const screenMateri = document.getElementById("screenMateri");

    // ========================================
    // MATERI PERKALIAN
    // ========================================

    if (namaMenu === "Materi Perkalian") {

        // Sembunyikan menu utama
        screenMenu.style.display = "none";

        // Tampilkan halaman materi
        screenMateri.style.display = "block";

        // Jalankan animasi masuk
        screenMateri.classList.remove("screen-keluar");
        screenMateri.classList.add("screen-masuk");

        return;
    }


    // ========================================
    // MENU LAINNYA
    // ========================================

    alert(
        "🚧 " + namaMenu +
        "\n\nFitur ini sedang kita bangun."
    );

}
// ========================================
// KEMBALI DARI MATERI KE MENU UTAMA
// ========================================

function kembaliKeMenu() {

    const screenMateri = document.getElementById("screenMateri");
    const screenMenu = document.getElementById("screenMenu");

    // Sembunyikan halaman materi
    screenMateri.style.display = "none";

    // Tampilkan kembali menu utama
    screenMenu.style.display = "block";

    // Jalankan animasi masuk
    screenMenu.classList.remove("screen-keluar");
    screenMenu.classList.add("screen-masuk");
}
// ========================================
// BUKA MATERI
// ========================================

function bukaMateri(jenisMateri) {

    const screenMateri =
        document.getElementById("screenMateri");

    const screenPengertian =
        document.getElementById("screenPengertian");


    // ========================================
    // MATERI: APA ITU PERKALIAN?
    // ========================================

    if (jenisMateri === "pengertian") {

        // Animasi pilihan materi keluar
        screenMateri.classList.remove("screen-masuk");
        screenMateri.classList.add("screen-keluar");


        setTimeout(() => {

            // Sembunyikan pilihan materi
            screenMateri.style.display = "none";

            // Tampilkan materi pengertian
            screenPengertian.style.display = "block";

            // Animasi materi masuk
            screenPengertian.classList.remove("screen-keluar");
            screenPengertian.classList.add("screen-masuk");

        }, 800);

    }


    // ========================================
    // MATERI: PERKALIAN DASAR
    // ========================================

    if (jenisMateri === "dasar") {

        screenMateri.classList.remove("screen-masuk");
        screenMateri.classList.add("screen-keluar");

        setTimeout(() => {

            screenMateri.style.display = "none";

            const screenDasar =
                document.getElementById("screenPerkalianDasar");

            screenDasar.style.display = "block";

            screenDasar.classList.remove("screen-keluar");
            screenDasar.classList.add("screen-masuk");

        }, 800);

    }


    // ========================================
    // MATERI: CARA MUDAH MENGHITUNG
    // ========================================

    if (jenisMateri === "cara") {

        screenMateri.classList.remove("screen-masuk");
        screenMateri.classList.add("screen-keluar");

        setTimeout(() => {

            screenMateri.style.display = "none";

            const screenCara =
                document.getElementById("screenCaraMenghitung");

            screenCara.style.display = "block";

            screenCara.classList.remove("screen-keluar");
            screenCara.classList.add("screen-masuk");

        }, 800);

    }

    // ========================================
    // MATERI: TRIK PERKALIAN
    // ========================================

    if (jenisMateri === "trik") {

        screenMateri.classList.remove("screen-masuk");
        screenMateri.classList.add("screen-keluar");

        setTimeout(() => {

            screenMateri.style.display = "none";

            const screenTrik =
                document.getElementById("screenTrikPerkalian");

            screenTrik.style.display = "block";

            screenTrik.classList.remove("screen-keluar");
            screenTrik.classList.add("screen-masuk");

        }, 800);

    }

    // ========================================
    // MATERI: CONTOH SOAL
    // ========================================

    if (jenisMateri === "contoh") {

        screenMateri.classList.remove("screen-masuk");
        screenMateri.classList.add("screen-keluar");

        setTimeout(() => {

            screenMateri.style.display = "none";

            const screenContohMateri =
                document.getElementById("screenContohSoalMateri");

            screenContohMateri.style.display = "block";

            screenContohMateri.classList.remove("screen-keluar");
            screenContohMateri.classList.add("screen-masuk");

        }, 800);

    }
    // ========================================
    // MATERI: LATIHAN CEPAT
    // ========================================

   if (jenisMateri === "latihan") {

    screenMateri.classList.remove("screen-masuk");
    screenMateri.classList.add("screen-keluar");

    setTimeout(() => {

        screenMateri.style.display = "none";

        const screenLatihanCepat =
            document.getElementById("screenLatihanCepat");

        screenLatihanCepat.style.display = "block";

        screenLatihanCepat.classList.remove("screen-keluar");
        screenLatihanCepat.classList.add("screen-masuk");

        mulaiLatihanCepat();

    }, 800);

}

}


// ========================================
// KEMBALI KE PILIHAN MATERI
// ========================================

function kembaliKeMateri() {

    const screenMateri =
        document.getElementById("screenMateri");

    const screenPengertian =
        document.getElementById("screenPengertian");


    // Animasi materi pengertian keluar
    screenPengertian.classList.remove("screen-masuk");
    screenPengertian.classList.add("screen-keluar");


    setTimeout(() => {

        // Sembunyikan materi pengertian
        screenPengertian.style.display = "none";

        // Tampilkan pilihan materi
        screenMateri.style.display = "block";

        // Animasi pilihan materi masuk
        screenMateri.classList.remove("screen-keluar");
        screenMateri.classList.add("screen-masuk");

    }, 800);

}function jawabPengertian(jawaban) {

    const hasil = document.getElementById("hasilPengertian");

    if (jawaban === 8) {

        hasil.innerHTML =
            "🎉 Hebat! Jawaban kamu benar. " +
            "4 × 2 = 8";

        hasil.style.color = "#27ae60";

    } else {

        hasil.innerHTML =
            "😊 Belum tepat. Yuk hitung lagi jumlah apelnya!";

        hasil.style.color = "#e74c3c";

    }

}// ========================================
// LANJUT DARI PENGERTIAN KE CONTOH
// ========================================

function lanjutKeContohPerkalian() {

    const screenPengertian =
        document.getElementById("screenPengertian");

    const screenContoh =
        document.getElementById("screenContohPerkalian");


    // Screen pengertian keluar
    screenPengertian.classList.remove("screen-masuk");
    screenPengertian.classList.add("screen-keluar");


    setTimeout(() => {

        screenPengertian.style.display = "none";

        screenContoh.style.display = "block";

        screenContoh.classList.remove("screen-keluar");
        screenContoh.classList.add("screen-masuk");

    }, 800);

}


// ========================================
// KEMBALI KE PENGERTIAN
// ========================================

function kembaliKePengertian() {

    const screenPengertian =
        document.getElementById("screenPengertian");

    const screenContoh =
        document.getElementById("screenContohPerkalian");


    // Contoh keluar
    screenContoh.classList.remove("screen-masuk");
    screenContoh.classList.add("screen-keluar");


    setTimeout(() => {

        screenContoh.style.display = "none";

        screenPengertian.style.display = "block";

        screenPengertian.classList.remove("screen-keluar");
        screenPengertian.classList.add("screen-masuk");

    }, 800);

}// ========================================
// LANJUT DARI CONTOH KE CONTOH SOAL
// ========================================

function lanjutKeContohSoal() {

    const screenContoh =
        document.getElementById("screenContohPerkalian");

    const screenSoal =
        document.getElementById("screenContohSoal");


    // Screen contoh keluar
    screenContoh.classList.remove("screen-masuk");
    screenContoh.classList.add("screen-keluar");


    setTimeout(() => {

        screenContoh.style.display = "none";

        screenSoal.style.display = "block";

        screenSoal.classList.remove("screen-keluar");
        screenSoal.classList.add("screen-masuk");

    }, 800);

}


// ========================================
// KEMBALI KE CONTOH PERKALIAN
// ========================================

function kembaliKeContohPerkalian() {

    const screenContoh =
        document.getElementById("screenContohPerkalian");

    const screenSoal =
        document.getElementById("screenContohSoal");


    // Screen soal keluar
    screenSoal.classList.remove("screen-masuk");
    screenSoal.classList.add("screen-keluar");


    setTimeout(() => {

        screenSoal.style.display = "none";

        screenContoh.style.display = "block";

        screenContoh.classList.remove("screen-keluar");
        screenContoh.classList.add("screen-masuk");

    }, 800);

}// ========================================
// JAWAB CONTOH SOAL SCREEN 6
// ========================================

function jawabContohSoal(jawaban) {

    const hasil =
        document.getElementById("hasilContohSoal");

    const tombolLanjut =
        document.getElementById("btnLanjutCobaSendiri");

    const semuaTombol =
        document.querySelectorAll(
            "#screenContohSoal .pilihan-jawaban button"
        );


    // RESET HASIL

    hasil.classList.remove(
        "jawaban-benar",
        "jawaban-salah"
    );


    // JAWABAN BENAR

    if (jawaban === 12) {
        putarSound("correct");

        hasil.innerHTML =
            "🎉 Hebat! Jawaban kamu benar! " +
            "<strong>4 × 3 = 12</strong>";

        hasil.classList.add("jawaban-benar");


        // Tombol jawaban dinonaktifkan
        semuaTombol.forEach((tombol) => {
            tombol.disabled = true;
        });


        // Tampilkan tombol lanjut
        tombolLanjut.style.display = "inline-block";

        tombolLanjut.classList.add("animasi-muncul");


    } else {
        putarSound("wrong");

        hasil.innerHTML =
            "😊 Belum tepat. Yuk hitung lagi jumlah apelnya!";

        hasil.classList.add("jawaban-salah");

    }

}
// ======================================
// FITUR COBA SENDIRI PERKALIKU
// ======================================

const bankSoalLatihan = [
    { soal: "2 × 3", jawaban: 6, pilihan: [5, 6, 8, 9] },
    { soal: "4 × 3", jawaban: 12, pilihan: [10, 12, 14, 16] },
    { soal: "5 × 2", jawaban: 10, pilihan: [8, 10, 12, 15] },
    { soal: "3 × 4", jawaban: 12, pilihan: [9, 10, 12, 15] },
    { soal: "6 × 2", jawaban: 12, pilihan: [10, 11, 12, 14] },
    { soal: "5 × 5", jawaban: 25, pilihan: [20, 25, 30, 35] },
    { soal: "4 × 6", jawaban: 24, pilihan: [18, 20, 24, 28] },
    { soal: "7 × 3", jawaban: 21, pilihan: [18, 20, 21, 24] },
    { soal: "8 × 2", jawaban: 16, pilihan: [12, 14, 16, 18] },
    { soal: "9 × 3", jawaban: 27, pilihan: [21, 24, 27, 30] }
];

let daftarSoal = [];
let indeksSoal = 0;
let skorLatihan = 0;
let sudahMenjawab = false;
let asalLatihan = "contoh";

// Membuka halaman latihan

asalLatihan = "contoh";
function lanjutKeCobaSendiri() {

    const screenSoal =
        document.getElementById("screenContohSoal");

    const screenLatihan =
        document.getElementById("screenCobaSendiri");

    if (!screenSoal || !screenLatihan) {
        console.error("Screen tidak ditemukan!");
        return;
    }

    screenSoal.classList.remove("screen-masuk");
    screenSoal.classList.add("screen-keluar");

    setTimeout(() => {

        screenSoal.style.display = "none";

        screenLatihan.style.display = "block";

        screenLatihan.classList.remove("screen-keluar");
        screenLatihan.classList.add("screen-masuk");

        mulaiUlangLatihan();

    }, 800);
}


// ========================================
// KEMBALI DARI HALAMAN LATIHAN
// ========================================

function kembaliKeContohSoalDariLatihan() {

    const screenLatihan =
        document.getElementById("screenCobaSendiri");

    const tujuan =
        asalLatihan === "menu"
        ? document.getElementById("screenMateri")
        : document.getElementById("screenContohSoal");

    screenLatihan.classList.remove("screen-masuk");
    screenLatihan.classList.add("screen-keluar");

    setTimeout(() => {

        screenLatihan.style.display = "none";

        tujuan.style.display = "block";

        tujuan.classList.remove("screen-keluar");
        tujuan.classList.add("screen-masuk");

    }, 800);

}

// Memulai atau mengulang latihan
function mulaiUlangLatihan() {
    daftarSoal = [...bankSoalLatihan]
        .sort(() => Math.random() - 0.5);

    indeksSoal = 0;
    skorLatihan = 0;
    sudahMenjawab = false;

    document.getElementById("hasil-latihan").style.display = "none";
    document.querySelector(".kartu-soal").style.display = "block";
    document.getElementById("tombol-selanjutnya").style.display = "none";

    tampilkanSoal();
}

// Menampilkan soal
function tampilkanSoal() {
    const soal = daftarSoal[indeksSoal];

    sudahMenjawab = false;

    document.getElementById("nomor-soal").textContent =
        `Soal ${indeksSoal + 1} dari ${daftarSoal.length}`;

    document.getElementById("skor-sementara").textContent =
        `Skor: ${skorLatihan}`;

    document.getElementById("pertanyaan-latihan").textContent =
        soal.soal + " = ...";

    document.getElementById("feedback-jawaban").textContent = "";

    document.getElementById("tombol-selanjutnya").style.display = "none";

    const progress = ((indeksSoal) / daftarSoal.length) * 100;

    document.getElementById("progress-latihan-bar").style.width =
        progress + "%";

    const wadahPilihan = document.getElementById("pilihan-jawaban");
    wadahPilihan.innerHTML = "";

    soal.pilihan.forEach(pilihan => {
        const tombol = document.createElement("button");

        tombol.textContent = pilihan;
        tombol.className = "pilihan-btn";

        tombol.onclick = () => periksaJawaban(pilihan, tombol);

        wadahPilihan.appendChild(tombol);
    });
}

// Memeriksa jawaban
function periksaJawaban(jawaban, tombolDipilih) {
    if (sudahMenjawab) return;

    sudahMenjawab = true;

    const soal = daftarSoal[indeksSoal];
    const semuaTombol = document.querySelectorAll(".pilihan-btn");
    const feedback = document.getElementById("feedback-jawaban");

    semuaTombol.forEach(tombol => {
        tombol.disabled = true;

        if (Number(tombol.textContent) === soal.jawaban) {
            tombol.classList.add("jawaban-benar");
        }
    });

    if (jawaban === soal.jawaban) {
        putarSound("correct");
        skorLatihan += 10;
        feedback.textContent = "Hebat! Jawaban kamu benar! 🎉";
        feedback.style.color = "green";
    } else {
        putarSound("wrong");
        tombolDipilih.classList.add("jawaban-salah");
        feedback.textContent =
            `Belum tepat. Jawaban yang benar adalah ${soal.jawaban}. Tetap semangat!`;
        feedback.style.color = "red";
    }

    document.getElementById("skor-sementara").textContent =
        `Skor: ${skorLatihan}`;

    document.getElementById("tombol-selanjutnya").style.display = "inline-block";

    if (indeksSoal === daftarSoal.length - 1) {
        document.getElementById("tombol-selanjutnya").textContent =
            "Lihat Hasil 🏆";
    }
}

// Menuju soal berikutnya
function soalSelanjutnya() {
    if (!sudahMenjawab) return;

    indeksSoal++;

    if (indeksSoal < daftarSoal.length) {
        tampilkanSoal();
    } else {
        tampilkanHasilLatihan();
    }
}

// Menampilkan hasil akhir
function tampilkanHasilLatihan() {

    // Suara latihan selesai
    putarSound("complete");

    document.querySelector(".kartu-soal").style.display = "none";
    document.getElementById("tombol-selanjutnya").style.display = "none";

    document.getElementById("progress-latihan-bar").style.width = "100%";

    document.getElementById("hasil-latihan").style.display = "block";

    document.getElementById("nilai-akhir").textContent =
        `Nilai kamu: ${skorLatihan} dari 100`;

    let pesan = "";

    if (skorLatihan === 100) {

        pesan = "Luar biasa! Semua jawaban benar! 🌟";

        // Suara penghargaan
        setTimeout(() => {
            putarSound("hooray");
        }, 900);

    } else if (skorLatihan >= 70) {

        pesan = "Bagus! Kamu sudah memahami perkalian! 👏";

    } else if (skorLatihan >= 50) {

        pesan = "Terus berlatih, kamu pasti bisa! 💪";

    } else {

        pesan = "Jangan menyerah! Yuk, pelajari materi lagi! 😊";

    }

    document.getElementById("pesan-akhir").textContent = pesan;
}

 // ========================================
 // FITUR PERKALIAN DASAR
 // ========================================

function pilihPerkalian(angka) {

    const judul =
        document.getElementById("judulTabelPerkalian");

    const isi =
        document.getElementById("isiTabelPerkalian");

    judul.textContent =
        "📖 Tabel Perkalian " + angka;

    let tabel = "";

    for (let i = 1; i <= 10; i++) {

        tabel += `
            <p>
                ${angka} × ${i} = 
                <strong>${angka * i}</strong>
            </p>
        `;

    }

    isi.innerHTML = tabel;

}


// ========================================
// KEMBALI KE MENU MATERI DARI PERKALIAN DASAR
// ========================================

function kembaliKeMenuDariDasar() {

    const screenDasar =
        document.getElementById("screenPerkalianDasar");

    const screenMateri =
        document.getElementById("screenMateri");

    screenDasar.classList.remove("screen-masuk");
    screenDasar.classList.add("screen-keluar");

    setTimeout(() => {

        screenDasar.style.display = "none";

        screenMateri.style.display = "block";

        screenMateri.classList.remove("screen-keluar");
        screenMateri.classList.add("screen-masuk");

    }, 800);

}

// ========================================
// KEMBALI DARI CARA MUDAH MENGHITUNG
// ========================================

function kembaliKeMenuDariCara() {

    const screenCara =
        document.getElementById("screenCaraMenghitung");

    const screenMateri =
        document.getElementById("screenMateri");

    screenCara.classList.remove("screen-masuk");
    screenCara.classList.add("screen-keluar");

    setTimeout(() => {

        screenCara.style.display = "none";

        screenMateri.style.display = "block";

        screenMateri.classList.remove("screen-keluar");
        screenMateri.classList.add("screen-masuk");

    }, 800);

}

 // ========================================
 // FITUR TRIK PERKALIAN
 // ========================================

function tampilkanTrik(angka) {

    const judul =
        document.getElementById("judulTrik");

    const penjelasan =
        document.getElementById("penjelasanTrik");

    const contoh =
        document.getElementById("contohTrik");

    if (angka === 2) {

        judul.textContent = "✌️ Trik Perkalian 2";

        penjelasan.textContent =
            "Perkalian 2 berarti menjumlahkan angka yang sama sebanyak dua kali. Hasilnya selalu bilangan genap.";

        contoh.innerHTML =
            "2 × 3 = 3 + 3 = 6<br><br>" +
            "2 × 4 = 4 + 4 = 8<br><br>" +
            "2 × 5 = 5 + 5 = 10";

    } else if (angka === 5) {

        judul.textContent = "🖐️ Trik Perkalian 5";

        penjelasan.textContent =
            "Hasil perkalian 5 selalu berakhiran angka 0 atau 5.";

        contoh.innerHTML =
            "5 × 2 = 10<br><br>" +
            "5 × 3 = 15<br><br>" +
            "5 × 4 = 20<br><br>" +
            "5 × 5 = 25";

    } else if (angka === 9) {

        judul.textContent = "🌟 Trik Perkalian 9";

        penjelasan.textContent =
            "Pada tabel perkalian 9, jumlah kedua angka hasilnya selalu 9 untuk hasil dari 9 × 1 sampai 9 × 10.";

        contoh.innerHTML =
            "9 × 2 = 18 → 1 + 8 = 9<br><br>" +
            "9 × 3 = 27 → 2 + 7 = 9<br><br>" +
            "9 × 4 = 36 → 3 + 6 = 9<br><br>" +
            "9 × 5 = 45 → 4 + 5 = 9";

    } else if (angka === 10) {

        judul.textContent = "🔟 Trik Perkalian 10";

        penjelasan.textContent =
            "Jika suatu bilangan dikalikan 10, tambahkan angka 0 di belakang bilangan tersebut.";

        contoh.innerHTML =
            "10 × 2 = 20<br><br>" +
            "10 × 3 = 30<br><br>" +
            "10 × 4 = 40<br><br>" +
            "10 × 5 = 50";

    }

}


// ========================================
// KEMBALI DARI TRIK PERKALIAN
// ========================================

function kembaliKeMenuDariTrik() {

    const screenTrik =
        document.getElementById("screenTrikPerkalian");

    const screenMateri =
        document.getElementById("screenMateri");

    screenTrik.classList.remove("screen-masuk");
    screenTrik.classList.add("screen-keluar");

    setTimeout(() => {

        screenTrik.style.display = "none";

        screenMateri.style.display = "block";

        screenMateri.classList.remove("screen-keluar");
        screenMateri.classList.add("screen-masuk");

    }, 800);

}

// ========================================
// FITUR PEMBAHASAN CONTOH SOAL
// ========================================

function tampilkanPembahasanContoh(nomor) {

    const pembahasan =
        document.getElementById("pembahasanContoh" + nomor);

    if (pembahasan.style.display === "none") {

        pembahasan.style.display = "block";

    } else {

        pembahasan.style.display = "none";

    }

}


// ========================================
// KEMBALI DARI CONTOH SOAL
// ========================================

function kembaliKeMenuDariContoh() {

    const screenContohMateri =
        document.getElementById("screenContohSoalMateri");

    const screenMateri =
        document.getElementById("screenMateri");

    screenContohMateri.classList.remove("screen-masuk");
    screenContohMateri.classList.add("screen-keluar");

    setTimeout(() => {

        screenContohMateri.style.display = "none";

        screenMateri.style.display = "block";

        screenMateri.classList.remove("screen-keluar");
        screenMateri.classList.add("screen-masuk");

    }, 800);

}
// ========================================
// BANK SOAL LATIHAN CEPAT PERKALIKU
// ========================================

const bankSoalLatihanCepat = [

    // 5 SOAL PILIHAN GANDA

    {
        tipe: "pilihan",
        soal: "3 × 4 = ...",
        jawaban: 12,
        pilihan: [10, 12, 14, 16]
    },

    {
        tipe: "pilihan",
        soal: "4 × 5 = ...",
        jawaban: 20,
        pilihan: [15, 18, 20, 25]
    },

    {
        tipe: "pilihan",
        soal: "6 × 3 = ...",
        jawaban: 18,
        pilihan: [15, 16, 18, 21]
    },

    {
        tipe: "pilihan",
        soal: "7 × 2 = ...",
        jawaban: 14,
        pilihan: [12, 14, 16, 18]
    },

    {
        tipe: "pilihan",
        soal: "8 × 3 = ...",
        jawaban: 24,
        pilihan: [21, 22, 24, 27]
    },


    // 3 SOAL CERITA

    {
        tipe: "cerita",
        soal: "Ada 4 keranjang. Setiap keranjang berisi 3 apel. Berapa jumlah semua apel?",
        jawaban: 12,
        pilihan: [9, 10, 12, 15],
        ilustrasi: "🍎",
        kelompok: 4,
        jumlah: 3,
        penjumlahan: "3 + 3 + 3 + 3",
        kesimpulan: "4 × 3 = 12 apel"
    },

    {
        tipe: "cerita",
        soal: "Ada 5 kotak. Setiap kotak berisi 4 pensil. Berapa jumlah semua pensil?",
        jawaban: 20,
        pilihan: [15, 16, 20, 25],
        ilustrasi: "✏️",
        kelompok: 5,
        jumlah: 4,
        penjumlahan: "4 + 4 + 4 + 4 + 4",
        kesimpulan: "5 × 4 = 20 pensil"
    },

    {
        tipe: "cerita",
        soal: "Ada 4 kandang. Setiap kandang berisi 5 anak ayam. Berapa jumlah semuanya?",
        jawaban: 20,
        pilihan: [15, 18, 20, 25],
        ilustrasi: "🐥",
        kelompok: 4,
        jumlah: 5,
        penjumlahan: "5 + 5 + 5 + 5",
        kesimpulan: "4 × 5 = 20 anak ayam"
    },


    // 2 SOAL ISIAN DENGAN KEYBOARD ANGKA

    {
        tipe: "isian",
        soal: "6 × 4 = ...",
        jawaban: 24
    },

    {
        tipe: "isian",
        soal: "9 × 2 = ...",
        jawaban: 18
    }

];


// ========================================
// VARIABEL KHUSUS LATIHAN CEPAT
// ========================================

let daftarSoalCepat = [];
let indeksSoalCepat = 0;
let skorLatihanCepat = 0;
let jawabanIsianCepat = "";
let sudahMenjawabCepat = false;

// ========================================
// MEMULAI LATIHAN CEPAT
// ========================================

function mulaiLatihanCepat() {

    daftarSoalCepat = [...bankSoalLatihanCepat];

    indeksSoalCepat = 0;
    skorLatihanCepat = 0;
    jawabanIsianCepat = "";
    sudahMenjawabCepat = false;

    document.getElementById("hasil-latihan-cepat").style.display = "none";
    document.getElementById("kartu-soal-cepat").style.display = "block";
    document.getElementById("lanjut-cepat").style.display = "none";

    tampilkanSoalCepat();
}


// ========================================
// MENAMPILKAN SOAL LATIHAN CEPAT
// ========================================

function tampilkanSoalCepat() {

    const soal = daftarSoalCepat[indeksSoalCepat];

    sudahMenjawabCepat = false;
    jawabanIsianCepat = "";

    document.getElementById("nomor-soal-cepat").textContent =
        `Soal ${indeksSoalCepat + 1} dari 10`;

    document.getElementById("skor-cepat").textContent =
        `Skor: ${skorLatihanCepat}`;

    document.getElementById("pertanyaan-cepat").textContent =
        soal.soal;

    document.getElementById("feedback-cepat").textContent = "";

    document.getElementById("lanjut-cepat").style.display = "none";

    document.getElementById("progress-cepat").style.width =
        (indeksSoalCepat / 10 * 100) + "%";

    const ilustrasi =
        document.getElementById("ilustrasi-cerita-cepat");

    const pilihan =
        document.getElementById("pilihan-cepat");

    const keyboard =
        document.getElementById("keyboard-cepat");

    pilihan.innerHTML = "";
    ilustrasi.innerHTML = "";

    keyboard.style.display = "none";
    pilihan.style.display = "grid";

    // SOAL PILIHAN GANDA DAN CERITA

    if (soal.tipe === "pilihan" || soal.tipe === "cerita") {

        // Jika soal cerita, tampilkan ilustrasi
        if (soal.tipe === "cerita") {

            let gambar = "";

            for (let i = 0; i < soal.kelompok; i++) {

                let benda = "";

                for (let j = 0; j < soal.jumlah; j++) {
                    benda += `<span>${soal.ilustrasi}</span>`;
                }

                gambar += `
                    <div class="kelompok-cerita-cepat">
                        ${benda}
                    </div>
                `;
            }

            ilustrasi.innerHTML = `
                <div class="ilustrasi-cerita-cepat">
                    ${gambar}
                </div>
            `;
        }

        soal.pilihan.forEach(jawaban => {

            const tombol = document.createElement("button");
            
            tombol.type = "button";
            tombol.textContent = jawaban;

            tombol.onclick = () => {
                jawabPilihanCepat(jawaban, tombol);
            };

            pilihan.appendChild(tombol);

        });

    }

    // SOAL ISIAN DENGAN KEYBOARD ANGKA

    if (soal.tipe === "isian") {

    pilihan.style.display = "none";
    keyboard.style.display = "block";

    document.getElementById("jawaban-isian-cepat").textContent = "_";

    // Aktifkan kembali seluruh tombol keyboard
    keyboard.querySelectorAll("button").forEach(tombol => {
        tombol.disabled = false;
        tombol.type = "button";
    });

}

}
// ========================================
// MEMERIKSA JAWABAN LATIHAN CEPAT
// ========================================

function jawabPilihanCepat(jawaban, tombolDipilih) {

    if (sudahMenjawabCepat) return;

    prosesJawabanCepat(jawaban, tombolDipilih);
}


// ========================================
// PROSES PENILAIAN JAWABAN
// ========================================

function prosesJawabanCepat(jawaban) {

    if (sudahMenjawabCepat) return;

    sudahMenjawabCepat = true;
    
    // UPDATE PROGRES SETELAH MENJAWAB
document.getElementById("progress-cepat").style.width =
    ((indeksSoalCepat + 1) / daftarSoalCepat.length * 100) + "%";

    const soal = daftarSoalCepat[indeksSoalCepat];

    const feedback =
        document.getElementById("feedback-cepat");

    if (Number(jawaban) === soal.jawaban) {
        putarSound("correct");

        skorLatihanCepat += 10;

        feedback.textContent =
            "🎉 Hebat! Jawaban kamu benar!";

        feedback.style.color = "green";

    } else {
        putarSound("wrong");

        feedback.textContent =
            `😊 Belum tepat. Jawaban yang benar adalah ${soal.jawaban}.`;

        feedback.style.color = "red";
    }

    document.getElementById("skor-cepat").textContent =
        `Skor: ${skorLatihanCepat}`;

    // Tampilkan penjelasan untuk soal cerita

    if (soal.tipe === "cerita") {

        const ilustrasi =
            document.getElementById("ilustrasi-cerita-cepat");

        ilustrasi.innerHTML += `
            <div class="penjelasan-cerita-cepat">
                <p>Yuk, kita hitung bersama!</p>
                <h3>${soal.penjumlahan}</h3>
                <p class="hasil-cerita-cepat">
                    ${soal.kesimpulan}
                </p>
            </div>
        `;
    }

    // Nonaktifkan pilihan jawaban

    document.querySelectorAll(
        "#pilihan-cepat button"
    ).forEach(tombol => {

        tombol.disabled = true;

        if (Number(tombol.textContent) === soal.jawaban) {
            tombol.classList.add("jawaban-benar");
        }

    });

    // Nonaktifkan keyboard angka

    document.querySelectorAll(
        "#keyboard-cepat button"
    ).forEach(tombol => {
        tombol.disabled = true;
    });

    document.getElementById("lanjut-cepat").style.display =
        "block";

    document.getElementById("lanjut-cepat").textContent =
        indeksSoalCepat === 9
            ? "Lihat Hasil 🏆"
            : "Soal Selanjutnya →";
}


// ========================================
// KEYBOARD ANGKA KHUSUS
// ========================================

function inputAngkaCepat(angka) {

    if (sudahMenjawabCepat) return;

    if (jawabanIsianCepat.length >= 2) return;

    jawabanIsianCepat += angka;

    document.getElementById("jawaban-isian-cepat").textContent =
        jawabanIsianCepat || "_";
}


function hapusAngkaCepat() {

    if (sudahMenjawabCepat) return;

    jawabanIsianCepat =
        jawabanIsianCepat.slice(0, -1);

    document.getElementById("jawaban-isian-cepat").textContent =
        jawabanIsianCepat || "_";
}


// ========================================
// MEMERIKSA JAWABAN ISIAN
// ========================================

function periksaIsianCepat() {

    if (sudahMenjawabCepat) return;

    if (jawabanIsianCepat === "") {

        document.getElementById("feedback-cepat").textContent =
            "Masukkan jawaban terlebih dahulu ya!";

        return;
    }

    prosesJawabanCepat(Number(jawabanIsianCepat));
}


// ========================================
// MENUJU SOAL BERIKUTNYA
// ========================================

function soalSelanjutnyaCepat() {

    if (!sudahMenjawabCepat) return;

    indeksSoalCepat++;

    if (indeksSoalCepat < daftarSoalCepat.length) {

        tampilkanSoalCepat();

    } else {

        tampilkanHasilLatihanCepat();

    }
}


// ========================================
// MENAMPILKAN HASIL AKHIR
// ========================================

function tampilkanHasilLatihanCepat() {

    // Suara latihan selesai
    putarSound("complete");

    document.getElementById("kartu-soal-cepat").style.display =
        "none";

    document.getElementById("lanjut-cepat").style.display =
        "none";

    document.getElementById("progress-cepat").style.width =
        "100%";

    document.getElementById("hasil-latihan-cepat").style.display =
        "block";

    document.getElementById("nilai-akhir-cepat").textContent =
        `Nilai kamu: ${skorLatihanCepat} dari 100`;

    let pesan = "";

    if (skorLatihanCepat === 100) {

        pesan = "Luar biasa! Semua jawaban benar! 🌟";

        // Suara penghargaan
        setTimeout(() => {
            putarSound("hooray");
        }, 900);

    } else if (skorLatihanCepat >= 70) {

        pesan = "Hebat! Kamu semakin pintar berhitung! 👏";

    } else if (skorLatihanCepat >= 50) {

        pesan = "Bagus! Terus berlatih agar semakin mahir! 💪";

    } else {

        pesan = "Jangan menyerah! Belajar lagi, kamu pasti bisa! 😊";

    }

    document.getElementById("pesan-akhir-cepat").textContent =
        pesan;

}

// ========================================
// KEMBALI DARI LATIHAN CEPAT
// ========================================

function kembaliDariLatihanCepat() {

    const screenLatihan =
        document.getElementById("screenLatihanCepat");

    const screenMateri =
        document.getElementById("screenMateri");

    screenLatihan.classList.remove("screen-masuk");
    screenLatihan.classList.add("screen-keluar");

    setTimeout(() => {

        screenLatihan.style.display = "none";

        screenMateri.style.display = "block";

        screenMateri.classList.remove("screen-keluar");
        screenMateri.classList.add("screen-masuk");

    }, 800);

}
// =================================
// SISTEM AUDIO PERKALIKU
// =================================

const audioPerkaliku = {
    background: document.getElementById("backgroundMusic"),
    click: document.getElementById("soundClick"),
    correct: document.getElementById("soundCorrect"),
    wrong: document.getElementById("soundWrong"),
    complete: document.getElementById("soundComplete"),
    reward: document.getElementById("soundReward"),
    hooray: document.getElementById("soundHooray"),
    transition: document.getElementById("soundTransition"),
    notification: document.getElementById("soundNotification")
};

// Volume musik latar
audioPerkaliku.background.volume = 0.25;

// Fungsi memainkan efek suara
function putarSound(nama) {
    const suara = audioPerkaliku[nama];

    if (!suara || nama === "background") return;

    suara.pause();
    suara.currentTime = 0;
    suara.play().catch(error => {
        console.log("Suara belum dapat diputar:", error);
    });
}
// SOUND SAAT TOMBOL DIKLIK
function suaraKlik() {
    putarSound("click");
}


// Kontrol musik latar

function toggleMusic() {
    const musik = document.getElementById("backgroundMusic");
    const tombol = document.getElementById("btnMusic");

    if (musik.paused) {
        musik.play()
            .then(() => {
                tombol.textContent = "🔊 Musik ON";
            })
            .catch(error => {
                console.log("Musik gagal diputar:", error);
                tombol.textContent = "🔇 Musik OFF";
            });
    } else {
        musik.pause();
        tombol.textContent = "🔇 Musik OFF";
    }
}

// ========================================
// EFEK SUARA KLIK TOMBOL PERKALIKU
// ========================================

document.addEventListener("click", function(event) {

    const tombol = event.target.closest("button");

    if (!tombol) return;

    if (tombol.disabled) return;

    putarSound("click");

});
