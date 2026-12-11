const parameter = new URLSearchParams(window.location.search);
const kategori = parameter.get("kategori");
const headerDetail = document.querySelector(".header-detail");
if (kategori === "Wisata Keluarga"){
    headerDetail.classList.add("header-keluarga");
}
if (kategori === "Wisata Tengah Kota"){
    headerDetail.classList.add("header-tengahkota");
}
if (kategori === "Taman Bermain dan Wahana"){
    headerDetail.classList.add("header-taman");
}
if (kategori === "Sejarah dan Budaya"){
    headerDetail.classList.add("header-sejarah");
}
const judulWisata = document.getElementById("judulWisata");
const daftarWisata = document.getElementById("daftarWisata");
if (kategori === "Wisata Keluarga") {
    daftarWisata.classList.add("grid-keluarga");
}
if (kategori === "Wisata Edukasi") {
    daftarWisata.classList.add("grid-edukasi");
    headerDetail.classList.add("header-edukasi");
}

judulWisata.textContent = kategori || "Rekomendasi Wisata Bogor";

const hasil = dataWisata.filter(function(tempat) {
    return tempat.kategori === kategori;
});


function buatKartu(tempat) {
    return `
        <section class="kartu-tempat">
            <img src="${tempat.gambar}" alt="${tempat.nama}"
                onerror="this.style.display='none'">

            <div class="isi-tempat">
                <h2>${tempat.nama}</h2>
                <p>${tempat.deskripsi || "-"}</p>
                <p><strong>Lokasi:</strong> ${tempat.alamat || tempat.lokasi || "-"}</p>

                ${tempat.maps ? `
                    <a href="${tempat.maps}" target="_blank"
                        rel="noopener noreferrer" class="tombol-kembali">
                        Lihat Lokasi di Google Maps
                    </a>
                ` : ""}
            </div>
        </section>
    `;
}

function tampilkanWisata() {
    if (hasil.length === 0) {
        daftarWisata.innerHTML = `
            <p>Rekomendasi untuk kategori ini belum tersedia.</p>
        `;
        return;
    }

    daftarWisata.innerHTML = hasil.map(function(tempat) {
        return buatKartu(tempat);
    }).join("");
}

tampilkanWisata();
