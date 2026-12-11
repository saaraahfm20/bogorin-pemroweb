const dataKuliner = [
    // MAKANAN KHAS BOGOR
    {
        nama: "Asinan Asli Bogor",
        kategori: "Makanan Khas Bogor",
        deskripsi: "Asinan Asli Bogor adalah makanan khas Bogor yang terkenal dengan rasa segar dan pedas. Terbuat dari sayuran segar seperti kol, wortel, dan timun yang direndam dalam larutan cuka dan gula, kemudian disajikan dengan bumbu kacang dan kerupuk.",
        alamat: "Jl. Ir. H. Juanda No.90, RT.02/RW.01, Gudang, Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16123",
        gambar: "images/asinan.jpg",
        maps: "https://maps.app.goo.gl/pMdBWuU9jTK7vWvm8"
    },
    {
        nama: "Oli Jepret",
        kategori: "Makanan Khas Bogor",
        deskripsi: "Oli Jepret adalah makanan khas Bogor yang terkenal dengan rasa manis dan gurih. Terbuat dari ketan yang dibungkus daun pisang, kemudian digoreng hingga renyah. Oli Jepret biasanya disajikan dengan taburan kelapa parut dan gula merah cair.",
        alamat: "Jl. Mawar No.22, RT.03/RW.05, Menteng, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16111",
        gambar: "images/oli-jepret.jpg",
        maps: "https://maps.app.goo.gl/C9iRXu3WXodiTfLx5"
    },
    {
        nama: "Toge Goreng",
        kategori: "Makanan Khas Bogor",
        deskripsi: "Toge Goreng adalah makanan khas Bogor yang terkenal dengan rasa gurih dan pedas. Terbuat dari tauge yang digoreng dengan bumbu kacang, kemudian disajikan dengan lontong, tahu, dan kerupuk.",
        alamat: "Jl. Dewi Sartika No.09, RT.03/RW.14, Pabaton, pancoranmas, Kota Depok, Jawa Barat 16431",
        gambar: "images/toge.jpg",
        maps: "https://maps.app.goo.gl/z3HGnYtJDxjAhg4C9"
    },
    {
        nama: "Bubur Kendil",
        kategori: "Makanan Khas Bogor",
        deskripsi: "Bubur Kendil adalah makanan khas Bogor yang terkenal dengan rasa manis dan gurih. Terbuat dari ketan hitam yang dimasak dengan santan, kemudian disajikan dengan gula merah cair dan taburan kelapa parut.",
        alamat: "Jl. Suryakencana, RT.01/RW.01, Sukasari, Kec. Bogor Tim., Kota Bogor, Jawa Barat 16134",
        gambar: "images/bubur-kendil.jpg",
        maps: "https://maps.app.goo.gl/Qf3fMKXH77BtK7H5A"
    },
    {
        nama: "Soto Mie Pak Kumis",
        kategori: "Makanan Khas Bogor",
        deskripsi: "Soto Mie Pak Kumis adalah makanan khas Bogor yang terkenal dengan rasa gurih dan pedas. Terbuat dari mie yang dimasak dengan kuah soto, kemudian disajikan dengan irisan daging sapi, tauge, dan kerupuk.",
        alamat: "Jl. Suryakencana No.217, RT.02/RW.02, Babakan Ps., Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16123",
        gambar: "images/soto-mie.jpg",
        maps: "https://maps.app.goo.gl/BC88fcgGHKhe75Hs5"
    },
    {
        nama: "Pepes Sagu Pisang Daniel",
        kategori: "Makanan Khas Bogor",
        deskripsi: "Pepes Sagu Pisang Daniel adalah makanan khas Bogor yang terkenal dengan rasa manis dan gurih. Terbuat dari sagu yang dicampur dengan pisang, kemudian dibungkus daun pisang dan dikukus hingga matang.",
        alamat: "Jl. Suryakencana No.325-272, RT.01/RW.07, Gudang, Kec. Bogor Tim., Kota Bogor, Jawa Barat 16131",
        gambar: "images/pepes-sagu.jpg",
        maps: "https://maps.app.goo.gl/6NsgUHkpoyhfudGD6"
    },
    //KULINER LEGENDARIS
    {
        nama: "Nasi Uduk Kaum 58",
        kategori: "Kuliner Legendaris",
        deskripsi: "Nasi Uduk Kaum 58 adalah kuliner legendaris di Bogor yang terkenal dengan rasa gurih dan lezat. Terbuat dari nasi yang dimasak dengan santan dan rempah-rempah, kemudian disajikan dengan lauk pauk seperti ayam goreng, telur balado, dan sambal.",
        alamat: "Jl. Masjid 1 No.58, RT.01/RW.02, Empang, Kec. Bogor Sel., Kota Bogor, Jawa Barat 16132",
        gambar: "images/nasi-uduk.jpg",
        maps: "https://maps.app.goo.gl/zSt9jLuRntFNNn3U7"
    },
    {
        nama: "Bubur Kacang Hijau Om Kan Wat",
        kategori: "Kuliner Legendaris",
        deskripsi: "Bubur Kacang Hijau Om Kan Wat adalah kuliner legendaris di Bogor yang terkenal dengan rasa manis dan gurih. Terbuat dari kacang hijau yang dimasak dengan santan dan gula merah, kemudian disajikan dengan ketan hitam dan taburan kelapa parut.",
        alamat: "Jl. Raya Pajajaran No.26, RT.04/RW.11, Baranangsiang, Kec. Bogor Tim., Kota Bogor, Jawa Barat 16142",
        gambar: "images/bubur-kacang-hijau.jpg",
        maps: "https://maps.app.goo.gl/5axPdzWPJVtas3fb6"
    },
    {
        nama: "Kopi Bah Sipit",
        kategori: "Kuliner Legendaris",
        deskripsi: "Kopi Bah Sipit adalah kuliner legendaris di Bogor yang terkenal dengan rasa kopi yang kuat dan nikmat. Terbuat dari biji kopi pilihan yang disangrai dan diseduh dengan cara tradisional, kemudian disajikan dengan gula aren.",
        alamat: "Jl. Empang No.27, RT.01/RW.02, Empang, Kec. Bogor Sel., Kota Bogor, Jawa Barat 16182",
        gambar: "images/kopi-bah-sipit.jpg",
        maps: "https://maps.app.goo.gl/UtJJurmgsmBzYmfQ9"
    },
    {
        nama: "Laksa Pak Inin",
        kategori: "Kuliner Legendaris",
        deskripsi: "Laksa Pak Inin adalah kuliner legendaris di Bogor yang terkenal dengan rasa gurih dan pedas. Terbuat dari mie yang dimasak dengan kuah laksa, kemudian disajikan dengan irisan ayam, tauge, dan kerupuk.",
        alamat: "Jl. RE. Soemantadiredja, RT.02/RW.02, Palasari, Kec. Cijeruk, Kabupaten Bogor, Jawa Barat 16740",
        gambar: "images/laksa.jpg",
        maps: "https://maps.app.goo.gl/9B24qoopPmf2fTHM9"
    },
    {
        nama: "Mie Ayam Jamur Gaya Tunggal",
        kategori: "Kuliner Legendaris",
        deskripsi: "Mie Ayam Jamur Gaya Tunggal adalah kuliner legendaris di Bogor yang terkenal dengan rasa gurih dan lezat. Terbuat dari mie yang dimasak dengan kuah ayam, kemudian disajikan dengan irisan ayam, jamur, dan pangsit goreng.",
        alamat: "Jl. Ir. H. Juanda No.94, RT.02/RW.01, Gudang, Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16123",
        gambar: "images/mie-ayam.jpg",
        maps: "https://maps.app.goo.gl/3cMdtiB55JJpW4RR7"
    },
    {
        nama: "Soto Putra H. Djaja",
        kategori: "Kuliner Legendaris",
        deskripsi: "Soto Putra H. Djaja adalah kuliner legendaris di Bogor yang terkenal dengan rasa gurih dan pedas. Terbuat dari daging ayam yang dimasak dengan kuah soto, kemudian disajikan dengan irisan telur, tauge, dan kerupuk.",
        alamat: "Jl. DR. Sumeru No.98, RT.03/RW.01, Menteng, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16111",
        gambar: "images/soto-putra.jpg",
        maps: "https://maps.app.goo.gl/qxWHe6ZaH5BNm6ta7"
    },
    //KULINER MURAH
    {
        nama: "KEISTIMEAAN SAJIAN TOEAN",
        kategori: "Kuliner Murah",
        deskripsi: "KEISTIMEAAN SAJIAN TOEAN adalah kuliner murah di Bogor yang terkenal dengan rasa gurih dan lezat. Terbuat dari berbagai macam makanan tradisional yang disajikan dengan harga terjangkau.",
        alamat: "Jl. Pulo Armin No.C 1, RT.07/RW.04, Baranangsiang, Kec. Bogor Tim., Kota Bogor, Jawa Barat 16143",
        gambar: "images/keistimewaan.jpg",
        maps: "https://maps.app.goo.gl/YdqpNzjKJQHJH4Pg7"
    },
    {
        nama: "Cungkring Mang Uceng",
        kategori: "Kuliner Murah",
        deskripsi: "Cungkring Mang Uceng adalah kuliner murah di Bogor yang terkenal dengan rasa gurih dan lezat. Terbuat dari cungkring yang dimasak dengan bumbu rempah-rempah, kemudian disajikan dengan sambal dan lalapan.",
        alamat: "Jl. Suryakencana No.238, RT.02/RW.02, Babakan Ps., Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16123",
        gambar: "images/cungkring.jpg",
        maps: "https://maps.app.goo.gl/WxExaw324Djp9pz77"
    },
    {
        nama: "Kedai PH X Sambal Kampung",
        kategori: "Kuliner Murah",
        deskripsi: "Sambal Kampung adalah kuliner murah di Bogor yang terkenal dengan rasa gurih dan pedas. Terbuat dari sambal yang dimasak dengan bumbu rempah-rempah, kemudian disajikan dengan lalapan dan nasi putih.",
        alamat: "Jl. Sirojul Munir No.29, Tengah, Kec. Cibinong, Kabupaten Bogor, Jawa Barat 16915",
        gambar: "images/sambal-kampung.jpg",
        maps: "https://maps.app.goo.gl/aNjuPqoHUG2GRcMC7"
    },
    {
        nama: "Lumpia Basah Mang Andi",
        kategori: "Kuliner Murah",
        deskripsi: "Lumpia Basah Mang Andi adalah kuliner murah di Bogor yang terkenal dengan rasa gurih dan lezat. Terbuat dari lumpia yang dimasak dengan bumbu rempah-rempah, kemudian disajikan dengan sambal dan lalapan.",
        alamat: "Jalan Insinyur Haji Juanda No.2, RT.03/RW.01, Pabaton, Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16121",
        gambar: "images/lumpia-basah.jpg",
        maps: "https://maps.app.goo.gl/QRjTtLesZxSjHtc89"
    },
    {
        nama: "Pecel Ayang Bebeb",
        kategori: "Kuliner Murah",
        deskripsi: "Pecel Ayang Bebeb adalah kuliner murah di Bogor yang terkenal dengan rasa gurih dan pedas. Terbuat dari sayuran segar yang disiram dengan bumbu pecel, kemudian disajikan dengan nasi putih dan kerupuk.",
        alamat: "Jl. Sholeh Iskandar No.46, RT.03/RW.01, Kedungbadak, Tanah Sareal, Kota Bogor, Jawa Barat 16164",
        gambar: "images/pecel-ayam.jpg",
        maps: "https://maps.app.goo.gl/b8Uq3JmjU4mZvavW6"
    },
    //KULINER MALAM
    {
        nama: "Kupat Tahu Doclang 405",
        kategori: "Kuliner Malam",
        deskripsi: "Mirip seperti ketoprak tanpa bihun, doclang berisi potongan lontong, tahu, kentang, telur rebus, lalu disiram kuah saus kacang dan bawang goreng. Uniknya lagi lontongnya dibungkus dengan daun patat bukan daun pisang seperti umumnya.",
        alamat: "CQ4M+844, Jl. Raya Gn. Batu, RT.01/RW.01, Gunungbatu, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16118",
        gambar: "images/doclang.jpg",
        maps: "https://maps.app.goo.gl/DYCCmwnqFEYbmMw37"
    },
    {
        nama: "Nasi Kuning Cipaku Pak Agus",
        kategori: "Kuliner Malam",
        deskripsi: "Nasi kuning ini terkenal dengan lauknya yang lengkap, mulai dari ayam goreng, telur balado, tempe orek, sambal goreng kentang, dan sambal teri. Rasanya gurih dan pedas, cocok untuk sarapan atau makan malam.",
        alamat: "Jl. RE. Soemantadiredja, RT.01/RW.01, Cipaku, Kec. Bogor Sel., Kota Bogor, Jawa Barat 16133",
        gambar: "images/nasi-kuning.jpg",
        maps: "https://maps.app.goo.gl/fqADGMufnJGqFWE27"
    },
    {
        nama: "Ayam Galau",
        kategori: "Kuliner Malam",
        deskripsi: "Ayam Galau adalah kuliner malam di Bogor yang terkenal dengan rasa gurih dan pedas. Terbuat dari ayam yang dimasak dengan bumbu rempah-rempah, kemudian disajikan dengan sambal dan lalapan.",
        alamat: "Jl. Jend. Sudirman No.48a, RT.01/RW.03, Sempur, Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16129",
        gambar: "images/ayam-galau.jpg",
        maps: "https://maps.app.goo.gl/JEeEXhW64hJ4w23M6"
    },
    {
        nama: "Mie Rampok Depan CCM",
        kategori: "Kuliner Malam",
        deskripsi: "Mie Rampok Depan CCM adalah kuliner malam di Bogor yang terkenal dengan rasa gurih dan pedas. Terbuat dari mie yang dimasak dengan bumbu rempah-rempah, kemudian disajikan dengan irisan ayam, telur, dan kerupuk.",
        alamat: "Foodcourt Pusat Hobi Cibinong, Jl. Raya Jakarta-Bogor No.5, RT.1/RW.11, Cibinong, Bogor Regency, West Java 16911",
        gambar: "images/mie-rampok.jpg",
        maps: "https://maps.app.goo.gl/EXw2NjkR2Q6abK4N9"
    },
    {
        nama: "Nasi Goreng Pete Guan Tjo",
        kategori: "Kuliner Malam",
        deskripsi: "Nasi Goreng Pete Guan Tjo adalah kuliner malam di Bogor yang terkenal dengan rasa gurih dan pedas. Terbuat dari nasi yang digoreng dengan bumbu rempah-rempah, kemudian disajikan dengan pete, telur, dan kerupuk.",
        alamat: "Jl. Suryakencana No.193, RT.01/RW.02, Babakan Ps., Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16123",
        gambar: "images/nasi-goreng-pete.jpg",
        maps: "https://maps.app.goo.gl/NJDQjgQt1WmHCqno7"
    },
    //JAJANAN DAN STREET FOOD
    {
        nama: "Pojok Kuliner Taman Yasmin",
        kategori: "Jajanan & Street Food",
        deskripsi: "Pojok Kuliner Taman Yasmin adalah tempat jajanan dan street food di Bogor yang terkenal dengan berbagai macam makanan dan minuman yang lezat. Cocok untuk nongkrong bersama teman atau keluarga.",
        alamat: "Jl. Yasmin Raya No.61g, RT.01/RW.08, Curugmekar, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16113",
        gambar: "images/pojok-kuliner.jpg",
        maps: "https://maps.app.goo.gl/VtUMjU1pJLYukCKb6"
    },
    {
        nama: "Pasar Jambu Dua",
        kategori: "Jajanan & Street Food",
        deskripsi: "Pasar Jambu Dua adalah tempat jajanan dan street food di Bogor yang terkenal dengan berbagai macam makanan dan minuman yang lezat. Cocok untuk nongkrong bersama teman atau keluarga.",
        alamat: "Jl. Raya Jambu Dua No.1, RT.02/RW.04, Tanah Sareal, Kota Bogor, Jawa Barat 16161",
        gambar: "images/pasar-jambu-dua.jpg",
        maps: "https://maps.app.goo.gl/7Mv26cKUQFw5rHeK8"
    },
    {
        nama: "Taman Heulang",
        kategori: "Jajanan & Street Food",
        deskripsi: "Taman Heulang adalah tempat jajanan dan street food di Bogor yang terkenal dengan berbagai macam makanan dan minuman yang lezat. Cocok untuk nongkrong bersama teman atau keluarga.",
        alamat: "CRJ2+4W7, Jl. Heulang, RT.06/RW.04, Tanah Sareal, Kota Bogor, Jawa Barat 16161",
        gambar: "images/jajanan-street-food.jpg",
        maps: "https://maps.app.goo.gl/YNfwSzBNDvUDiMTn9"
    },
    //DESSERT DAN CAMILAN
    {
        nama: "Kalori Bakery & Cafe",
        kategori: "Dessert & Camilan",
        deskripsi: "Kalori Bakery & Cafe adalah tempat dessert dan camilan di Bogor yang terkenal dengan berbagai macam kue, roti, dan minuman yang lezat. Cocok untuk bersantai sambil menikmati hidangan manis.",
        alamat: "Jl. Bojong Depok Baru II Ruko Blok CL No.21, Sukahati, Kec. Cibinong, Kabupaten Bogor, Jawa Barat 19613",
        gambar: "images/kalori-bakery.jpg",
        maps: "https://maps.app.goo.gl/G8ntqmjZREp82aEY8"
    },
    {
        nama: "Doku Donat Bangbarung Bogor",
        kategori: "Dessert & Camilan",
        deskripsi: "Kedai donat dan dessert populer di kawasan Bantarjati, Bogor Utara, yang dikenal dengan kreasi donat segar ber-topping melimpah dan tingkat kemanisan yang pas.",
        alamat: "Jl. Bangbarung Raya No.6, RT.01/RW.07, Bantarjati, Kec. Bogor Utara, Kota Bogor, Jawa Barat 16143",
        gambar: "images/doku.jpg",
        maps: "https://maps.app.goo.gl/YpiS1WkFXGf1MbhWA"
    },
    {
        nama: "FAMDY COFFE AND BEBAKES",
        kategori: "Dessert & Camilan",
        deskripsi: "Kafe hidden gem di kawasan Tanah Sareal, Kota Bogor, yang populer dengan aneka dessert terjangkau, kopi, serta pilihan makanan berat.",
        alamat: "Jl. A. Yani Gg. Karet I, RT.02/RW.01, Tanah Sareal, Kota Bogor, Jawa Barat 16161",
        gambar: "images/famdy.jpg",
        maps: "https://maps.app.goo.gl/Q1aVsRYtywj93ZWe7"
    },
];