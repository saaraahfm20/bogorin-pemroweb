const parameter = new URLSearchParams(window.location.search);
const kategori = parameter.get("kategori");

const judulKuliner = document.getElementById("judulKuliner");
const daftarKuliner = document.getElementById("daftarKuliner");

judulKuliner.textContent = kategori || "Rekomendasi Kuliner Bogor";

const hasil = dataKuliner.filter(function(tempat) {
    return tempat.kategori.trim() === kategori;
});
if (hasil.length === 5) {
    daftarKuliner.classList.add("grid-lima");
}

function buatKartu(tempat) {
    return `
        <div class="kartu-tempat">
            <img src="${tempat.gambar}" alt="${tempat.nama}">

            <div class="isi-kartu">
                <h2>${tempat.nama}</h2>
                <p>${tempat.deskripsi}</p>
                <p><strong>Lokasi:</strong> ${tempat.alamat}</p>

                <a href="${tempat.maps}" target="_blank" class="tombol-maps">
                    Lihat Lokasi di Google Maps
                </a>
            </div>
        </div>
    `;
}

if (hasil.length > 0) {
    daftarKuliner.innerHTML = hasil.map(buatKartu).join("");
} else {
    daftarKuliner.innerHTML = "<p>Belum ada rekomendasi kuliner untuk kategori ini.</p>";
}