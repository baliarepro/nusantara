/* Konten halaman statis Nusantara Property: Berita, Panduan, Tentang Kami, FAQ.
   Berita: tambahkan item baru di PALING ATAS array NEWS. */
window.NP_PAGES=(function(){
const NEWS_ID=[
  {date:"2026-12-17",tag:"Suku bunga",title:"BI Rate naik ke 6,25%, ekonom: KPR paling lambat merespons, debitur bunga mengambang paling terdampak",
   summary:"Usai BI Rate naik 25 bps menjadi 6,25% pada RDG 15–16 Desember 2026, ekonom senior Universitas Paramadina Wijayanto Samirin memperkirakan jeda penyesuaian bunga kredit sekitar dua hingga empat bulan. Menurutnya, sekitar 40% kenaikan BI Rate diteruskan ke bunga kredit pada 2025 dan tahun-tahun sebelumnya, sedangkan tahun ini porsinya sekitar 20%. Artikel menyebut KPR sebagai jenis kredit yang paling lambat merespons perubahan BI Rate, dan debitur KPR bunga mengambang (floating) paling terdampak karena cicilannya bisa berubah mengikuti penyesuaian bunga bank. Besar dan waktu penyesuaian bergantung pada kebijakan tiap bank.",
   source:"Kontan",url:"https://keuangan.kontan.co.id/news/menakar-dampak-kenaikan-bi-rate-ke-625-terhadap-bunga-kredit-dan-cicilan-kpr"},
  {date:"2026-12-16",tag:"Suku bunga",title:"Bank Indonesia naikkan BI Rate 25 bps menjadi 6,25% pada RDG Desember 2026",
   summary:"Rapat Dewan Gubernur Bank Indonesia 15–16 Desember 2026 menaikkan BI Rate sebesar 25 bps menjadi 6,25%, dengan suku bunga Deposit Facility menjadi 5,50% dan Lending Facility menjadi 7,00%. BI menyebut kenaikan ini sebagai langkah lanjutan untuk memperkuat stabilisasi nilai tukar rupiah, yang pada 15 Desember 2026 berada di Rp18.415 per dolar AS, serta langkah pre-emptive agar inflasi 2027 tetap dalam sasaran 2,5±1%. Inflasi IHK November 2026 tercatat 3,01% (yoy), turun dari 3,23% pada bulan sebelumnya. BI menyatakan kebijakan makroprudensial terus diperkuat untuk meningkatkan kredit dan pembiayaan ke sektor riil.",
   source:"Bank Indonesia",url:"https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827126.aspx"},
  {date:"2026-12-15",tag:"Rumah subsidi",title:"Realisasi KPR FLPP capai 235.874 unit per 14 Desember 2026, 67,39% dari target",
   summary:"Komisioner BP Tapera Heru Pudyo Nugroho menyebut realisasi KPR FLPP mencapai 235.874 unit dengan nilai pembiayaan Rp29,4 triliun hingga 14 Desember 2026, atau 67,39% dari target 350.000 unit. Untuk rusun subsidi, realisasinya 42 unit dengan target 200 unit hingga akhir tahun. Akad massal 71.000 rumah subsidi dijadwalkan pada 23 Desember 2026 di Kabupaten Malang, Jawa Timur, dan terhubung serentak dengan 37 provinsi; akad massal ini masih berupa rencana.",
   source:"Bisnis.com",url:"https://ekonomi.bisnis.com/read/20261215/47/2029724/realisasi-kpr-flpp-235874-unit-6739-dari-target-2026"},
  {date:"2026-12-11",tag:"Pajak",title:"Surabaya bebaskan denda PBB hingga 31 Desember dan beri diskon BPHTB 5% hingga 23 Desember 2026",
   summary:"Pemkot Surabaya membebaskan denda keterlambatan PBB untuk pembayaran pada 1–31 Desember 2026, berlaku bagi wajib pajak yang menunggak sejak 1994 hingga 2026, sehingga warga hanya membayar pokok pajaknya. Pemkot juga memberi diskon BPHTB 5% yang berlaku 10–23 Desember 2026 untuk semua nilai NPOP dan semua jenis perolehan, kecuali penunjukan pembeli dalam lelang. Menurut Kabid PBB dan BPHTB Bapenda Kota Surabaya Siti Miftachul Jannah, diskon ini melanjutkan program bulan sebelumnya. Transaksi jual beli dan hibah tetap memerlukan notaris, sedangkan BPHTB waris bisa diajukan secara daring tanpa notaris jika administrasinya lengkap.",
   source:"ANTARA",url:"https://jatim.antaranews.com/berita/1130023/pemkot-surabaya-bebaskan-denda-pajak-bumi-bangunan-hingga-31-desember"},
  {date:"2026-12-08",tag:"Rumah subsidi",title:"Penyaluran rumah subsidi FLPP capai 230.310 unit per 7 Desember 2026",
   summary:"Menteri PKP Maruarar Sirait menyebut penyaluran rumah subsidi melalui FLPP secara nasional mencapai 230.310 unit dengan nilai pembiayaan Rp28,7 triliun per 7 Desember 2026, naik dari sekitar 218.000 unit per 1 Desember 2026. Kontan mencatat rekor sebelumnya sekitar 228.000 unit pada 2023. Jawa Tengah mencatat 20.925 unit senilai Rp2,5 triliun. Akad kredit massal rumah subsidi dengan target 71.000 unit di berbagai daerah dijadwalkan pada 23 Desember 2026 dan dipusatkan di Malang, Jawa Timur; akad massal ini masih berupa rencana.",
   source:"Kontan",url:"https://industri.kontan.co.id/news/penyaluran-rumah-subsidi-230000-unit-per-7-desember-2026"},
  {date:"2026-12-07",tag:"Program perumahan",title:"BP Tapera: KPR FLPP terbuka bagi pekerja tanpa gaji tetap, kuota 2027 direncanakan 350.000 unit",
   summary:"Komisioner BP Tapera Heru Pudyo Nugroho menyatakan KPR FLPP kini juga menjangkau masyarakat berpenghasilan rendah tanpa gaji tetap. Sebagai contoh skema, rumah seharga sekitar Rp166 juta bisa dibeli dengan uang muka 1% dan bunga tetap 5% dengan tenor hingga 40 tahun; cicilannya sekitar Rp1,85 juta per bulan untuk tenor 20 tahun dan sekitar Rp768 ribu untuk tenor 40 tahun. Fasilitas lainnya meliputi bantuan uang muka Rp4 juta, pembebasan BPHTB, kemudahan PBG dan PPN sesuai ketentuan program, serta asuransi jiwa dan kebakaran. Kendala yang disebut antara lain riwayat kredit, termasuk tunggakan pinjol dan paylater, serta perizinan lahan di Lahan Sawah Dilindungi. Kuota FLPP nasional 2027 direncanakan tetap 350.000 unit; per 2 Desember 2026 realisasinya 222.370 unit senilai Rp27,7 triliun.",
   source:"ANTARA",url:"https://www.antaranews.com/berita/5903087/bp-tapera-perluas-akses-kepemilikan-hunian-subsidi-bagi-masyarakat"},
  {date:"2026-12-03",tag:"Infrastruktur",title:"Presiden Prabowo umumkan rencana lima kota cerdas baru senilai hingga US$50 miliar",
   summary:"Presiden Prabowo Subianto mengumumkan rencana pembangunan lima kota cerdas (smart city) baru dengan total investasi hingga US$50 miliar dalam New Asia Forum 2026 di Nusa Dua, Bali, 3 Desember 2026. Setiap kota direncanakan memiliki 100.000 hingga 300.000 unit hunian terjangkau dalam kawasan campuran untuk kalangan menengah hingga atas. Groundbreaking tiga kota pertama ditargetkan mulai Maret 2027, berlokasi di Subang dan Walini (Jawa Barat) serta Batang (Jawa Tengah). Ini masih berupa rencana dan target pemerintah, dan dua lokasi lainnya belum disebutkan.",
   source:"Sekretariat Kabinet",url:"https://setkab.go.id/en/president-prabowo-prepares-smart-cities-integrated-with-industrial-and-manufacturing-zones/"},
  {date:"2026-12-03",tag:"Program perumahan",title:"Kemendagri: 9,29 juta rumah tangga belum memiliki rumah, PBG terbit untuk 466.776 unit",
   summary:"Dalam Bangda Housing Expo 2026 yang digelar Kementerian Dalam Negeri di Jakarta, dipaparkan data Susenas Maret 2026: 9,29 juta rumah tangga (12,39%) belum memiliki rumah dan 18,01 juta rumah tangga (24,03%) memiliki masalah kelayakan huni rumahnya. Per 19 November 2026, PBG telah diterbitkan untuk 466.776 unit rumah, terdiri atas 171.346 unit untuk MBR dan 295.430 unit non-MBR. Dukungan APBD 2026 untuk Program 3 Juta Rumah mencapai Rp12,70 triliun. Dukungan bagi MBR mencakup KPR FLPP, bantuan uang muka (SBUM), insentif PPN, pembebasan BPHTB, dan pembebasan retribusi PBG.",
   source:"ANTARA",url:"https://www.antaranews.com/berita/5896767/kemendagri-perluas-akses-kepemilikan-rumah-lewat-housing-expo"},
  {date:"2026-11-26",tag:"Suku bunga",title:"Bank Mandiri naikkan bunga KPR nasabah terpilih, pertumbuhan KPR melambat ke 4,28%",
   summary:"Berdasarkan pengumuman di laman resminya, Bank Mandiri menaikkan suku bunga KPR dan kredit multiguna sebesar 50 bps bagi nasabah terpilih yang belum menerima kenaikan 10 bps pada 2026, dan 40 bps bagi debitur yang sudah menerimanya. Laporan analisis uang beredar BI mencatat pertumbuhan KPR hingga Oktober 2026 hanya 4,28% (yoy), melambat dari 4,34% pada bulan sebelumnya. Sepanjang 2026, BI Rate sudah naik 125 bps menjadi 6%. Pengamat perbankan Paul Sutaryono menyebut perubahan suku bunga acuan biasanya tertransmisi ke bunga kredit dalam 3–6 bulan, sementara Presiden Direktur Bank Ina Perdana Henry Koenaifi menilai bunga KPR sulit dinaikkan karena persaingan ketat.",
   source:"Kontan",url:"https://keuangan.kontan.co.id/news/bunga-kpr-bank-bersiap-naik-menyusul-kenaikan-bi-rate"},
  {date:"2026-11-23",tag:"Program perumahan",title:"Menteri PKP: Program 3 Juta Rumah capai 1.161.024 unit per 15 November 2026",
   summary:"Menteri PKP Maruarar Sirait melaporkan capaian Program 3 Juta Rumah tahun 2026 sebanyak 1.161.024 unit hingga 15 November 2026, terdiri dari 551.904 unit pembangunan dan 609.120 unit renovasi. Capaian 2025 tercatat 852.410 unit, sehingga totalnya sejak 2025 menjadi 2.013.434 unit. Laporan disampaikan dalam rapat kerja dengan Baleg DPR tentang penyusunan RUU Perumahan dan Kawasan Permukiman di Jakarta, 23 November 2026. Maruarar memperkirakan capaian hingga akhir tahun bisa mencapai 1,3 juta unit; angka ini masih berupa perkiraan.",
   source:"Kontan",url:"https://nasional.kontan.co.id/news/menteri-pkp-lapor-program-3-juta-rumah-capai-161-juta-per-15-november-2026"},
  {date:"2026-11-22",tag:"Kredit",title:"Kenaikan BI Rate dinilai berpotensi menekan kualitas KPR, terutama bunga mengambang",
   summary:"Kepala Ekonom Permata Bank Josua Pardede menyebut NPL KPR rumah tapak naik dari 3,05% di akhir 2025 menjadi 3,32% pada September 2026. Menurutnya, dampak kenaikan BI Rate menjadi 6% tidak langsung terlihat karena sebagian besar KPR memiliki periode bunga tetap, dan tekanan berpotensi dirasakan debitur bunga mengambang. Bank BTN mencatat penyaluran KPR subsidi Rp20,74 triliun per September 2026, turun 12% (yoy), dengan NPL 1,3%, sedangkan KPR nonsubsidi Rp8,59 triliun, naik 1,7%, dengan NPL 5,1%. BCA mencatat outstanding KPR Rp143,7 triliun.",
   source:"Kontan",url:"https://keuangan.kontan.co.id/news/kenaikan-bi-rate-bayangi-kualitas-kredit-kpr-perbankan"},
  {date:"2026-11-19",tag:"Suku bunga",title:"BI Rate naik ke 6%, pengamat: bunga KPR tidak langsung ikut naik",
   summary:"Setelah BI Rate naik 25 bps menjadi 6% pada RDG 17–18 November 2026, pengamat perbankan Paul Sutaryono menilai kenaikan bunga KPR tidak terjadi seketika, dengan jeda sekitar 3–6 bulan karena bank perlu menghitung ulang biaya dana. Chief Economist BCA David Sumual menyebut bunga KPR bisa saja tidak ikut naik karena persaingan antarbank, kecuali yang bunganya floating. Pengamat perbankan Arianto Muditomo menyarankan debitur bunga mengambang mengecek jadwal peninjauan bunga di akad kredit, karena penyesuaian bisa terjadi pada jadwal tersebut.",
   source:"detik",url:"https://www.detik.com/properti/berita/d-8759684/bi-rate-naik-jadi-6-suku-bunga-kpr-bakal-langsung-terkerek"}
];

const GUIDE_ID=[
 {id:"sertifikat",title:"Kenali jenis hak atas tanah",html:`
  <p>Status hak menentukan siapa yang boleh memiliki, berapa lama, dan seberapa mudah properti dijual kembali atau dijaminkan ke bank.</p>
  <dl class="terms">
   <dt>SHM (Sertifikat Hak Milik)</dt><dd>Hak terkuat dan penuh, tanpa batas waktu. Hanya bisa dimiliki WNI perorangan dan badan tertentu.</dd>
   <dt>SHGB (Hak Guna Bangunan)</dt><dd>Hak mendirikan dan memiliki bangunan di atas tanah dengan jangka waktu, umumnya untuk perumahan dari pengembang dan badan usaha. Jangka waktunya bisa diperpanjang dan diperbarui. Untuk rumah tinggal WNI, SHGB umumnya bisa ditingkatkan menjadi SHM.</dd>
   <dt>Hak Pakai</dt><dd>Hak menggunakan tanah dengan jangka waktu. Bentuk hak yang bisa dimiliki WNA untuk rumah tinggal, dengan syarat tertentu.</dd>
   <dt>SHM Sarusun</dt><dd>Sertifikat kepemilikan unit apartemen (strata title), termasuk bagian bersama gedung dan tanahnya.</dd>
   <dt>Girik, Petok D, letter C</dt><dd>Bukan sertifikat, melainkan bukti pembayaran pajak tanah adat. Harus didaftarkan ke Kantor Pertanahan sebelum aman ditransaksikan atau dijaminkan.</dd>
   <dt>Leasehold</dt><dd>Sewa jangka panjang yang dicatat dalam akta notaris, umum di Bali. Pembeli memegang hak sewa selama jangka waktu yang disepakati, bukan hak milik atas tanah.</dd>
  </dl>`},
 {id:"cek-legalitas",title:"Periksa legalitas sebelum membayar",html:`
  <ul class="checks-list">
   <li><b>Cek sertifikat di Kantor Pertanahan (BPN)</b> melalui PPAT/notaris. Pengecekan memastikan sertifikat asli, nama pemegang hak sesuai, dan tidak sedang diblokir, disita, atau dijaminkan.</li>
   <li><b>Cocokkan data fisik</b>: luas, batas, dan letak tanah di lapangan harus sama dengan gambar di sertifikat. Minta pengukuran ulang jika ragu.</li>
   <li><b>Cek zonasi tata ruang</b> (RTRW/RDTR) di situs GISTARU Kementerian ATR/BPN atau dinas tata ruang setempat, supaya rencana pemakaian sesuai, misalnya hunian, pariwisata, atau komersial.</li>
   <li><b>Pastikan PBB lunas</b> sampai tahun berjalan. Minta salinan SPPT dan bukti bayarnya.</li>
   <li><b>Untuk bangunan</b>, minta PBG (Persetujuan Bangunan Gedung, pengganti IMB) dan SLF bila ada.</li>
   <li><b>Pastikan penjual berhak menjual</b>. Jika tanah warisan, semua ahli waris harus setuju. Jika penjual sudah menikah, umumnya perlu persetujuan pasangan.</li>
  </ul>`},
 {id:"biaya",title:"Hitung biaya transaksi",html:`
  <p>Selain harga properti, siapkan dana untuk pajak dan biaya resmi berikut.</p>
  <div class="table-wrap"><table class="facts guide-table"><thead><tr><th>Biaya</th><th>Ditanggung</th><th>Besaran umum</th></tr></thead><tbody>
   <tr><td>BPHTB</td><td>Pembeli</td><td>5% × (nilai transaksi − NPOPTKP daerah)</td></tr>
   <tr><td>PPh final pengalihan</td><td>Penjual</td><td>2,5% dari nilai transaksi</td></tr>
   <tr><td>Honor PPAT</td><td>Sesuai kesepakatan</td><td>Paling banyak 1% dari nilai transaksi</td></tr>
   <tr><td>PPN</td><td>Pembeli</td><td>Hanya untuk pembelian dari pengembang. Di 2026 ada insentif PPN ditanggung pemerintah</td></tr>
   <tr><td>Balik nama & pengecekan BPN</td><td>Pembeli</td><td>Biaya PNBP sesuai tarif resmi</td></tr>
  </tbody></table></div>
  <p class="hint">Tarif NPOPTKP berbeda tiap kabupaten/kota. Tanyakan angka pastinya ke PPAT sebelum transaksi.</p>`},
 {id:"proses",title:"Alur jual beli",html:`
  <ol class="flow">
   <li><b>Survei dan negosiasi</b><span>Lihat lokasi langsung, cek akses jalan, air, listrik, dan lingkungan sekitar.</span></li>
   <li><b>Tanda jadi</b><span>Bayar tanda jadi dengan kuitansi yang menyebut properti, harga, dan batas waktu pelunasan.</span></li>
   <li><b>Pengecekan sertifikat</b><span>Dilakukan PPAT di Kantor Pertanahan sebelum akta ditandatangani.</span></li>
   <li><b>PPJB</b><span>Perjanjian pengikatan jual beli dibuat bila pembayaran bertahap atau dokumen masih diproses.</span></li>
   <li><b>AJB di hadapan PPAT</b><span>Akta jual beli ditandatangani setelah pajak BPHTB dan PPh dibayar.</span></li>
   <li><b>Balik nama</b><span>PPAT mendaftarkan peralihan hak ke Kantor Pertanahan hingga sertifikat atas nama pembeli.</span></li>
  </ol>`},
 {id:"kpr",title:"Membeli dengan KPR",html:`
  <ul class="checks-list">
   <li><b>Uang muka</b> ditentukan bank dan kebijakan Bank Indonesia. Beberapa program memberi DP rendah untuk rumah pertama.</li>
   <li><b>Bunga tetap vs mengambang</b>: promo bunga tetap biasanya hanya beberapa tahun pertama. Tanyakan perkiraan bunga mengambang sesudahnya, karena itu yang menentukan cicilan jangka panjang.</li>
   <li><b>Cicilan sehat</b>: idealnya tidak lebih dari sekitar 30% penghasilan bulanan.</li>
   <li><b>Properti seken</b>: bank akan menilai (appraisal) properti. Nilai taksiran bisa lebih rendah dari harga jual, dan selisihnya menambah uang muka.</li>
  </ul>`},
 {id:"wna",title:"Pembeli warga negara asing",html:`
  <p>WNA tidak dapat memiliki tanah berstatus Hak Milik. Pilihan yang sah:</p>
  <ul class="checks-list">
   <li><b>Hak Pakai</b> atas rumah tapak atau unit apartemen untuk tempat tinggal, dengan batas harga minimum yang ditetapkan per daerah.</li>
   <li><b>Melalui PT PMA</b> dengan Hak Guna Bangunan untuk kegiatan usaha.</li>
   <li><b>Leasehold</b> (sewa jangka panjang) melalui akta notaris.</li>
  </ul>
  <p><b>Hindari skema pinjam nama (nominee)</b>, yaitu tanah atas nama WNI tetapi dibiayai dan dikuasai WNA. Perjanjian seperti ini tidak sah menurut hukum pertanahan Indonesia dan berisiko kehilangan properti.</p>`},
 {id:"satuan",title:"Satuan luas tanah",html:`
  <p><b>1 are = 100 m²</b> dan <b>1 hektare = 100 are = 10.000 m²</b>. Satuan are umum dipakai dalam jual beli tanah di Bali dan sebagian Jawa, termasuk untuk harga, misalnya "Rp 500 juta per are". Setiap listing tanah di Nusantara Property menampilkan luas dalam m² dan are.</p>`}
];

const FAQ_ID=[
 {group:"Untuk pembeli",items:[
  ["Apakah Nusantara Property menjual properti sendiri?","Tidak. Setiap listing dipasang oleh agen properti yang terdaftar. Anda berhubungan dan bertransaksi langsung dengan agen tersebut."],
  ["Bagaimana cara menanyakan sebuah listing?","Buka halaman listing, lalu ketuk Tanya via WhatsApp. Pesan berisi judul dan lokasi listing akan terisi otomatis ke WhatsApp agennya."],
  ["Kenapa sebagian listing bertuliskan \"Harga: tanya agen\"?","Agen memilih tidak menampilkan harga di website. Tanyakan harga terbaru langsung ke agennya."],
  ["Apa arti warna zona pada listing tanah?","Warna mengikuti kebiasaan peta tata ruang: merah muda untuk pariwisata, kuning untuk permukiman, hijau untuk pertanian, dan merah untuk perdagangan dan jasa. Selalu pastikan zonasi resmi ke dinas tata ruang setempat sebelum membeli."],
  ["Apakah listing di sini sudah pasti aman secara hukum?","Agen diverifikasi admin sebelum bisa memasang listing, tetapi pemeriksaan legalitas properti tetap menjadi tanggung jawab pembeli. Ikuti langkah di halaman Panduan dan gunakan PPAT/notaris."]
 ]},
 {group:"Untuk agen",items:[
  ["Bagaimana cara mendaftar sebagai agen?","Ketuk Daftar agen, isi data diri dan buat password, lalu konfirmasi email Anda. Setelah admin menyetujui akun Anda, profil Anda tayang dan Anda bisa memasang listing dari Dasbor."],
  ["Saya tidak menerima email konfirmasi.","Periksa folder Spam atau Promosi. Jika masih tidak ada setelah beberapa menit, hubungi admin lewat WhatsApp."],
  ["Saya lupa password.","Buka halaman Masuk, isi email Anda, lalu ketuk Lupa password. Tautan untuk membuat password baru akan dikirim ke email Anda."],
  ["Bisakah agen lain mengubah listing saya?","Tidak. Setiap listing hanya bisa diubah atau dihapus oleh agen pemiliknya dan admin."],
  ["Kenapa listing saya tidak tampil lagi?","Listing otomatis diturunkan bila tidak diperbarui selama 60 hari, supaya pembeli hanya melihat properti yang masih tersedia. Seminggu sebelumnya, peringatan muncul di Dasbor. Ketuk Tayangkan ulang di Dasbor, dan listing tampil lagi untuk 60 hari berikutnya."],
  ["Bagaimana menyembunyikan listing tanpa menghapusnya?","Edit listing, hilangkan centang Tayangkan listing ini di website, lalu simpan. Listing menjadi draf dan bisa ditayangkan lagi kapan saja."],
  ["Berapa foto yang bisa diunggah?","Maksimal 5 foto per listing. Foto pertama menjadi foto sampul, dan ukurannya otomatis dikecilkan agar website tetap cepat."]
 ]}
];

const NEWS_EN=[
  {date:"2026-12-17",tag:"Interest rates",title:"BI Rate rises to 6.25%, economist says mortgages are slowest to respond and floating-rate borrowers most affected",
   summary:"After the BI Rate rose 25 bps to 6.25% at the 15–16 December 2026 Board of Governors meeting, Paramadina University senior economist Wijayanto Samirin estimated a lag of about two to four months before lending rates adjust. In his view, about 40% of BI Rate increases were passed through to lending rates in 2025 and earlier years, while this year the share is about 20%. The article describes mortgages as the type of credit slowest to respond to BI Rate changes, and says floating-rate mortgage borrowers are most affected because their instalments can change as banks adjust rates. The size and timing of any adjustment depend on each bank's policy.",
   source:"Kontan",url:NEWS_ID[0].url},
  {date:"2026-12-16",tag:"Interest rates",title:"Bank Indonesia raises the BI Rate by 25 bps to 6.25% in December 2026",
   summary:"Bank Indonesia's Board of Governors meeting on 15–16 December 2026 raised the BI Rate by 25 bps to 6.25%, with the Deposit Facility rate at 5.50% and the Lending Facility rate at 7.00%. BI described the hike as a further step to strengthen the stability of the rupiah, which stood at Rp18,415 per US dollar on 15 December 2026, and as a pre-emptive step to keep 2027 inflation within the 2.5±1% target. CPI inflation in November 2026 was 3.01% (yoy), down from 3.23% the previous month. BI said its macroprudential policy will continue to be strengthened to increase credit and financing to the real sector.",
   source:"Bank Indonesia",url:NEWS_ID[1].url},
  {date:"2026-12-15",tag:"Subsidised housing",title:"FLPP mortgage realisation reaches 235,874 units as of 14 December 2026, 67.39% of target",
   summary:"BP Tapera Commissioner Heru Pudyo Nugroho said FLPP mortgage realisation reached 235,874 units, with financing of Rp29.4 trillion, as of 14 December 2026, or 67.39% of the 350,000-unit target. For subsidised flats, realisation stood at 42 units against a target of 200 units by year-end. A mass signing of 71,000 subsidised homes is scheduled for 23 December 2026 in Malang Regency, East Java, linked simultaneously with 37 provinces; the mass signing is still a plan.",
   source:"Bisnis.com",url:NEWS_ID[2].url},
  {date:"2026-12-11",tag:"Tax",title:"Surabaya waives PBB penalties until 31 December and offers a 5% BPHTB discount until 23 December 2026",
   summary:"Surabaya City Government is waiving late-payment penalties on land and building tax (PBB) for payments made from 1 to 31 December 2026, for taxpayers with arrears from 1994 to 2026, so residents pay only the principal. The city is also offering a 5% discount on land and building acquisition duty (BPHTB), valid from 10 to 23 December 2026 for all acquisition values (NPOP) and all acquisition types, except appointed buyers in an auction. According to Siti Miftachul Jannah, head of PBB and BPHTB at the Surabaya Regional Revenue Agency (Bapenda), the discount continues the previous month's programme. Sale-purchase and grant transactions still require a notary, while BPHTB on inheritance can be filed online without a notary if all paperwork is complete.",
   source:"ANTARA",url:NEWS_ID[3].url},
  {date:"2026-12-08",tag:"Subsidised housing",title:"FLPP subsidised housing disbursement reaches 230,310 units as of 7 December 2026",
   summary:"Minister of Housing and Settlement Areas (PKP) Maruarar Sirait said nationwide subsidised housing disbursement through FLPP reached 230,310 units, with financing of Rp28.7 trillion, as of 7 December 2026, up from about 218,000 units as of 1 December 2026. Kontan noted the previous record of about 228,000 units was set in 2023. Central Java recorded 20,925 units worth Rp2.5 trillion. A mass mortgage signing for subsidised homes, targeting 71,000 units across various regions, is scheduled for 23 December 2026 and centred in Malang, East Java; the mass signing is still a plan.",
   source:"Kontan",url:NEWS_ID[4].url},
  {date:"2026-12-07",tag:"Housing programme",title:"BP Tapera: FLPP mortgages open to workers without fixed salaries, 2027 quota planned at 350,000 units",
   summary:"BP Tapera Commissioner Heru Pudyo Nugroho said FLPP mortgages now also reach low-income people without fixed salaries. As an example scheme, a home priced at about Rp166 million can be bought with a 1% down payment and a fixed 5% interest rate, with a tenor of up to 40 years; instalments are about Rp1.85 million per month for a 20-year tenor and about Rp768 thousand for a 40-year tenor. Other benefits include Rp4 million in down-payment assistance, a BPHTB exemption, eased PBG and VAT treatment under programme rules, and life and fire insurance. Obstacles mentioned include credit records, such as online-loan and paylater arrears, and land permits in Protected Rice Fields (LSD). The 2027 national FLPP quota is planned to remain at 350,000 units; as of 2 December 2026, realisation stood at 222,370 units worth Rp27.7 trillion.",
   source:"ANTARA",url:NEWS_ID[5].url},
  {date:"2026-12-03",tag:"Infrastructure",title:"President Prabowo announces plans for five new smart cities worth up to US$50 billion",
   summary:"President Prabowo Subianto announced plans to build five new smart cities with total investment of up to US$50 billion at the New Asia Forum 2026 in Nusa Dua, Bali, on 3 December 2026. Each city is planned to have 100,000 to 300,000 affordable housing units in mixed-use areas for middle- to upper-income residents. Groundbreaking for the first three cities is targeted to begin in March 2027, in Subang and Walini (West Java) and Batang (Central Java). These are still government plans and targets, and the other two locations have not been named.",
   source:"Cabinet Secretariat",url:NEWS_ID[6].url},
  {date:"2026-12-03",tag:"Housing programme",title:"Home Affairs Ministry: 9.29 million households do not own a home, building permits issued for 466,776 units",
   summary:"At the Bangda Housing Expo 2026 held by the Ministry of Home Affairs in Jakarta, data from the March 2026 National Socioeconomic Survey (Susenas) were presented: 9.29 million households (12.39%) do not own a home, and 18.01 million households (24.03%) have habitability problems with their home. As of 19 November 2026, building approvals (PBG) had been issued for 466,776 housing units, made up of 171,346 units for low-income households (MBR) and 295,430 non-MBR units. Regional budget (APBD) support for the 3 Million Homes Programme in 2026 totals Rp12.70 trillion. Support for MBR includes FLPP mortgages, down-payment assistance (SBUM), VAT incentives, a BPHTB exemption and an exemption from PBG fees.",
   source:"ANTARA",url:NEWS_ID[7].url},
  {date:"2026-11-26",tag:"Interest rates",title:"Bank Mandiri raises mortgage rates for selected customers as mortgage growth slows to 4.28%",
   summary:"According to an announcement on its official website, Bank Mandiri raised rates on mortgages and multipurpose loans by 50 bps for selected customers who had not received a 10 bps increase in 2026, and by 40 bps for borrowers who had. Bank Indonesia's money supply analysis report recorded mortgage growth of only 4.28% (yoy) through October 2026, slowing from 4.34% the previous month. The BI Rate has risen 125 bps to 6% over 2026. Banking analyst Paul Sutaryono said benchmark rate changes usually pass through to lending rates within 3–6 months, while Bank Ina Perdana President Director Henry Koenaifi said mortgage rates are hard to raise because competition is intense.",
   source:"Kontan",url:NEWS_ID[8].url},
  {date:"2026-11-23",tag:"Housing programme",title:"Housing minister: 3 Million Homes Programme reaches 1,161,024 units as of 15 November 2026",
   summary:"Minister of Housing and Settlement Areas (PKP) Maruarar Sirait reported that the 3 Million Homes Programme reached 1,161,024 units in 2026 as of 15 November 2026, made up of 551,904 newly built units and 609,120 renovated units. The 2025 total was 852,410 units, bringing the total since 2025 to 2,013,434 units. The report was given at a working meeting with the House Legislation Body (Baleg) on drafting the Housing and Settlement Areas Bill in Jakarta on 23 November 2026. Maruarar estimated the total could reach 1.3 million units by the end of the year; this figure is still an estimate.",
   source:"Kontan",url:NEWS_ID[9].url},
  {date:"2026-11-22",tag:"Credit",title:"BI Rate hike seen as a potential strain on mortgage quality, especially floating rates",
   summary:"Permata Bank Chief Economist Josua Pardede said the NPL ratio for landed-house mortgages rose from 3.05% at the end of 2025 to 3.32% in September 2026. In his view, the impact of the BI Rate rise to 6% will not be seen immediately because most mortgages have a fixed-rate period, and pressure could be felt by floating-rate borrowers. Bank BTN recorded subsidised mortgage disbursement of Rp20.74 trillion as of September 2026, down 12% (yoy), with an NPL of 1.3%, while non-subsidised mortgages reached Rp8.59 trillion, up 1.7%, with an NPL of 5.1%. BCA recorded outstanding mortgages of Rp143.7 trillion.",
   source:"Kontan",url:NEWS_ID[10].url},
  {date:"2026-11-19",tag:"Interest rates",title:"BI Rate rises to 6%, analysts say mortgage rates will not rise immediately",
   summary:"After the BI Rate rose 25 bps to 6% at the 17–18 November 2026 Board of Governors meeting, banking analyst Paul Sutaryono said mortgage rate increases will not happen instantly, with a lag of about 3–6 months as banks recalculate their cost of funds. BCA Chief Economist David Sumual said mortgage rates might not rise at all because of competition between banks, except for floating rates. Banking analyst Arianto Muditomo advised floating-rate borrowers to check the rate review schedule in their loan agreement, as adjustments can take place on that schedule.",
   source:"detik",url:NEWS_ID[11].url}
];
const GUIDE_EN=[
 {id:"sertifikat",title:"Know the types of land title",html:`
  <p>The title type decides who may own the property, for how long, and how easily it can be resold or used as bank collateral.</p>
  <dl class="terms">
   <dt>SHM (Hak Milik, freehold)</dt><dd>The strongest, full ownership right with no time limit. Only Indonesian citizens and certain entities may hold it.</dd>
   <dt>SHGB (Hak Guna Bangunan, right to build)</dt><dd>The right to build on and own buildings on land for a set term, common for developer housing and companies. The term can be extended and renewed. For Indonesian homeowners, SHGB can usually be upgraded to SHM.</dd>
   <dt>Hak Pakai (right of use)</dt><dd>A right to use land for a set term. This is the title foreigners can hold for a residence, under certain conditions.</dd>
   <dt>SHM Sarusun (strata title)</dt><dd>Ownership certificate for an apartment unit, including a share of the common areas and land.</dd>
   <dt>Girik, Petok D, letter C</dt><dd>Not certificates, but proof of tax payment on customary land. They must be registered at the Land Office before they can be safely sold or mortgaged.</dd>
   <dt>Leasehold</dt><dd>A long-term lease recorded in a notarial deed, common in Bali. The buyer holds the lease for the agreed term, not ownership of the land.</dd>
  </dl>`},
 {id:"cek-legalitas",title:"Check the paperwork before you pay",html:`
  <ul class="checks-list">
   <li><b>Check the certificate at the Land Office (BPN)</b> through a PPAT/notary. This confirms the certificate is genuine, the holder's name matches, and it is not blocked, seized or mortgaged.</li>
   <li><b>Match the physical land</b>: size, boundaries and position on site must match the certificate plan. Ask for a re-survey if in doubt.</li>
   <li><b>Check the spatial zoning</b> (RTRW/RDTR) on the ATR/BPN GISTARU website or with the local planning office, so your intended use fits, for example residential, tourism or commercial.</li>
   <li><b>Make sure land tax (PBB) is paid</b> up to the current year. Ask for the SPPT and payment receipts.</li>
   <li><b>For buildings</b>, ask for the PBG (building approval, which replaced the IMB) and the SLF if available.</li>
   <li><b>Make sure the seller is entitled to sell</b>. For inherited land, all heirs must agree. If the seller is married, the spouse's consent is usually required.</li>
  </ul>`},
 {id:"biaya",title:"Budget for transaction costs",html:`
  <p>On top of the price, set aside funds for these taxes and official fees.</p>
  <div class="table-wrap"><table class="facts guide-table"><thead><tr><th>Cost</th><th>Paid by</th><th>Typical amount</th></tr></thead><tbody>
   <tr><td>BPHTB (acquisition duty)</td><td>Buyer</td><td>5% × (transaction value − local NPOPTKP allowance)</td></tr>
   <tr><td>Final income tax on transfer</td><td>Seller</td><td>2.5% of the transaction value</td></tr>
   <tr><td>PPAT fee</td><td>As agreed</td><td>At most 1% of the transaction value</td></tr>
   <tr><td>VAT</td><td>Buyer</td><td>Only for purchases from developers. A government VAT incentive applies in 2026</td></tr>
   <tr><td>Title transfer & BPN check</td><td>Buyer</td><td>Official PNBP fees</td></tr>
  </tbody></table></div>
  <p class="hint">The NPOPTKP allowance differs by regency/city. Ask your PPAT for the exact figures before the transaction.</p>`},
 {id:"proses",title:"How a sale works",html:`
  <ol class="flow">
   <li><b>Site visit and negotiation</b><span>See the site in person and check road access, water, electricity and the surroundings.</span></li>
   <li><b>Booking deposit</b><span>Pay the deposit against a receipt stating the property, price and settlement deadline.</span></li>
   <li><b>Certificate check</b><span>Done by the PPAT at the Land Office before any deed is signed.</span></li>
   <li><b>PPJB</b><span>A conditional sale agreement, used when paying in stages or while documents are still being processed.</span></li>
   <li><b>AJB before a PPAT</b><span>The deed of sale is signed after BPHTB and the seller's income tax are paid.</span></li>
   <li><b>Title transfer</b><span>The PPAT registers the transfer at the Land Office until the certificate is in the buyer's name.</span></li>
  </ol>`},
 {id:"kpr",title:"Buying with a mortgage (KPR)",html:`
  <ul class="checks-list">
   <li><b>Down payment</b> is set by the bank and Bank Indonesia policy. Some programmes offer low down payments for first homes.</li>
   <li><b>Fixed vs floating rate</b>: fixed-rate promotions usually last only the first few years. Ask for the expected floating rate afterwards, because that sets your long-term instalment.</li>
   <li><b>Healthy instalment</b>: ideally no more than about 30% of monthly income.</li>
   <li><b>Resale property</b>: the bank will appraise it. The valuation can be lower than the price, and the gap adds to your down payment.</li>
  </ul>`},
 {id:"wna",title:"Foreign buyers",html:`
  <p>Foreigners cannot hold land under freehold (Hak Milik). The legal options are:</p>
  <ul class="checks-list">
   <li><b>Hak Pakai</b> (right of use) on a landed house or apartment unit as a residence, subject to a minimum price set per region.</li>
   <li><b>Through a PT PMA</b> (foreign-owned company) holding HGB for business use.</li>
   <li><b>Leasehold</b> (long-term lease) through a notarial deed.</li>
  </ul>
  <p><b>Avoid nominee arrangements</b>, where land is in an Indonesian's name but paid for and controlled by a foreigner. Such agreements are not valid under Indonesian land law and put the property at risk.</p>`},
 {id:"satuan",title:"Land area units",html:`
  <p><b>1 are = 100 m²</b> and <b>1 hectare = 100 are = 10,000 m²</b>. The are is widely used for land deals in Bali and parts of Java, including for prices, for example "Rp 500 million per are". Every land listing on Nusantara Property shows size in m² and are.</p>`}
];
const FAQ_EN=[
 {group:"For buyers",items:[
  ["Does Nusantara Property sell property itself?","No. Every listing is posted by a registered property agent. You deal and transact directly with that agent."],
  ["How do I ask about a listing?","Open the listing page and tap Ask on WhatsApp. A message with the listing title and location is filled in automatically to the agent's WhatsApp."],
  ["Why do some listings say \"Price on request\"?","The agent chose not to show the price on the website. Ask the agent for the latest price."],
  ["What do the zone colours on land listings mean?","The colours follow spatial planning maps: pink for tourism, yellow for residential, green for agricultural and red for trade and services. Always confirm the official zoning with the local planning office before buying."],
  ["Are the listings here guaranteed to be legally sound?","Agents are verified by an admin before they can post, but checking a property's legal status remains the buyer's responsibility. Follow the steps in our Guide and use a PPAT/notary."]
 ]},
 {group:"For agents",items:[
  ["How do I sign up as an agent?","Tap Agent sign-up, fill in your details and create a password, then confirm your email. Once an admin approves your account, your profile goes live and you can post listings from the Dashboard."],
  ["I didn't receive the confirmation email.","Check your Spam or Promotions folder. If it still hasn't arrived after a few minutes, contact the admin on WhatsApp."],
  ["I forgot my password.","Open the Sign in page, enter your email and tap Forgot password. A link to set a new password will be sent to your email."],
  ["Can other agents change my listings?","No. Each listing can only be edited or deleted by its own agent and the admin."],
  ["Why is my listing no longer showing?","Listings are taken down automatically if not updated for 60 days, so buyers only see properties that are still available. A warning appears on your Dashboard a week before. Tap Republish on the Dashboard and the listing shows again for the next 60 days."],
  ["How do I hide a listing without deleting it?","Edit the listing, untick Publish this listing on the website, and save. It becomes a draft you can publish again at any time."],
  ["How many photos can I upload?","Up to 5 photos per listing. The first photo is the cover, and photos are resized automatically to keep the website fast."]
 ]}
];
const EN=()=>!!(window.NP_I18N&&NP_I18N.lang==="en");
const NEWS=new Proxy([],{get:(_,k)=>{const a=EN()?NEWS_EN:NEWS_ID;const v=a[k];return typeof v==="function"?v.bind(a):v}});

const IC={
 search:'<path d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM21 21l-4.5-4.5"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 check:'<path d="M5 12l4 4 10-10"/>'
};
const svg=k=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const fmtDate=d=>new Date(d+"T00:00:00").toLocaleDateString(EN()?'en-GB':'id-ID',{day:"numeric",month:"long",year:"numeric"});

function newsCard(n){
  return `<article class="news-card">
    <div class="news-meta"><span class="pill pill-approved">${n.tag}</span><time datetime="${n.date}">${fmtDate(n.date)}</time></div>
    <h3>${n.title}</h3><p>${n.summary}</p>
    <a class="news-src" href="${n.url}" target="_blank" rel="noopener">${EN()?"Read on":"Baca di"} ${n.source} ↗</a></article>`;
}

const LEGAL_DATE="2026-11-09";
const PRIVACY_ID=[
 ["Ringkasan","Nusantara Property adalah platform listing properti. Kami hanya mengumpulkan data yang diperlukan agar agen bisa menayangkan listing dan pembeli bisa menghubungi agen. Kami tidak menjual data pribadi kepada siapa pun. Kebijakan ini disusun dengan memperhatikan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi."],
 ["Data yang kami kumpulkan",`<ul><li><b>Dari agen:</b> nama, nama kantor/agensi, nomor WhatsApp, email, provinsi dan kota, area kerja, jenis properti yang dipasarkan, nomor anggota AREBI (bila diisi), profil singkat, foto profil, serta isi listing (judul, lokasi, luas, harga, deskripsi, foto, dan link Google Maps).</li><li><b>Dari pengunjung:</b> kami tidak meminta data pribadi. Kami hanya menghitung secara anonim berapa kali sebuah iklan dilihat dan berapa kali tombol WhatsApp di iklan tersebut diketuk, tanpa menyimpan identitas pengunjung.</li><li><b>Di perangkat Anda:</b> pilihan bahasa, isian form yang belum tersimpan, dan penanda iklan yang sudah dilihat disimpan di browser Anda sendiri, bukan di server kami.</li></ul>`],
 ["Untuk apa data digunakan",`<ul><li>Menampilkan listing dan profil agen kepada pembeli di website.</li><li>Menghubungkan pembeli dengan agen lewat WhatsApp.</li><li>Mempromosikan listing di akun media sosial resmi Nusantara Property (misalnya Instagram), lengkap dengan nama dan link WhatsApp agen.</li><li>Mengirim email layanan kepada agen, misalnya pengingat listing yang akan turun dan konfirmasi akun.</li><li>Meninjau pendaftaran agen dan menjaga kualitas listing.</li></ul>`],
 ["Data yang tampil untuk publik","Nama agen, kantor, area kerja, profil, foto, dan seluruh isi listing yang ditayangkan bersifat publik dan bisa dilihat siapa saja. Nomor WhatsApp agen dipakai untuk tombol hubungi agen. Email agen tidak ditampilkan kepada publik."],
 ["Penyimpanan dan pihak ketiga",`Data disimpan di layanan database Supabase. Email layanan dikirim melalui Resend. Website di-host di GitHub Pages. Listing yang dipromosikan diunggah ke Instagram milik Meta. Masing-masing layanan memiliki kebijakan privasinya sendiri. Kami tidak membagikan data pribadi kepada pihak lain di luar keperluan tersebut, kecuali diwajibkan oleh hukum.`],
 ["Berapa lama data disimpan",`<ul><li>Listing yang tidak diperbarui 60 hari diturunkan dari tampilan publik.</li><li>Listing yang ditandai terjual atau tersewa dihapus permanen 7 hari setelah ditandai, beserta fotonya.</li><li>Data akun agen disimpan selama akun aktif dan dihapus bila agen meminta penghapusan akun.</li></ul>`],
 ["Hak Anda","Sebagai pemilik data, Anda berhak meminta salinan data Anda, memperbaiki data yang keliru, menarik persetujuan, dan meminta data serta akun Anda dihapus. Sebagian besar data bisa Anda ubah sendiri lewat dasbor agen. Untuk permintaan lain, hubungi admin lewat WhatsApp."],
 ["Keamanan","Akses ke data dibatasi: setiap agen hanya bisa mengubah listing miliknya sendiri, dan hanya admin yang bisa mengelola seluruh data. Meski demikian, tidak ada sistem yang sepenuhnya kebal. Bila terjadi kebocoran data yang berdampak pada Anda, kami akan memberi tahu sesuai ketentuan yang berlaku."],
 ["Perubahan kebijakan","Kebijakan ini dapat diperbarui sewaktu-waktu. Tanggal berlaku terbaru selalu tercantum di halaman ini."]
];
const PRIVACY_EN=[
 ["Summary","Nusantara Property is a property listing platform. We only collect the data needed for agents to publish listings and for buyers to contact agents. We never sell personal data. This policy was written with reference to Indonesia's Personal Data Protection Law (Law No. 27 of 2022)."],
 ["Data we collect",`<ul><li><b>From agents:</b> name, office/agency, WhatsApp number, email, province and city, working area, property types, AREBI membership number (if provided), short bio, profile photo, and listing content (title, location, size, price, description, photos and Google Maps link).</li><li><b>From visitors:</b> we do not ask for personal data. We only count, anonymously, how many times a listing is viewed and how many times its WhatsApp button is tapped, without storing who the visitor is.</li><li><b>On your device:</b> your language choice, unsaved form drafts and a marker of listings you have viewed are kept in your own browser, not on our servers.</li></ul>`],
 ["How we use data",`<ul><li>To show listings and agent profiles to buyers on the website.</li><li>To connect buyers with agents on WhatsApp.</li><li>To promote listings on Nusantara Property's official social media accounts (such as Instagram), including the agent's name and WhatsApp link.</li><li>To send service emails to agents, such as reminders before a listing expires and account confirmations.</li><li>To review agent registrations and keep listing quality high.</li></ul>`],
 ["What is public","Agent names, offices, working areas, bios, photos and all published listing content are public. Agents' WhatsApp numbers power the contact buttons. Agents' email addresses are never shown publicly."],
 ["Storage and third parties","Data is stored with the Supabase database service. Service emails are sent through Resend. The website is hosted on GitHub Pages. Promoted listings are uploaded to Instagram, owned by Meta. Each service has its own privacy policy. We do not share personal data with anyone else, except where required by law."],
 ["How long we keep data",`<ul><li>Listings not updated for 60 days are removed from public view.</li><li>Listings marked sold or rented are permanently deleted 7 days later, with their photos.</li><li>Agent account data is kept while the account is active and deleted when the agent asks for the account to be removed.</li></ul>`],
 ["Your rights","As the data owner you may request a copy of your data, correct inaccurate data, withdraw consent, and ask for your data and account to be deleted. Most data can be changed yourself in the agent dashboard. For anything else, contact the admin on WhatsApp."],
 ["Security","Access is restricted: each agent can only change their own listings, and only the admin can manage all data. No system is completely immune, however. If a data breach affects you, we will notify you as required by law."],
 ["Changes","This policy may be updated from time to time. The latest effective date is always shown on this page."]
];
const TERMS_ID=[
 ["Tentang layanan ini","Nusantara Property (nusantara.properties) adalah platform tempat agen properti menayangkan listing dan pembeli menghubungi agen secara langsung. Nusantara Property bukan pihak dalam transaksi jual beli atau sewa, dan tidak menerima pembayaran untuk properti yang ditayangkan agen. Dengan menggunakan website ini, Anda menyetujui syarat berikut."],
 ["Kewajiban agen",`<ul><li>Hanya memasang properti yang diterima langsung dari pemiliknya (Direct Owner), dengan izin pemilik untuk memasarkannya.</li><li>Tidak memasang listing titipan dari makelar lain, termasuk DKO, dan tidak menyalin iklan, foto, atau deskripsi milik orang lain.</li><li>Memastikan harga, luas, sertifikat, zonasi, dan lokasi sesuai keadaan sebenarnya, serta segera memperbarui atau menandai terjual bila keadaan berubah.</li><li>Memiliki hak atas foto dan materi yang diunggah.</li><li>Bertanggung jawab penuh atas isi listingnya dan atas komunikasi serta transaksi dengan pembeli.</li></ul>`],
 ["Izin penggunaan materi","Dengan mengunggah listing, agen memberi Nusantara Property izin untuk menampilkan, memberi watermark, mengubah ukuran, dan mempromosikan listing tersebut di website dan media sosial resmi Nusantara Property selama listing tayang. Hak cipta atas foto tetap milik pemiliknya."],
 ["Peninjauan dan penurunan listing","Akun agen ditinjau admin sebelum tayang. Admin berhak menolak pendaftaran, menurunkan atau menghapus listing yang tidak sesuai syarat ini, dan menonaktifkan akun yang melanggar. Listing yang tidak diperbarui 60 hari turun otomatis, dan listing yang ditandai terjual atau tersewa dihapus permanen 7 hari kemudian."],
 ["Untuk pembeli dan penyewa",`<ul><li>Informasi listing berasal dari masing-masing agen. Nusantara Property tidak menjamin kebenaran, kelengkapan, atau ketersediaan setiap properti.</li><li>Sebelum membayar apa pun, periksa sendiri legalitas properti: cek sertifikat di Kantor Pertanahan (BPN), tata ruang, dan identitas pemilik, serta lakukan transaksi melalui PPAT atau notaris.</li><li>Isi website, termasuk Panduan dan Berita, adalah informasi umum, bukan nasihat hukum, pajak, atau investasi.</li></ul>`],
 ["Larangan","Dilarang memasang informasi palsu atau menyesatkan, properti yang bukan hak untuk dipasarkan, konten yang melanggar hukum atau hak orang lain, serta menggunakan website untuk penipuan, spam, atau mengambil data secara massal."],
 ["Batas tanggung jawab","Sejauh diizinkan hukum, Nusantara Property tidak bertanggung jawab atas kerugian yang timbul dari isi listing, dari transaksi antara pembeli dan agen, atau dari gangguan layanan. Sengketa mengenai properti diselesaikan langsung antara pihak-pihak yang bertransaksi."],
 ["Laporan","Bila Anda menemukan listing yang keliru, disalin, atau mencurigakan, gunakan tombol Laporkan listing ini di halaman iklan atau hubungi admin lewat WhatsApp."],
 ["Hukum yang berlaku dan perubahan","Syarat ini tunduk pada hukum Republik Indonesia. Syarat dapat diperbarui sewaktu-waktu, dan tanggal berlaku terbaru selalu tercantum di halaman ini."]
];
const TERMS_EN=[
 ["About this service","Nusantara Property (nusantara.properties) is a platform where property agents publish listings and buyers contact agents directly. Nusantara Property is not a party to any sale or rental and does not take payments for properties listed by agents. By using this website you agree to the terms below."],
 ["Agent obligations",`<ul><li>Only list properties received directly from their owner (Direct Owner), with the owner's permission to market them.</li><li>Do not list properties passed on by other brokers, including DKO, and do not copy other people's ads, photos or descriptions.</li><li>Make sure price, size, land title, zoning and location are accurate, and update or mark the listing sold as soon as anything changes.</li><li>Hold the rights to the photos and material you upload.</li><li>Take full responsibility for your listing content and for your communication and transactions with buyers.</li></ul>`],
 ["Licence to use material","By uploading a listing, the agent allows Nusantara Property to display, watermark, resize and promote it on the website and on Nusantara Property's official social media while the listing is live. Copyright in the photos stays with its owner."],
 ["Review and removal","Agent accounts are reviewed by the admin before going live. The admin may refuse a registration, take down or delete listings that break these terms, and deactivate accounts that violate them. Listings not updated for 60 days are removed automatically, and listings marked sold or rented are permanently deleted 7 days later."],
 ["For buyers and tenants",`<ul><li>Listing information comes from each agent. Nusantara Property does not guarantee that any listing is accurate, complete or still available.</li><li>Before paying anything, check the property's legal status yourself: verify the certificate at the land office (BPN), the zoning and the owner's identity, and complete the transaction through a PPAT or notary.</li><li>Website content, including the Guide and News, is general information, not legal, tax or investment advice.</li></ul>`],
 ["Prohibited use","Do not post false or misleading information, properties you have no right to market, content that breaks the law or other people's rights, and do not use the website for fraud, spam or bulk data scraping."],
 ["Limitation of liability","To the extent permitted by law, Nusantara Property is not liable for losses arising from listing content, from transactions between buyers and agents, or from service interruptions. Disputes about a property are settled directly between the parties to the transaction."],
 ["Reports","If you find a listing that is wrong, copied or suspicious, use the Report this listing link on the listing page or contact the admin on WhatsApp."],
 ["Governing law and changes","These terms are governed by the laws of the Republic of Indonesia. They may be updated from time to time, and the latest effective date is always shown on this page."]
];
function legalPage(e,label,title,lead,secs,site){
 const d=new Date(LEGAL_DATE+"T00:00:00").toLocaleDateString(e?'en-GB':'id-ID',{day:"numeric",month:"long",year:"numeric"});
 return `<div class="wrap page narrow-page" data-noi18n>${head(label,title,lead)}
  <p class="legal-date">${e?"Effective date":"Berlaku sejak"}: ${d}</p>
  <div class="prose legal">${secs.map(([h,b],i)=>`<section><h2>${i+1}. ${h}</h2>${b.startsWith("<")?b:`<p>${b}</p>`}</section>`).join("")}
   <section><h2>${e?"Contact":"Kontak"}</h2><p>${e?"Questions about this page? Message the admin on WhatsApp.":"Ada pertanyaan tentang halaman ini? Hubungi admin lewat WhatsApp."}</p>
   <a class="btn btn-wa" href="https://wa.me/62${site.adminPhone.replace(/^0/,"")}" target="_blank" rel="noopener">WhatsApp admin</a></section></div></div>`;
}

const AGENT_ID=[
 ["mulai","Selamat datang",`<p>Nusantara Property adalah platform listing properti untuk agen di seluruh Indonesia. Pembeli melihat listing Anda dan menghubungi Anda langsung lewat WhatsApp, tanpa perantara tambahan.</p>
  <ul><li><b>Halaman listing dan profil agen sendiri</b>, lengkap dengan tombol WhatsApp ke nomor Anda.</li><li><b>Tampil di Google</b>: setiap listing punya halaman sendiri, dalam bahasa Indonesia dan Inggris.</li><li><b>Promosi di Instagram @nusantara.properties</b>, dengan nama dan link WhatsApp Anda di caption.</li><li><b>Statistik</b>: berapa kali listing dilihat dan berapa kali tombol WhatsApp diketuk.</li><li><b>Pengingat otomatis</b> lewat email sebelum listing turun.</li><li><b>Watermark otomatis</b> di setiap foto, sehingga lebih sulit disalin pihak lain.</li></ul>`],
 ["daftar","Cara mendaftar",`<p>Pendaftaran butuh sekitar 5 menit, lalu akun Anda ditinjau admin sebelum bisa memasang listing.</p>
  <ol><li>Buka menu ☰ lalu pilih <b>Daftar sebagai agen</b>.</li><li>Isi email, password (minimal 8 karakter), nama lengkap, kantor atau agensi (kosongkan bila independen), nomor WhatsApp aktif, provinsi, kota, dan area spesialis.</li><li>Centang jenis properti yang Anda pasarkan, isi profil singkat, lalu centang persetujuan Syarat &amp; Ketentuan.</li><li>Ketuk <b>Buat akun</b>, lalu klik tautan konfirmasi di email Anda. Cek folder Spam bila tidak ada di kotak masuk.</li><li>Tunggu persetujuan admin. Anda akan menerima email saat akun disetujui.</li></ol>
  <p>Tips: pasang aplikasinya di HP. Di Chrome, ketuk ⋮ lalu <b>Install aplikasi</b>. Di iPhone, buka di Safari, ketuk <b>Bagikan</b>, lalu <b>Tambahkan ke Layar Utama</b>.</p>`],
 ["aturan","Aturan listing: Direct Owner",`<p>Setiap listing harus bisa dipertanggungjawabkan kepada pembeli. Karena itu:</p>
  <ul><li><b>Hanya pasang properti yang Anda terima langsung dari pemiliknya</b> (Direct Owner), dengan izin pemilik untuk memasarkannya.</li><li><b>Jangan pasang listing titipan dari makelar lain</b>, termasuk DKO, dan jangan menyalin iklan, foto, atau deskripsi dari situs lain.</li><li><b>Pastikan harga, luas, sertifikat, zonasi, dan lokasi sesuai keadaan sebenarnya.</b></li><li><b>Segera perbarui atau tandai terjual</b> bila harga atau ketersediaan berubah.</li></ul>
  <p>Saat menyimpan listing, Anda wajib mencentang pernyataan Direct Owner. Pengunjung bisa melaporkan listing yang keliru, dan listing yang tidak sesuai akan diturunkan admin.</p>`],
 ["pasang","Cara memasang listing",`<ol><li>Masuk ke <b>Dasbor agen</b>, lalu ketuk <b>Tambah listing</b>.</li><li>Isi judul, jenis, dan status (dijual atau disewakan).</li><li>Isi lokasi: provinsi, kota atau kabupaten, dan kecamatan atau nama perumahan.</li><li>Isi luas tanah, serta luas bangunan, kamar tidur, dan kamar mandi untuk bangunan.</li><li>Pilih sertifikat dan zonasi. Tulis hadap dengan bebas, misalnya "Timur" atau "Hook Timur &amp; Selatan".</li><li>Isi harga (otomatis bertitik) dan pilih satuannya: <b>Total</b>, <b>Per are</b>, <b>Per m²</b>, <b>Per tahun (sewa)</b>, atau <b>Per are per tahun (sewa tanah)</b>.</li><li>Untuk tanah, tempel link Google Maps: buka lokasi di Google Maps, ketuk Bagikan, lalu salin link.</li><li>Tulis deskripsi: akses dan lebar jalan, view, fasilitas sekitar, dan jarak ke tempat penting.</li><li>Unggah maksimal 5 foto lewat <b>Galeri / kamera HP</b> atau <b>Google Drive / file</b>. Foto pertama menjadi sampul.</li><li>Centang pernyataan Direct Owner, lalu ketuk <b>Simpan listing</b>.</li></ol>
  <p>Isian yang belum tersimpan otomatis dipulihkan bila aplikasi tertutup di tengah jalan.</p>`],
 ["tips","Tips listing yang cepat dilirik",`<ul><li><b>Foto sampul</b>: paling menarik, terang, dan mendatar. Ambil pagi atau sore hari.</li><li><b>Urutan foto</b>: sampul, akses jalan, keseluruhan lahan atau bangunan, lalu view atau detail.</li><li><b>Judul</b>: jenis, luas, lokasi, dan satu keunggulan. Contoh: "Tanah 4,3 are di Ungasan dekat Pantai Melasti".</li><li><b>Harga</b>: cantumkan harga yang jelas. Listing tanpa harga lebih jarang dihubungi.</li><li><b>Deskripsi</b>: fakta yang ditanyakan pembeli di lapangan, seperti lebar jalan, sertifikat, zonasi, dan jarak ke pantai atau jalan utama.</li></ul>`],
 ["kelola","Mengelola listing",`<p>Listing yang tidak diperbarui selama 60 hari otomatis turun dari website.</p>
  <ul><li><b>7 hari dan 1 hari sebelumnya</b> Anda menerima email pengingat. Ketuk <b>Tayangkan ulang</b> bila properti masih tersedia.</li><li><b>Sudah laku atau tersewa?</b> Ketuk <b>Tandai terjual</b> atau <b>Tandai tersewa</b>. Listing hilang dari pencarian dan dihapus permanen 7 hari kemudian. Dalam 7 hari itu Anda masih bisa menekan <b>Batalkan terjual</b>.</li><li><b>Statistik</b>: di dasbor terlihat berapa kali listing dilihat dan berapa kali tombol WhatsApp diketuk. Banyak dilihat tapi jarang dihubungi biasanya berarti harga, foto, atau judul perlu diperbaiki.</li></ul>`],
 ["promosi","Promosi dan berbagi",`<ul><li><b>Instagram @nusantara.properties</b>: listing yang tayang diposting sebagai carousel, dengan nama dan link WhatsApp Anda di caption.</li><li><b>Bagikan dan Salin link</b> di halaman listing. Link ini menampilkan foto, judul, dan harga saat ditempel di WhatsApp.</li><li><b>Download brosur PDF</b> untuk dikirim ke calon pembeli.</li></ul>`],
 ["faq","Pertanyaan umum",`<p><b>Bisakah agen lain mengubah listing saya?</b> Tidak. Hanya Anda dan admin yang bisa mengedit atau menghapusnya.</p><p><b>Apakah email saya terlihat publik?</b> Tidak. Pembeli hanya melihat nama, kantor, profil, dan tombol WhatsApp Anda.</p><p><b>Lupa password?</b> Di halaman Masuk agen, ketuk <b>Lupa password</b>.</p><p><b>Menghapus akun?</b> Hubungi admin lewat WhatsApp.</p>`]
];
const AGENT_EN=[
 ["mulai","Welcome",`<p>Nusantara Property is a property listing platform for agents across Indonesia. Buyers see your listings and contact you directly on WhatsApp, with no extra middleman.</p>
  <ul><li><b>Your own listing pages and agent profile</b>, with a WhatsApp button to your number.</li><li><b>Found on Google</b>: every listing has its own page, in Indonesian and English.</li><li><b>Promoted on Instagram @nusantara.properties</b>, with your name and WhatsApp link in the caption.</li><li><b>Statistics</b>: how many times a listing is viewed and how many times its WhatsApp button is tapped.</li><li><b>Automatic email reminders</b> before a listing expires.</li><li><b>Automatic watermark</b> on every photo, so it is harder to copy.</li></ul>`],
 ["daftar","How to register",`<p>Registration takes about 5 minutes; the admin then reviews your account before you can post listings.</p>
  <ol><li>Open the ☰ menu and choose <b>Join as an agent</b>.</li><li>Enter your email, a password (at least 8 characters), full name, office or agency (leave blank if independent), active WhatsApp number, province, city and specialist areas.</li><li>Tick the property types you market, write a short bio, and accept the Terms of use.</li><li>Tap <b>Create account</b>, then click the confirmation link in your email. Check Spam if it isn't in your inbox.</li><li>Wait for admin approval. You'll get an email when your account is approved.</li></ol>
  <p>Tip: install the app on your phone. In Chrome tap ⋮ then <b>Install app</b>. On iPhone, open it in Safari, tap <b>Share</b>, then <b>Add to Home Screen</b>.</p>`],
 ["aturan","Listing rule: Direct Owner",`<p>Every listing must be one we can stand behind for buyers. So:</p>
  <ul><li><b>Only list properties you received directly from the owner</b> (Direct Owner), with the owner's permission to market them.</li><li><b>Don't list properties passed on by other brokers</b>, including DKO, and don't copy ads, photos or descriptions from other sites.</li><li><b>Make sure price, size, land title, zoning and location are accurate.</b></li><li><b>Update or mark as sold promptly</b> when price or availability changes.</li></ul>
  <p>When saving a listing you must tick the Direct Owner statement. Visitors can report incorrect listings, and listings that don't comply are taken down by the admin.</p>`],
 ["pasang","How to post a listing",`<ol><li>Open the <b>Agent dashboard</b> and tap <b>Add listing</b>.</li><li>Fill in the title, type and status (for sale or for rent).</li><li>Fill in the location: province, city or regency, and district or estate name.</li><li>Enter the land size, plus building size, bedrooms and bathrooms for buildings.</li><li>Choose the land title and zoning. Write the facing freely, e.g. "East" or "Corner East &amp; South".</li><li>Enter the price (thousands separators are added automatically) and its unit: <b>Total</b>, <b>Per are</b>, <b>Per m²</b>, <b>Per year (rent)</b> or <b>Per are per year (land lease)</b>.</li><li>For land, paste the Google Maps link: open the location in Google Maps, tap Share and copy the link.</li><li>Write the description: road access and width, view, nearby facilities and distances to key places.</li><li>Upload up to 5 photos via <b>Phone gallery / camera</b> or <b>Google Drive / files</b>. The first photo is the cover.</li><li>Tick the Direct Owner statement, then tap <b>Save listing</b>.</li></ol>
  <p>Unsaved entries are restored automatically if the app closes midway.</p>`],
 ["tips","Tips for listings that get noticed",`<ul><li><b>Cover photo</b>: your most attractive, bright, landscape shot. Shoot in the morning or late afternoon.</li><li><b>Photo order</b>: cover, road access, the whole plot or building, then the view or details.</li><li><b>Title</b>: type, size, location and one selling point, e.g. "4.3 are land in Ungasan near Melasti Beach".</li><li><b>Price</b>: show a clear price. Listings without a price get fewer enquiries.</li><li><b>Description</b>: the facts buyers ask on site, such as road width, land title, zoning and distance to the beach or main road.</li></ul>`],
 ["kelola","Managing listings",`<p>Listings not updated for 60 days are removed from the website automatically.</p>
  <ul><li><b>7 days and 1 day before</b>, you get a reminder email. Tap <b>Republish</b> if the property is still available.</li><li><b>Sold or rented?</b> Tap <b>Mark as sold</b> or <b>Mark as rented</b>. The listing leaves search and is permanently deleted 7 days later; within those 7 days you can still tap <b>Undo sold</b>.</li><li><b>Statistics</b>: the dashboard shows views and WhatsApp taps per listing. Many views but few enquiries usually means the price, photos or title need work.</li></ul>`],
 ["promosi","Promotion and sharing",`<ul><li><b>Instagram @nusantara.properties</b>: live listings are posted as a carousel, with your name and WhatsApp link in the caption.</li><li><b>Share and Copy link</b> on the listing page. The link shows the photo, title and price when pasted into WhatsApp.</li><li><b>Download PDF brochure</b> to send to prospective buyers.</li></ul>`],
 ["faq","Common questions",`<p><b>Can other agents change my listings?</b> No. Only you and the admin can edit or delete them.</p><p><b>Is my email public?</b> No. Buyers only see your name, office, bio and WhatsApp button.</p><p><b>Forgot your password?</b> On the Agent sign-in page, tap <b>Forgot password</b>.</p><p><b>Delete your account?</b> Contact the admin on WhatsApp.</p>`]
];
function head(label,title,lead){return `<header class="page-head" data-noi18n><div class="label">${label}</div><h1>${title}</h1>${lead?`<p>${lead}</p>`:""}</header>`}

return {
 NEWS,newsCard,DATA:{NEWS_ID,NEWS_EN,GUIDE_ID,GUIDE_EN,FAQ_ID,FAQ_EN},
 agentGuide(site){const e=EN(),G=e?AGENT_EN:AGENT_ID;return `<div class="wrap page" data-noi18n>${head(e?"For agents":"Untuk agen",e?"Agent guide":"Panduan agen",e?"Everything you need to join Nusantara Property, post good listings and manage them.":"Semua yang perlu Anda ketahui untuk bergabung di Nusantara Property, memasang listing yang baik, dan mengelolanya.")}
   <div class="guide">
    <nav class="toc" aria-label="${e?"Guide contents":"Isi panduan"}"><div class="label">${e?"Contents":"Isi panduan"}</div>${G.map(g=>`<a href="#panduan-agen" data-goto="${g[0]}">${g[1]}</a>`).join("")}</nav>
    <div class="prose">${G.map(([id,t,h])=>`<section id="g-${id}"><h2>${t}</h2>${h}</section>`).join("")}
     <div class="cta-band"><p>${e?"<b>Ready to join?</b> Register in about 5 minutes.":"<b>Siap bergabung?</b> Daftar hanya sekitar 5 menit."}</p><a class="btn btn-primary" href="#daftar">${e?"Join as an agent":"Daftar sebagai agen"}</a></div>
     <p style="margin-top:18px">${e?"Questions?":"Ada pertanyaan?"} <a href="https://wa.me/62${site.adminPhone.replace(/^0/,"")}" target="_blank" rel="noopener">WhatsApp admin</a></p></div>
   </div></div>`},
 privacy(site){const e=EN();return legalPage(e,e?"Privacy":"Privasi",e?"Privacy policy":"Kebijakan privasi",e?"What data Nusantara Property collects, how it is used, and your rights over it.":"Data apa yang dikumpulkan Nusantara Property, untuk apa digunakan, dan hak Anda atas data tersebut.",e?PRIVACY_EN:PRIVACY_ID,site)},
 terms(site){const e=EN();return legalPage(e,e?"Terms":"Syarat",e?"Terms of use":"Syarat & ketentuan",e?"The rules for agents, buyers and visitors using Nusantara Property.":"Aturan bagi agen, pembeli, dan pengunjung yang menggunakan Nusantara Property.",e?TERMS_EN:TERMS_ID,site)},
 news(){const e=EN();return `<div class="wrap page" data-noi18n>${head(e?"News":"Berita",e?"Indonesian property news":"Kabar properti Indonesia",e?"Summaries of market, interest-rate, lending and policy news that affects property deals. Each item links to its original source.":"Ringkasan kabar pasar, suku bunga, kredit, dan kebijakan yang berpengaruh pada jual beli properti. Setiap berita menautkan ke sumber aslinya.")}
   <div class="news-list">${NEWS.map(newsCard).join("")}</div></div>`},
 guide(){const e=EN(),G=e?GUIDE_EN:GUIDE_ID;return `<div class="wrap page" data-noi18n>${head(e?"Guide":"Panduan",e?"Guide to buying property in Indonesia":"Panduan membeli properti di Indonesia",e?"What to check before you pay, from title types to the title transfer. This is general guidance, not legal advice. Always use a PPAT or notary for the transaction.":"Hal-hal yang perlu diperiksa sebelum membayar, dari jenis sertifikat sampai balik nama. Ini panduan umum, bukan nasihat hukum. Untuk transaksi, selalu gunakan PPAT atau notaris.")}
   <div class="guide">
    <nav class="toc" aria-label="${e?"Guide contents":"Isi panduan"}"><div class="label">${e?"Contents":"Isi panduan"}</div>${G.map(g=>`<a href="#panduan" data-goto="${g.id}">${g.title}</a>`).join("")}</nav>
    <div class="prose">${G.map(g=>`<section id="g-${g.id}"><h2>${g.title}</h2>${g.html}</section>`).join("")}
     <div class="cta-band"><p>${e?"<b>Found a property you like?</b> Ask the agent for its legal documents directly on WhatsApp.":"<b>Sudah menemukan properti incaran?</b> Tanyakan dokumen legalitasnya langsung ke agen lewat WhatsApp."}</p><a class="btn btn-primary" href="#listing">${e?"View listings":"Lihat listing"}</a></div></div>
   </div></div>`},
 faq(site){const e=EN(),Q=e?FAQ_EN:FAQ_ID;return `<div class="wrap page narrow-page" data-noi18n>${head("FAQ",e?"Frequently asked questions":"Pertanyaan yang sering diajukan","")}
   ${Q.map(g=>`<section class="faq"><h2>${g.group}</h2>${g.items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>`).join("")}
   <div class="panel" style="margin-top:28px"><b>${e?"Question not answered?":"Pertanyaan Anda belum terjawab?"}</b><span>${e?"Message the admin directly on WhatsApp.":"Hubungi admin langsung lewat WhatsApp."}</span>
     <a class="btn btn-wa" style="justify-self:start" href="https://wa.me/62${site.adminPhone.replace(/^0/,"")}" target="_blank" rel="noopener">WhatsApp admin</a></div></div>`},
 about(site,stats){
  const e=EN();
  const field=e?[
   ["Listings scattered across groups","One property circulates in dozens of WhatsApp groups with different prices and details, until buyers can't tell which is right.","Every listing has one page and one responsible agent. Buyers know exactly who to contact."],
   ["Old ads never come down","The property sold long ago, but the ad keeps circulating for months, wasting buyers' and agents' time.","Listings not updated for 60 days are taken down automatically. Agents are reminded a week before to republish if the property is still available."],
   ["Key details are often missing","A buyer's first questions on site are always the same: what title, what zoning, which way it faces, where exactly it is.","The listing form asks for what buyers actually ask: title, zoning, size in m² and are, facing, building size, rooms, and a Google Maps pin for land."],
   ["Hard to judge the agent","Buyers can't tell a serious agent from an unclear middleman.","Every agent is reviewed by an admin before their profile and listings go live, complete with office, working area and experience."]
  ]:[
   ["Listing tersebar di banyak grup","Satu properti beredar di puluhan grup WhatsApp dengan harga dan keterangan berbeda, sampai pembeli tidak tahu mana yang benar.","Setiap listing punya satu halaman dan satu agen yang bertanggung jawab. Pembeli tahu persis siapa yang harus dihubungi."],
   ["Iklan lama tidak pernah turun","Properti sudah terjual, tapi iklannya masih beredar berbulan-bulan dan membuang waktu pembeli maupun agen.","Listing yang tidak diperbarui selama 60 hari otomatis diturunkan. Agen diingatkan seminggu sebelumnya untuk menayangkan ulang bila properti masih tersedia."],
   ["Informasi penting sering tidak lengkap","Pertanyaan pertama pembeli di lapangan selalu sama: sertifikatnya apa, zonasinya apa, hadap ke mana, lokasinya persis di mana.","Formulir listing meminta data yang memang ditanyakan pembeli: sertifikat, zonasi, luas dalam m² dan are, arah hadap, luas bangunan, kamar, dan titik Google Maps untuk tanah."],
   ["Sulit menilai siapa agennya","Pembeli tidak bisa membedakan agen yang serius dari perantara yang tidak jelas.","Setiap agen ditinjau admin sebelum profil dan listingnya tayang, lengkap dengan kantor, area kerja, dan pengalaman."]
  ];
  const T=e?{l:"About us",h:"A property platform born from field experience",
     lead:`${site.name} wasn't designed behind a desk. It was built from years of taking buyers on site visits, checking certificates, negotiating with landowners and seeing deals through to the signed deed. Every feature here answers a problem agents and buyers really meet in the field.`,
     s:["live listings","verified agents","provinces"],sec:"Problems in the field, and our answers",often:"What often happens",at:`On ${site.name}`,
     origin:"Started in Bali, for all of Indonesia",
     p1:`${site.name} was founded by a property practitioner active in Bali since 2009, focused on land and property in South and North Kuta. More than 15 years in the field, from land plots on the Bukit to villas in Canggu, shaped how this platform works: information must be honest, complete and current.`,
     p2:"That experience is now open to agents in other regions. Any property agent who works the same way can join, manage their own listings, and connect directly with buyers across Indonesia.",
     contact:"Contact us",join:"Join as an agent"}
   :{l:"Tentang kami",h:"Platform properti yang lahir dari pengalaman lapangan",
     lead:`${site.name} tidak dirancang dari balik meja. Platform ini dibangun dari pengalaman bertahun-tahun mengantar pembeli survei lokasi, mengecek sertifikat, bernegosiasi dengan pemilik tanah, dan mendampingi transaksi sampai akta ditandatangani. Setiap fitur di sini menjawab masalah yang benar-benar ditemui agen dan pembeli di lapangan.`,
     s:["listing tayang","agen terverifikasi","provinsi"],sec:"Masalah di lapangan, dan jawaban kami",often:"Yang sering terjadi",at:`Di ${site.name}`,
     origin:"Berawal dari Bali, untuk seluruh Indonesia",
     p1:`${site.name} didirikan oleh praktisi properti yang aktif di Bali sejak 2009, dengan fokus pada tanah dan properti di Kuta Selatan dan Kuta Utara. Lebih dari 15 tahun di lapangan, dari tanah kavling di Bukit sampai villa di Canggu, membentuk cara platform ini bekerja: informasi harus jujur, lengkap, dan masih berlaku.`,
     p2:"Pengalaman itu kini dibuka untuk agen dari daerah lain. Siapa pun agen properti yang bekerja dengan cara yang sama bisa bergabung, mengelola listingnya sendiri, dan terhubung langsung dengan pembeli dari seluruh Indonesia.",
     contact:"Hubungi kami",join:"Daftar sebagai agen"};
  return `<div class="wrap page" data-noi18n>${head(T.l,T.h,T.lead)}
   <div class="about-stats"><div><b>${stats.listings}</b><span>${T.s[0]}</span></div><div><b>${stats.agents}</b><span>${T.s[1]}</span></div><div><b>${stats.provs}</b><span>${T.s[2]}</span></div></div>
   <section class="prose" style="max-width:none"><h2>${T.sec}</h2></section>
   <div class="field-list">${field.map(([h,prob,ans])=>`<div class="field-item"><h3>${h}</h3><div class="field-cols"><div><span class="label">${T.often}</span><p>${prob}</p></div><div><span class="label">${T.at}</span><p>${ans}</p></div></div></div>`).join("")}</div>
   <section class="prose" style="margin-top:36px"><h2>${T.origin}</h2>
    <p>${T.p1}</p>
    <p>${T.p2}</p>
    <h2>${T.contact}</h2>
    <p>${e?"Questions about the platform or joining as an agent? Message the admin on WhatsApp.":"Ada pertanyaan tentang platform atau ingin bergabung sebagai agen? Hubungi admin lewat WhatsApp."}</p>
    <div class="phone"><a class="btn btn-wa" href="https://wa.me/62${site.adminPhone.replace(/^0/,"")}" target="_blank" rel="noopener">WhatsApp admin</a><a class="btn btn-line" href="#daftar">${T.join}</a></div>
   </section></div>`}
};
})();
