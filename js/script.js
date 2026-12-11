const form = document.getElementById("formRekomendasi");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Terima kasih! Rekomendasi kamu berhasil dikirim.");

        form.reset();
    });
}
