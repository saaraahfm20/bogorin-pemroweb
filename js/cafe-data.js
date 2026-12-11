const dataCafe = [
    //CAFE INSTAGRAMABLE
    {
        nama: "Rainder Coffe House",
        kategori: "Cafe Instagramable",
        deskripsi: "Raindear Coffee House memiliki desain bangunan modern dengan area indoor dan outdoor. Suasananya nyaman dan cocok untuk menikmati kopi sambil berfoto.",
        alamat: "Jl. Kantor. Pos No.6, RT.04/RW.11, Baranangsiang, Kec. Bogor Tim., Kota Bogor, Jawa Barat 16143",
        gambar: "images/raindear.jpg",
        maps: "https://maps.app.goo.gl/d6JkMrTz47V3k8TU7"
    },
    {
        nama: "Bumi Semboja Resto",
        kategori: "Cafe Instagramable",
        deskripsi: "Restoran rumahan berkonsep perpaduan tradisional dan semi-modern di kawasan Bogor Tengah yang menempati bangunan rumah bergaya Belanda peninggalan tahun 1918",
        alamat: "Jl. Semboja No.10, RT.02/RW.08, Kb. Klp., Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16125",
        gambar: "images/bumi-semboja.jpg",
        maps: "https://maps.app.goo.gl/jT9GM2v8nU6MqqUi7"
    },
    {
        nama: "Kuku Riku House",
        kategori: "Cafe Instagramable",
        deskripsi: "Kafe dan tempat makan bertema Studio Ghibli yang tersembunyi di kawasan perumahan Ciomas, Bogor, terkenal dengan suasana asri penuh tanaman serta hidangan andalan Nasi Ayam Kailan.",
        alamat: "Jl. Ciomas Permai No.10-11, Ciapus, Kec. Ciomas, Kabupaten Bogor, Jawa Barat 16610",
        gambar: "images/kuku-riku.jpg",
        maps: "https://maps.app.goo.gl/AKS3QJj3AFk1rFV48"
    },
    {
        nama: "Sequoia Coffee And Space",
        kategori: "Cafe Instagramable",
        deskripsi: "Kafe bernuansa taman semi-outdoor yang asri dan estetik di kawasan Jalan Raya Pajajaran, Bogor Tengah, yang populer untuk bersantai, bekerja dengan laptop, maupun nongkrong hingga larut malam.",
        alamat: "Jl. Raya Pajajaran No.49, RT.04/RW.111, Babakan, Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16128",
        gambar: "images/sequoia.jpg",
        maps: "https://maps.app.goo.gl/njzP7JQsxCS4WoRq8"
    },
    {
        nama: "Grove",
        kategori: "Cafe Instagramable",
        deskripsi: "Destinasi kafe, restoran, dan social garden baru di kawasan Tanah Sareal, Kota Bogor yang memadukan konsep ruang bersantap bernuansa taman dengan pasar harian (daily market).",
        alamat: "Jl. A. Yani No.35, RT.01/RW.02, Tanah Sareal, Kota Bogor, Jawa Barat 16161",
        gambar: "images/grove.jpg",
        maps: "https://maps.app.goo.gl/s8yWLsTzsqpJsXtu5"
    },
    {
        nama: "TWNTY FOUR BACKYARD",
        kategori: "Cafe Instagramable",
        deskripsi: "Kedai kopi dan casual dining berkonsep halaman belakang rumah (homey) yang berlokasi di kawasan Taman Heulang, Tanah Sareal, Kota Bogor.",
        alamat: "Jl. Bincarung No.12, RT.05/RW.06, Tanah Sareal, Kota Bogor, Jawa Barat 16161",
        gambar: "images/twnty.jpg",
        maps: "https://maps.app.goo.gl/zQMd4WaufhoT6wuJ6"
    },
    //CAFE OUTDOOR
    {
        nama: "Sevenpine Kitchen",
        kategori: "Cafe Outdoor",
        deskripsi: "tempat makan bernuansa alam yang dikelilingi pepohonan pinus di kawasan Tamansari, Kabupaten Bogor, menawarkan suasana sejuk, tenang, dan hidangan rumahan hingga Nusantara dengan harga terjangkau.",
        alamat: "Jl. Jagakarsa No.41, Tamansari, Kec. Tamansari, Kabupaten Bogor, Jawa Barat 16610",
        gambar: "images/sevenpine.jpg",
        maps: "https://maps.app.goo.gl/inCZXTvaYAhjHav59"
    },
    {
        nama: "KupiKudai",
        kategori: "Cafe Outdoor",
        deskripsi: "Kedai kopi hidden gem berkonsep rumahan (homey) dengan area pekarangan hijau yang sejuk di kawasan Menteng, Bogor Barat.",
        alamat: "Gg. Kayu Manis No.15-18, RT.04/RW.01, Menteng, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16111",
        gambar: "images/kupikudai.jpg",
        maps: "https://maps.app.goo.gl/AQZzGUYCsogDVpp46"
    },
    {
        nama: "Arkive Cafe",
        kategori: "Cafe Outdoor",
        deskripsi: "Kafe berkonsep asri dan estetik di kawasan Menteng, Bogor Barat, yang populer untuk bersantai sore hari atau bekerja dengan laptop sambil menikmati pemandangan gunung.",
        alamat: "Gg. Kelor 1 No.18, RT.01/RW.10, Menteng, Kec. Bogor Bar., Bogor Barat, Jawa Barat 16111",
        gambar: "images/arkive.jpg",
        maps: "https://maps.app.goo.gl/avURk9VzGxD8vzG96"
    },
    {
        nama: "Kawan Baru",
        kategori: "Cafe Outdoor",
        deskripsi: "Kafe populer berkonsep outdoor dan indoor yang sejuk di kawasan Baranangsiang, Kota Bogor, menawarkan suasana santai yang cocok untuk berkumpul maupun bekerja (work from cafe).",
        alamat: "RT.01/RW.11, Baranangsiang, Kec. Bogor Tim., Kota Bogor, Jawa Barat 16143",
        gambar: "images/kawan-baru.jpg",
        maps: "https://maps.app.goo.gl/4axJ1ezPPpc6N4f27"
    },
    {
        nama: "The FourHands Cafe",
        kategori: "Cafe Outdoor",
        deskripsi: "Kafe sekaligus tempat makan 24 jam di kawasan perbukitan Bojong Koneng, Sentul, yang terkenal dengan panorama Gunung Salak, pemandangan sunset, dan gemerlap city light pada malam hari.",
        alamat: "Jl. Babakan - Bojong Koneng, Sentul, Kec. Babakan Madang, Kabupaten Bogor, Jawa Barat 16811",
        gambar: "images/the-fourhands.jpg",
        maps: "https://maps.app.goo.gl/mZxcCDVPLTLY77k47"
    },
    {
        nama: "Daong Hutan Pinus",
        kategori: "Cafe Outdoor",
        deskripsi: "Kawasan wisata kuliner dan tempat ngopi di tengah hutan pinus yang berlokasi di Pancawati, Kecamatan Caringin, Kabupaten Bogor.",
        alamat: "Jl. Caringin-Cilengsi, Pancawati, Kec. Caringin, Kabupaten Bogor, Jawa Barat 16730",
        gambar: "images/daong-hutan.jpg",
        maps: "https://maps.app.goo.gl/iRVaJomApX1BLm2G7"
    },
    //CAFE BUAT NUGAS
    {
        nama: "CIL SPACE",
        kategori: "Cafe Buat Nugas",
        deskripsi: "Tempat ini populer di kalangan mahasiswa maupun pekerja karena memadukan fasilitas kafe dengan suasana perpustakaan untuk work from cafe (WFC) atau mengerjakan tugas",
        alamat: "Jl. Raya Pajajaran No.11, RT.04/RW.01, Sukasari, Kec. Bogor Tim., Kota Bogor, Jawa Barat 16142",
        gambar: "images/cil-space.jpg",
        maps: "https://maps.app.goo.gl/ctPzoq6Ak6pkoXxs8"
    },
    {
        nama: "Evlogia Coffe & Space",
        kategori: "Cafe Buat Nugas",
        deskripsi: "Kafe dan ruang kerja (coworking/study space) populer di kawasan Dramaga, Bogor—sekitar 7 menit dari kampus IPB Dramaga—yang dikenal buka hingga dini hari dengan fasilitas lengkap untuk nugas maupun Work From Cafe (WFC).",
        alamat: "Jalan Lingkar, Laladon, Dramaga, Bogor Regency, West Java 16680",
        gambar: "images/evlogia.jpg",
        maps: "https://maps.app.goo.gl/awjSUG4L7d8bedac8"
    },
    {
        nama: "Palum Point",
        kategori: "Cafe Buat Nugas",
        deskripsi: "Kafe dan tempat nongkrong di kawasan Tanah Sareal, Kota Bogor (dekat Taman Heulang) yang dikenal dengan jam operasionalnya yang panjang hingga dini hari.",
        alamat: "Jl. A. Yani No.104, RT.02/RW.03, Tanah Sareal, Kota Bogor, Jawa Barat 16161",
        gambar: "images/palum-point.jpg",
        maps: "https://maps.app.goo.gl/WoSWF7Uu23HWDkAdA"
    },
    {
        nama: "Carnation Cafe",
        kategori: "Cafe Buat Nugas",
        deskripsi: "Kafe ini menggabungkan konsep klasik dan modern yang cocok untuk bersantai, hangout, maupun bekerja (WFC) dengan pilihan menu makanan dan kopi yang beragam.",
        alamat: "Jl. Raya Pajajaran No.78i, RT.07/RW.04, Baranangsiang, Kec. Bogor Tim., Kota Bogor, Jawa Barat 16143",
        gambar: "images/carnation.jpg",
        maps: "https://maps.app.goo.gl/NsZbFtoYznXAgioC6"
    },
    {
        nama: "Warung Hagia, BGR BRT",
        kategori: "Cafe Buat Nugas",
        deskripsi: "Kedai kopi sekaligus tempat makan bergaya rumahan yang nyaman di kawasan Bubulak, Bogor Barat. Tempat ini dikenal memadukan konsep warung nasi tradisional dengan suasana nongkrong yang estetik dan terjangkau.",
        alamat :"Jl. Raya Cifor, RT.01/RW.05, Bubulak, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16115",
        gambar: "images/warung-hagia.jpg",
        maps: "https://maps.app.goo.gl/aiGoQX8mMBfLVycG8"
    },
    {
        nama: "Sisi Kanan Coffee",
        kategori: "Cafe Buat Nugas",
        deskripsi: "sisikanan.coffee adalah kedai kopi kasual dan nyaman di kawasan Air Mancur, Tanah Sareal, Bogor, yang populer untuk nongkrong maupun bekerja dengan laptop (WFC) hingga larut malam.",
        alamat: "Jl. Pemuda No.14, RT.04/RW.02, Tanah Sareal, Kota Bogor, Jawa Barat 16162",
        gambar: "images/sisikanan.jpg",
        maps: "https://maps.app.goo.gl/hk9ucX2g5rAqJvSn8"
    },
];