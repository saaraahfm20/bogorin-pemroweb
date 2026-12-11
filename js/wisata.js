const daftarWisata = document.getElementById("daftarWisata");

function tampilkanWisata(kategori) {
    const hasil = dataWisata.filter(function(tempat) {
        return tempat.kategori === kategori;
    });

    daftarWisata.innerHTML = "";

    hasil.forEach(function(tempat) {
        daftarWisata.innerHTML += `
            <section class="kartu-tempat">
                <h2>${tempat.nama}</h2>
                <p>${tempat.deskripsi}</p>
            </section>
        `;
    });

    daftarWisata.scrollIntoView({
        behavior: "smooth"
    });
}