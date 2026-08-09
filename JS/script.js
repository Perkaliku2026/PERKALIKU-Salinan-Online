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

}