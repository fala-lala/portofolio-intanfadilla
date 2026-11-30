console.log("file.js (JavaScript eksternal) berhasil dijalankan");

let namaLengkap = "Intan Fadilla";
let tagline = "Student & Network Engineer";
let jurusan = "Computer Science Education";
let tahunMasuk = 2025;
let cariMagang = true;

console.log("namaLengkap bertipe:", typeof namaLengkap);
console.log("tahunMasuk bertipe:", typeof tahunMasuk);
console.log("cariMagang bertipe:", typeof cariMagang);

function hitungLamaKuliah(tahunMulai, tahunSekarang){
    return tahunSekarang-tahunMulai;
}

function hitungTotal(daftar){
    return daftar.length;
}

let jamSekarang =new Date().getHours();
let sapaan;
if (jamSekarang < 12){
    sapaan = "Good morning";
} else if (jamSekarang < 18){
    sapaan = "Good afternoon";
} else{
    sapaan = "Good evening";
}
console.log("Jam " +jamSekarang + " -> " +sapaan);

document.getElementById("namaHero").textContent = namaLengkap;
document.getElementById("taglineHero").textContent = tagline;
document.getElementById("teksSapaan").textContent = sapaan + "! Welcome to my portfolio.";

let statusMagang;
if (cariMagang === true){
    statusMagang ="Open to internship opportunities";
} else {
    statusMagang = "Not currently seeking an internship";
}
document.getElementById("infoMagang").textContent = statusMagang;

document.getElementById("fotoProfil").ondblclick= function (){
    alert("That's me, " + namaLengkap + "!");
};

let tahunSekarang = new Date().getFullYear();
let lamaKuliah = hitungLamaKuliah(tahunMasuk, tahunSekarang);
let satuanWaktu;
if (lamaKuliah === 1){
    satuanWaktu = "year";
} else {
    satuanWaktu = "years";
}
let mahasiswaBaru = lamaKuliah <= 1 && jurusan === "Computer Science Education";
console.log("Sudah kuliah " + lamaKuliah + " tahun. Mahasiswa baru? " + mahasiswaBaru);
document.getElementById("infoKuliah").textContent =
    "Studying " + jurusan + " since " + tahunMasuk + " (" + lamaKuliah + " " + satuanWaktu + " so far).";
let daftarSoftSkill =[
    "Leadership and task management",
    "Attention to detail and organization",
    "Communication and customer service",
    "Teamwork",
    "Problem solving (troubleshooting)",
    "Teaching and presentation",
    "Networking and continuous learning"
];
let isiDaftar = "";
for (let nomor = 0; nomor < daftarSoftSkill.length; nomor++){
    isiDaftar = isiDaftar + "<li>" + daftarSoftSkill[nomor] + "</li>";
}
document.getElementById("daftarSoftSkill").innerHTML = isiDaftar;

let kartuProyek = document.querySelectorAll(".project-card");
for (let nomor = 0; nomor < kartuProyek.length; nomor++){
    console.log("Proyek: " + kartuProyek[nomor].querySelector("h3").textContent);
}
document.getElementById("infoProyek").textContent =
    "Showing " + hitungTotal(kartuProyek) + " selected projects and experiences.";
let kotakPesan = document.getElementById("pesan");
kotakPesan.oninput = function (){
    document.getElementById("jumlahKarakter").textContent = kotakPesan.value.length + " characters";
};
document.getElementById("formKontak").onsubmit=function(event){
    event.preventDefault();
    let nama = document.getElementById("nama").value.trim();
    let email = document.getElementById("email").value.trim();
    let pesan = document.getElementById("pesan").value.trim();
    let hasil = document.getElementById("pesanForm");

    if (nama === "" || email === "" || pesan === "") {
        hasil.textContent = "Please fill in all fields.";
        hasil.style.color = "#DC2626";
    } else {
        hasil.textContent = "Thank you, " +nama + "! Your message has been received.";
        hasil.style.color = "#15803D";
    }
};
document.getElementById("hakCipta").textContent =
    "\u00A9 " + tahunSekarang + " " + namaLengkap + ". All rights reserved.";
let tombolAtas = document.getElementById("tombolKembaliKeAtas");
window.onscroll = function (){
    if (window.scrollY > 300){
        tombolAtas.style.display ="block";
    } else {
        tombolAtas.style.display = "none";
    }
};
tombolAtas.onclick = function (){
    window.scrollTo({ top: 0, behavior: "smooth" });
};
window.onload = function (){
    console.log("Halaman selesai dimuat");
};