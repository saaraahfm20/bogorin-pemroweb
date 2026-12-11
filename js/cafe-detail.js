const parameter = new URLSearchParams(window.location.search);
const kategori = parameter.get("kategori");

const judulCafe = document.getElementById("judulCafe");
const daftarCafe = document.getElementById("daftarCafe");

judulCafe.textContent = kategori || "Cafe Instagramable";

const hasil = dataCafe.filter(function(tempat) {
    return tempat.kategori.trim() === kategori;
});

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
    daftarCafe.innerHTML = hasil.map(buatKartu).join("");
} else {
    daftarCafe.innerHTML = "<p>Belum ada rekomendasi cafe untuk kategori ini.</p>";
}