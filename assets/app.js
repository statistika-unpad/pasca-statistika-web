const COURSES = [
  ["Statistika Inferensial", "Inferential Statistics", "3", "Wajib"],
  ["Komputasi Statistik dan Optimasi", "Statistical Computing and Optimization", "3", "Wajib"],
  ["Analisis Multivariat Tingkat Lanjut", "Advanced Multivariate Analysis", "3", "Wajib"],
  ["Analisis Regresi Tingkat Lanjut", "Advanced Regression Analysis", "3", "Wajib"],
  ["Proses Stokastik Tingkat Lanjut", "Advanced Stochastic Processes", "3", "Wajib"],
  ["Analisis Deret Waktu Tingkat Lanjut", "Advanced Time Series Analysis", "3", "Wajib"],
  ["Tinjauan Literatur Sistematis", "Systematic Literature Review", "6", "Keterampilan Riset"],
  ["Asistensi Perkuliahan", "Teaching Assistance", "3", "Keterampilan Riset"],
  ["Statistika Nonparametrik dan Pemodelan Fleksibel", "Nonparametric Statistics and Flexible Modeling", "3", "Pilihan"],
  ["Penambangan Data dan Kecerdasan Buatan", "Data Mining and Artificial Intelligence", "3", "Wajib"],
  ["Pemodelan Persamaan Struktural", "Structural Equation Modeling", "3", "Pilihan"],
  ["Analisis Spasial", "Spatial Analysis", "3", "Pilihan"],
  ["Analisis Multilevel dan Longitudinal", "Multilevel and Longitudinal Analysis", "3", "Pilihan"],
  ["Model Linear Generalisasi", "Generalized Linear Models", "3", "Pilihan"],
  ["Matematika Keuangan", "Financial Mathematics", "3", "Pilihan"],
  ["Desain Eksperimen", "Experimental Design", "3", "Pilihan"],
  ["Teori Antrian", "Queueing Theory", "3", "Pilihan"],
  ["Matematika Aktuaria 1", "Actuarial Mathematics I", "3", "Pilihan"],
  ["Matematika Aktuaria 2", "Actuarial Mathematics II", "3", "Pilihan"],
  ["Analisis Survival", "Survival Analysis", "3", "Pilihan"],
  ["Teori Risiko", "Risk Theory", "3", "Pilihan"],
  ["Epidemiologi", "Epidemiology", "3", "Pilihan"],
  ["Pembelajaran Mesin", "Machine Learning", "3", "Pilihan"],
  ["Analisis Citra", "Image Analysis", "3", "Pilihan"],
  ["Analisis Teks", "Text Analytics", "3", "Pilihan"],
  ["Basis Data", "Database", "3", "Pilihan"],
  ["Sampling Survey", "Sampling Survey", "3", "Pilihan"],
  ["Pembicara Seminar Nasional/Internasional", "National/International Seminar Speaker", "3", "Keterampilan Riset"],
  ["Seminar Usulan Riset (SUR)", "Research Proposal Seminar", "2", "Riset"],
  ["Seminar Kemajuan Riset (SKR)", "Research Progress Seminar", "4", "Riset"],
  ["Publikasi", "Publication", "6/9", "Publikasi"],
  ["Sidang Akhir Magister (Tesis)", "Master's Thesis Defense", "6", "Riset"]
];

const INSPIRATION_VOICES = [
  {
    name: "I Gede Nyoman Mindra Jaya",
    image: "assets/inspiration/pesan-kaprodi.jpg",
    roleKey: "inspirationHeadRole",
    messageId: "Perjalanan panjang dan penuh perjuangan akhirnya membuahkan hasil. Rumah MStat akan selalu terbuka untuk kalian.",
    messageEn: "Your long and determined journey has borne fruit. The MStat home will always be open to all of you.",
    focusX: "100%", focusY: "36%", zoom: 2.35
  },
  {
    name: "Wanda Alifia",
    image: "assets/inspiration/pesan-wanda-alifia.jpg",
    messageId: "Saya bersyukur bisa belajar di bawah bimbingan Bapak, yang tidak hanya memberikan ilmu, tetapi juga motivasi dan inspirasi.",
    messageEn: "I am grateful to have learned under your guidance, which provided not only knowledge but also motivation and inspiration.",
    focusX: "99%", focusY: "0%", zoom: 2.55
  },
  {
    name: "Widi Wildani Alfarisi",
    image: "assets/inspiration/pesan-widi-wildani-alfarisi.jpg",
    messageId: "Terima kasih banyak, Pak, atas bimbingannya selama saya menjalani S2. Banyak sekali ilmu yang saya dapat dari Bapak.",
    messageEn: "Thank you for guiding me throughout my master's study. I learned so much from you.",
    focusX: "100%", focusY: "0%", zoom: 2.6
  },
  {
    name: "Najma Rafifah Putri Syaleya",
    image: "assets/inspiration/pesan-najma-rafifah-putri-syaleya.jpg",
    messageId: "Terima kasih banyak, Pak, untuk usaha, bimbingan, dan dukungannya selama ini. Semoga Bapak terus sukses dan sehat selalu.",
    messageEn: "Thank you for your effort, guidance, and support. May you always be successful and in good health.",
    focusX: "100%", focusY: "0%", zoom: 2.5
  },
  {
    name: "Fariza Alamanda Putri",
    image: "assets/inspiration/pesan-fariza-alamanda-putri.jpg",
    messageId: "Terima kasih, Pak Mindra, atas kesabaran Bapak selama membimbing kami. Banyak sekali kenangan bersama dosen dan teman-teman selama kuliah.",
    messageEn: "Thank you, Pak Mindra, for patiently guiding us. I carry many memories with our lecturers and friends throughout the program.",
    focusX: "100%", focusY: "0%", zoom: 2.55
  },
  {
    name: "Sandrina Najwa",
    image: "assets/inspiration/pesan-sandrina-najwa.jpg",
    messageId: "Terima kasih atas masukan dan sarannya. Mohon maaf jika selama sidang ada kata yang kurang berkenan.",
    messageEn: "Thank you for your feedback and advice. Please forgive any words during the defense that may have been inappropriate.",
    focusX: "100%", focusY: "0%", zoom: 2.6
  },
  {
    name: "Dila Fitriani Azuri",
    image: "assets/inspiration/pesan-dila-fitriani-azuri.jpg",
    messageId: "Terima kasih atas bimbingan dan ilmunya, serta untuk seluruh dosen dan sivitas akademika yang telah membantu kami.",
    messageEn: "Thank you for your guidance and knowledge, and to all lecturers and academic staff who supported us.",
    focusX: "93%", focusY: "0%", zoom: 2.55
  },
  {
    name: "Theresia Samaria Nauli",
    image: "assets/inspiration/pesan-theresia-samaria-nauli.jpg",
    messageId: "Terima kasih untuk semua dukungan dan bimbingan selama studi kami di Magister Statistika. Semoga Bapak selalu sehat dan dilancarkan dalam setiap kesibukan.",
    messageEn: "Thank you for all the support and guidance throughout our master's study in statistics. May you always be healthy and successful.",
    focusX: "99%", focusY: "0%", zoom: 2.55
  },
  {
    name: "Zhafira Haura",
    image: "assets/inspiration/pesan-zhafira-haura.jpg",
    messageId: "Terima kasih untuk segala ilmu, bimbingan, dan arahan sehingga kami dapat menyelesaikan perkuliahan ini.",
    messageEn: "Thank you for all the knowledge, guidance, and direction that helped us complete this academic journey.",
    focusX: "92%", focusY: "12%", zoom: 2.45
  },
  {
    name: "Dhanti Aurilia Pratiwi",
    image: "assets/inspiration/pesan-dhanti-aurilia-pratiwi.jpg",
    messageId: "Terima kasih atas bantuan dan bimbingannya sejak kami baru masuk sampai sekarang. Semoga kita terus saling terhubung.",
    messageEn: "Thank you for your help and guidance from the beginning of our studies until today. May we always stay connected.",
    focusX: "100%", focusY: "0%", zoom: 2.55
  },
  {
    name: "Muhammad Rhafi Ahdian",
    image: "assets/inspiration/pesan-muhammad-rhafi-ahdian.jpg",
    messageId: "Bapak selalu mendukung dan memotivasi kami dalam menyelesaikan perkuliahan di MStat. Semua yang telah berlalu akan selalu kami kenang.",
    messageEn: "You always supported and motivated us throughout our MStat studies. We will always remember this journey.",
    focusX: "100%", focusY: "0%", zoom: 2.6
  },
  {
    name: "Aisha Kusuma Putri",
    image: "assets/inspiration/pesan-aisha-kusuma-putri.jpg",
    messageId: "Terima kasih banyak atas bantuan selama ini dan karena selalu mengusahakan yang terbaik untuk kami semua.",
    messageEn: "Thank you for all your help and for always striving to give the very best to all of us.",
    focusX: "100%", focusY: "2%", zoom: 2.55
  },
  {
    name: "Ayu Sangrila",
    image: "assets/inspiration/pesan-ayu-sangrila.jpg",
    messageId: "Terima kasih atas bimbingan dan dukungannya, serta telah mengusahakan yang terbaik untuk kami. Semoga silaturahmi tetap terjaga.",
    messageEn: "Thank you for your guidance, support, and dedication to giving us the best. May our connection always remain strong.",
    focusX: "97%", focusY: "7%", zoom: 2.5
  },
  {
    name: "Muhammad Yasyfi Avicenna",
    image: "assets/inspiration/pesan-muhammad-yasyfi-avicenna.jpg",
    messageId: "Kami tidak akan melupakan jasa para dosen yang telah membina dan membimbing kami hingga saat ini.",
    messageEn: "We will never forget the lecturers who have nurtured and guided us throughout this journey.",
    focusX: "96%", focusY: "0%", zoom: 2.55
  },
  {
    name: "Ayu Indriani",
    image: "assets/inspiration/pesan-ayu-indriani.jpg",
    messageId: "Terima kasih atas pembelajaran dan bimbingannya, karena selalu sabar dan mengusahakan yang terbaik untuk kami.",
    messageEn: "Thank you for your teaching and guidance, for your patience, and for always doing your best for us.",
    focusX: "100%", focusY: "8%", zoom: 2.5
  },
  {
    name: "Laila Budhanti",
    image: "assets/inspiration/pesan-laila-budhanti.jpg",
    messageId: "Semua proses pembelajaran yang kami lalui terasa lebih bermakna berkat arahan dan motivasi dari Bapak.",
    messageEn: "Every part of our learning journey became more meaningful because of your guidance and encouragement.",
    focusX: "100%", focusY: "0%", zoom: 2.6
  },
  {
    name: "Aulia Rahman Al Madani",
    image: "assets/inspiration/pesan-aulia-rahman-al-madani.jpg",
    messageId: "Terima kasih atas bimbingan, ilmu, bantuan, dan arahan selama proses perkuliahan. Menjadi bagian dari MStat 23 adalah pengalaman yang berkesan.",
    messageEn: "Thank you for your guidance, knowledge, help, and direction. Being part of MStat 23 has been a memorable experience.",
    focusX: "100%", focusY: "0%", zoom: 2.55
  }
];

const FACTS = {
  sks: {
    answer: "Berdasarkan dokumen Kurikulum OBE 2025 Edisi Revisi, beban studi S2 Statistika Terapan adalah 42 SKS. Jalur berbasis kuliah terdiri atas 21 SKS mata kuliah wajib, 9 SKS mata kuliah pilihan, dan 12 SKS tesis: Seminar Usulan Riset 2 SKS, Seminar Kemajuan Riset 4 SKS, dan Sidang Akhir Magister 6 SKS.",
    sources: [{ page: 6, title: "Struktur SKS 2025 Revisi" }, { page: 19, title: "Struktur berbasis kuliah" }]
  },
  jalur: {
    answer: "Kurikulum OBE 2025 Edisi Revisi memuat tiga skema penyelesaian: program berbasis kuliah, program berbasis riset, dan jalur Rekognisi Pembelajaran Lampau (RPL). Jalur berbasis kuliah menempuh 42 SKS dengan 21 SKS wajib, 9 SKS pilihan, dan 12 SKS tesis. Jalur berbasis riset menempuh 42 SKS dengan 12 SKS wajib, 9 SKS keterampilan, 9 SKS publikasi, dan 12 SKS tesis. Jalur RPL memungkinkan rekognisi capaian pembelajaran untuk mata kuliah tertentu sesuai tabel RPL.",
    sources: [{ page: 19, title: "Berbasis kuliah" }, { page: 21, title: "Berbasis riset" }, { page: 23, title: "RPL" }]
  },
  rpl: {
    answer: "Kurikulum OBE 2025 Edisi Revisi memuat jalur Rekognisi Pembelajaran Lampau (RPL). Calon mahasiswa melalui jalur RPL dapat mengajukan rekognisi atas capaian pembelajaran dari pendidikan formal sebelumnya, pembelajaran nonformal dan informal, atau pengalaman kerja. Mata kuliah yang dapat direkognisi mengikuti kolom RPL pada tabel Kurikulum OBE 2025 Edisi Revisi; mata kuliah tesis dan fondasi tertentu tetap ditempuh melalui prodi.",
    sources: [{ page: 23, title: "RPL Kurikulum 2025 Revisi" }]
  },
  visi: {
    answer: "Visi Prodi Magister Statistika Terapan adalah menjadi pusat pendidikan Magister Statistika yang unggul dalam pendidikan dan riset, diakui secara internasional, serta memberikan dampak nyata bagi masyarakat, khususnya dalam bidang statistika bisnis industri, statistika sosial, aktuaria, biostatistik, dan sains data.",
    sources: [{ page: 8, title: "Visi prodi" }]
  },
  misi: {
    answer: "Misi prodi meliputi penyelenggaraan pendidikan dan pembelajaran Magister Statistika dengan fokus pada pengembangan dan penerapan statistika di bidang bisnis industri, sosial, aktuaria, biostatistik, dan sains data; pelaksanaan penelitian yang mendukung pengembangan statistika dan memberikan dampak positif bagi masyarakat; kerja sama nasional dan internasional; serta publikasi ilmiah bereputasi.",
    sources: [{ page: 8, title: "Misi prodi" }]
  },
  visiMisi: {
    answer: "Visi Prodi Magister Statistika Terapan adalah menjadi pusat pendidikan Magister Statistika yang unggul dalam pendidikan dan riset, diakui secara internasional, serta memberikan dampak nyata bagi masyarakat, khususnya dalam bidang statistika bisnis industri, statistika sosial, aktuaria, biostatistik, dan sains data. Misinya meliputi pendidikan dan pembelajaran Magister Statistika, penelitian yang mendukung pengembangan statistika dan berdampak positif bagi masyarakat, kerja sama nasional dan internasional, serta publikasi ilmiah bereputasi.",
    sources: [{ page: 8, title: "Visi dan misi prodi" }]
  },
  profil: {
    answer: "Profil lulusan mencakup akademisi, peneliti, konsultan, dan praktisi. Dokumen juga menyebut tiga kelompok pekerjaan utama: pengajar atau staf universitas/peneliti, perekayasa atau profesional di industri/perusahaan, serta lulusan yang melanjutkan studi doktoral S3.",
    sources: [{ page: 6, title: "Profil lulusan 2026" }]
  },
  cpl: {
    answer: "CPL mencakup penguasaan dan pengembangan konsep statistika, perancangan metode pengumpulan data, pengelolaan dan analisis data nyata, pengembangan algoritma komputasi, pengelolaan riset secara logis dan inovatif, pengembangan jejaring kerja sama, serta sikap etis, integritas, kepedulian sosial-lingkungan, dan kepemimpinan.",
    sources: [{ page: 8, title: "CPL 2026" }]
  },
  bahanKajian: {
    answer: "Bahan kajian Kurikulum OBE 2025 Edisi Revisi meliputi BK1 Statistika Teoritis dan Parametrik, BK2 Statistika Komputasi dan Nonparametrik, BK3 Statistika Terapan Bisnis dan Industri, BK4 Statistika Terapan Sosial, BK5 Statistika Terapan Aktuaria, BK6 Statistika Terapan Biostatistik, BK7 Statistika Terapan Sains Data, dan BK8 Penelitian dan Publikasi.",
    sources: [{ page: 12, title: "Bahan kajian 2025 Revisi" }]
  },
  mataKuliah: {
    answer: "Daftar mata kuliah Kurikulum OBE 2025 Edisi Revisi antara lain Statistika Inferensial, Komputasi Statistik dan Optimasi, Analisis Multivariat Tingkat Lanjut, Analisis Regresi Tingkat Lanjut, Proses Stokastik Tingkat Lanjut, Analisis Deret Waktu Tingkat Lanjut, Tinjauan Literatur Sistematis, Asistensi Perkuliahan, Statistika Nonparametrik dan Pemodelan Fleksibel, Penambangan Data dan Kecerdasan Buatan, Analisis Spasial, Pembelajaran Mesin, Analisis Citra, Analisis Teks, Basis Data, Sampling Survey, SUR, SKR, Publikasi, dan Sidang Akhir Magister.",
    sources: [{ page: 14, title: "Daftar mata kuliah 2025 Revisi" }]
  },
  sejarah: {
    answer: "Program Magister Statistika Terapan FMIPA Unpad dibuka mengacu pada SK Dikti No. 117/D/T/2007 tertanggal 18 Januari 2007 dan perpanjangan izin dengan SK Rektor Universitas Padjadjaran No.6626/D/T/K-N/2011.",
    sources: [{ page: 6, title: "Sejarah prodi" }]
  },
  smupAdministrasi: {
    answer: "Berdasarkan halaman resmi SMUP Program Magister, Magister Statistika Terapan FMIPA Unpad pada Gelombang I Tahun Akademik 2026/2027 tercantum dengan daya tampung 30. Pendaftaran dibuka 27 Maret 2026 sampai 13 Juli 2026 melalui laman admission.unpad.ac.id. Biaya Penyelenggaraan Pendidikan (BPP) untuk Statistika Terapan tercantum Rp13.500.000 per semester pada tabel BPP Program Pascasarjana TA 2025/2026; IPI tidak tercantum pada baris Statistika Terapan. Karena informasi biaya dan jadwal dapat berubah, calon pendaftar tetap perlu memeriksa halaman SMUP sebelum finalisasi.",
    sources: [{ title: "SMUP Program Magister", url: "https://smup.unpad.ac.id/magister/", updated: "Update 2026/2025" }]
  },
  pendaftaranSmup: {
    answer: "Prosedur pendaftaran SMUP Magister: periksa persyaratan umum dan khusus prodi, mendaftar online di admission.unpad.ac.id dengan akun Google, pilih menu Pendaftaran serta jenjang/jalur yang diminati, lengkapi data pendukung seperti data diri, pendidikan, pekerjaan, dan portofolio akademik TKA/TKBI, pilih program studi dan unggah persyaratan khusus jika ada, buat tagihan dan lakukan pembayaran, lalu finalisasi pendaftaran. Setelah finalisasi, peserta memantau dashboard untuk hasil verifikasi; peserta yang eligible dapat mengunduh kartu peserta.",
    sources: [{ title: "SMUP Program Magister - Prosedur Pendaftaran", url: "https://smup.unpad.ac.id/magister/", updated: "Update 2026" }]
  },
  jadwalSmup: {
    answer: "Tanggal penting SMUP Pascasarjana Gelombang I TA 2026/2027: pendaftaran dibuka 27 Maret 2026 sampai 13 Juli 2026. Sesi I: batas finalisasi 9 April 2026, ujian/wawancara 15-17 April 2026, pengumuman 24 April 2026. Sesi II: batas finalisasi 21 Mei 2026, ujian/wawancara 29 Mei-5 Juni 2026, pengumuman 12 Juni 2026. Sesi III: batas finalisasi 13 Juli 2026, ujian/wawancara 22-27 Juli 2026, pengumuman 31 Juli 2026. Ujian/wawancara hanya untuk peserta yang telah melengkapi persyaratan dan dinyatakan eligible.",
    sources: [{ title: "SMUP Program Magister - Tanggal Penting", url: "https://smup.unpad.ac.id/magister/", updated: "Update 30 Maret 2026" }]
  },
  biayaSmup: {
    answer: "Pada halaman SMUP Program Magister, tabel BPP Program Pascasarjana TA 2025/2026 mencantumkan BPP Magister Statistika Terapan FMIPA sebesar Rp13.500.000 per semester. Tabel tersebut mengacu pada Keputusan Rektor Universitas Padjadjaran Nomor 112/UN6.RKT/Kep/HK/2025 dan pada baris Statistika Terapan tidak tercantum IPI. Untuk kepastian tagihan terbaru saat mendaftar, tetap cek halaman SMUP dan dashboard admission.unpad.ac.id.",
    sources: [{ title: "SMUP Program Magister - BPP Magister", url: "https://smup.unpad.ac.id/magister/", updated: "Update 14 April 2025" }]
  },
  persyaratanSmup: {
    answer: "Persyaratan umum SMUP Magister mencakup WNI atau WNA, lulusan S1 dari program studi terakreditasi BAN-PT/LAM-PTKes, memiliki sertifikat TKA/TPA dan TKBI/kemampuan Bahasa Inggris dari lembaga yang diakui Unpad, serta memiliki Statement of Purpose. SMUP menyebut tidak ada ketentuan skor minimal untuk TKA dan TKBI. Peserta dengan publikasi ilmiah sebagai penulis pertama di jurnal internasional bereputasi Q3 tidak wajib mengunggah nilai TKA/TPA dan TKBI. Semua berkas diunggah melalui admission.unpad.ac.id.",
    sources: [{ title: "SMUP Program Magister - Persyaratan", url: "https://smup.unpad.ac.id/magister/", updated: "Update 2026" }]
  },
  dayaTampungSmup: {
    answer: "Pada daftar Program Magister Gelombang I Tahun Akademik 2026/2027 di halaman SMUP, Fakultas MIPA - Magister Statistika Terapan dengan konsentrasi Statistika tercantum memiliki daya tampung 30.",
    sources: [{ title: "SMUP Program Magister - Program Studi", url: "https://smup.unpad.ac.id/magister/", updated: "Update 2 April 2026" }]
  },
  administrasi: {
    answer: "Untuk informasi administratif terbaru, rujukan resmi yang telah dimasukkan ke chatbot adalah halaman SMUP Program Magister. Halaman tersebut memuat persyaratan, prosedur pendaftaran, tanggal penting, BPP Magister, jadwal ujian/wawancara, dan informasi LoA. Jika pertanyaan sangat spesifik di luar halaman tersebut, calon pendaftar perlu memeriksa langsung SMUP atau menghubungi helpdesk SMUP.",
    sources: [{ title: "SMUP Program Magister", url: "https://smup.unpad.ac.id/magister/", updated: "Diakses 8 Juni 2026" }]
  }
};

const FALLBACK_KNOWLEDGE = [
  { id: "manual-2026-sks", page: 6, text: FACTS.sks.answer },
  { id: "manual-2026-visi", page: 2, text: FACTS.visi.answer },
  { id: "manual-2026-profil", page: 6, text: FACTS.profil.answer },
  { id: "manual-2026-bk", page: 12, text: FACTS.bahanKajian.answer },
  { id: "manual-2026-courses", page: 14, text: FACTS.mataKuliah.answer }
];

const STOPWORDS = new Set("yang dan untuk dengan pada dalam sebagai dari ke di ini itu adalah atau serta oleh agar akan dapat karena maka jika sudah telah juga yaitu bagi antara menjadi memiliki secara program studi magister statistika terapan unpad fmipa universitas padjadjaran kurikulum dokumen tahun prodi pertanyaan jawaban jawab chatbot chatboot luar s2 apa saja berapa siapa kapan bagaimana dimana mengapa saat sekarang".split(" "));
const GENERIC_QUERY_TERMS = new Set("silabus sylabus rps materi referensi deskripsi bahan kajian topik perkuliahan mata kuliah matakuliah course".split(" "));
const THESIS_ONLINE_URL = "https://script.google.com/a/macros/unpad.ac.id/s/AKfycbwW6WI3A8VNTg9sAsmncazNXyXj63MawuzJBOhbS4J4FCsO9vH0NCLkHyWLq_zN8Un7/exec";
const THESIS_ONLINE_GUIDE_URL = "panduan-tesis-online.html";

let knowledge = FALLBACK_KNOWLEDGE;
let syllabus = [];
let alumniData = null;
let materialsData = null;
let thesisGuidesData = null;
let tracerStudiesData = null;
let tracerSummaryData = null;
let activeTracerSummaryYear = "2026";
let graduateUserSatisfactionData = null;
let specialMomentsData = null;
let testimonialsData = null;
let curriculumDocsData = null;
let lamsamaReportsData = null;
let scholarshipsData = null;
let pkmReportsData = null;
let researchGrantsData = null;
let activeGrantYear = "all";
let facultyPublicationsData = null;
let activePublicationView = "publications";
let activePublicationYear = "all";
let pksMoaData = null;
let activePksMoaFilter = "Semua";
let lectureEvaluationsData = null;
let pbmEvaluationsData = null;
let rpsDocsData = null;
let s3SiteData = null;
let activeFilter = "Semua";
let activeRpsFilter = "Semua";
let activeS3RpsFilter = "Semua";
let activeSpecialMomentYear = "";
let serverChatAvailable = false;
let serverApiReady = false;
let knowledgeLoadPromise = null;

const COMMENT_INTEGRATION = {
  giscus: {
    repo: "statistika-unpad/pasca-statistika-web",
    legacyRepo: "mindra-bit/pasca-statistika-web",
    repoId: "R_kgDOS0LQzg",
    category: "General",
    categoryId: "DIC_kwDOS0LQzs4C_B4p"
  }
};

const ANALYTICS_INTEGRATION = {
  goatCounterEndpoint: "https://s2statistika.goatcounter.com/count",
  cloudflareToken: ""
};

const courseSearch = document.getElementById("courseSearch");
const courseRows = document.getElementById("courseRows");
const syllabusSearch = document.getElementById("syllabusSearch");
const syllabusRows = document.getElementById("syllabusRows");
const syllabusCount = document.getElementById("syllabusCount");
const rpsSearch = document.getElementById("rpsSearch");
const rpsRows = document.getElementById("rpsRows");
const rpsCount = document.getElementById("rpsCount");
const rpsSummary = document.getElementById("rpsSummary");
const s3StudyLoad = document.getElementById("s3StudyLoad");
const s3RpsTotal = document.getElementById("s3RpsTotal");
const s3CplTotal = document.getElementById("s3CplTotal");
const s3VisionText = document.getElementById("s3VisionText");
const s3MissionRows = document.getElementById("s3MissionRows");
const s3ObjectiveRows = document.getElementById("s3ObjectiveRows");
const s3ObjectiveCount = document.getElementById("s3ObjectiveCount");
const s3DocumentRows = document.getElementById("s3DocumentRows");
const s3DocumentCount = document.getElementById("s3DocumentCount");
const s3ProfileRows = document.getElementById("s3ProfileRows");
const s3CplRows = document.getElementById("s3CplRows");
const s3SurveyRows = document.getElementById("s3SurveyRows");
const s3RpsSearch = document.getElementById("s3RpsSearch");
const s3RpsSummary = document.getElementById("s3RpsSummary");
const s3RpsRows = document.getElementById("s3RpsRows");
const s3RpsCount = document.getElementById("s3RpsCount");
const alumniSearch = document.getElementById("alumniSearch");
const alumniRows = document.getElementById("alumniRows");
const alumniCount = document.getElementById("alumniCount");
const alumniYearBars = document.getElementById("alumniYearBars");
const alumniThemeList = document.getElementById("alumniThemeList");
const materialSearch = document.getElementById("materialSearch");
const materialRows = document.getElementById("materialRows");
const materialCount = document.getElementById("materialCount");
const thesisGuideRows = document.getElementById("thesisGuideRows");
const thesisGuideCount = document.getElementById("thesisGuideCount");
const tracerStudyRows = document.getElementById("tracerStudyRows");
const tracerStudyCount = document.getElementById("tracerStudyCount");
const tracerSummaryDashboard = document.getElementById("tracerSummaryDashboard");
const graduateUserRows = document.getElementById("graduateUserRows");
const graduateUserCount = document.getElementById("graduateUserCount");
const specialMomentSummary = document.getElementById("specialMomentSummary");
const specialMomentTabs = document.getElementById("specialMomentTabs");
const specialMomentRows = document.getElementById("specialMomentRows");
const specialMomentCount = document.getElementById("specialMomentCount");
const specialMomentTotal = document.getElementById("specialMomentTotal");
const testimonialRows = document.getElementById("testimonialRows");
const testimonialTotal = document.getElementById("testimonialTotal");
const curriculumDocRows = document.getElementById("curriculumDocRows");
const curriculumDocCount = document.getElementById("curriculumDocCount");
const lamsamaRows = document.getElementById("lamsamaRows");
const lamsamaCount = document.getElementById("lamsamaCount");
const scholarshipRows = document.getElementById("scholarshipRows");
const scholarshipCount = document.getElementById("scholarshipCount");
const pkmRows = document.getElementById("pkmRows");
const pkmReportCount = document.getElementById("pkmReportCount");
const grantRows = document.getElementById("grantRows");
const grantSearch = document.getElementById("grantSearch");
const grantYearTabs = document.getElementById("grantYearTabs");
const grantTotalCount = document.getElementById("grantTotalCount");
const grantTotalAmount = document.getElementById("grantTotalAmount");
const grantLinkedCount = document.getElementById("grantLinkedCount");
const grantVisibleCount = document.getElementById("grantVisibleCount");
const grantVisibleAmount = document.getElementById("grantVisibleAmount");
const publicationRows = document.getElementById("publicationRows");
const publicationSearch = document.getElementById("publicationSearch");
const publicationYearTabs = document.getElementById("publicationYearTabs");
const publicationSheetSummary = document.getElementById("publicationSheetSummary");
const publicationYearSummary = document.getElementById("publicationYearSummary");
const publicationIndexSummary = document.getElementById("publicationIndexSummary");
const publicationCategorySummary = document.getElementById("publicationCategorySummary");
const publicationTotalCount = document.getElementById("publicationTotalCount");
const publicationFacultyCount = document.getElementById("publicationFacultyCount");
const publicationPeriod = document.getElementById("publicationPeriod");
const publicationVisibleCount = document.getElementById("publicationVisibleCount");
const publicationVisibleLabel = document.getElementById("publicationVisibleLabel");
const pksMoaRows = document.getElementById("pksMoaRows");
const pksMoaSearch = document.getElementById("pksMoaSearch");
const pksMoaVisibleCount = document.getElementById("pksMoaVisibleCount");
const pksMoaTotalCount = document.getElementById("pksMoaTotalCount");
const pksMoaNationalCount = document.getElementById("pksMoaNationalCount");
const pksMoaInternationalCount = document.getElementById("pksMoaInternationalCount");
const adminAccessDialog = document.getElementById("adminAccessDialog");
const adminAccessDocumentName = document.getElementById("adminAccessDocumentName");
const adminAccessEmail = document.getElementById("adminAccessEmail");
const lectureEvaluationRows = document.getElementById("lectureEvaluationRows");
const lectureEvaluationCount = document.getElementById("lectureEvaluationCount");
const pbmEvaluationRows = document.getElementById("pbmEvaluationRows");
const pbmEvaluationCount = document.getElementById("pbmEvaluationCount");
const modeLabel = document.getElementById("modeLabel");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const questionInput = document.getElementById("questionInput");
const knowledgeCount = document.getElementById("knowledgeCount");
const goatTotalCount = document.getElementById("goatTotalCount");
const goatDashboardLink = document.getElementById("goatDashboardLink");
const workspaceLayout = document.getElementById("program-workspace");
const workspacePanelIds = [
  "pusat-riset",
  "laporan-survei",
  "penjaminan-mutu",
  "pusat-survei",
  "ikk-prodi",
  "buku-pedoman",
  "kalender-akademik",
  "program-profile",
  "beasiswa",
  "pmb",
  "dokumen-sk",
  "lamsama",
  "roadmap-penelitian",
  "pks-moa",
  "fasilitas-pembelajaran",
  "kurikulum",
  "kolaborasi-pengajaran",
  "dokumen-kurikulum",
  "mata-kuliah",
  "silabus",
  "rps",
  "materi",
  "panduan-tesis",
  "pedoman-pendidikan",
  "panduan-ai",
  "evaluasi",
  "evaluasi-perkuliahan",
  "evaluasi-pbm",
  "evaluasi-project-mahasiswa-2026",
  "output-project-mahasiswa-2026",
  "lulusan",
  "tracer-studi",
  "stakeholder-survey",
  "mahasiswa",
  "sharing-session-alumni",
  "pkm",
  "hibah-riset",
  "publikasi-dosen",
  "kolaborasi-dosen-mahasiswa",
  "konsultasi-data-analysis",
  "special-moment",
  "video-testimoni",
  "web-s3",
  "s3-vision-mission",
  "s3-tujuan",
  "s3-profil",
  "s3-cpl",
  "s3-dokumen",
  "s3-survei",
  "s3-rps",
  "s3-panduan-disertasi",

  "komentar",
  "chatbot"
];
const curriculumPanelIds = [
  "kurikulum",
  "dokumen-kurikulum",
  "mata-kuliah",
  "silabus",
  "rps",
  "materi",
  "panduan-tesis",
  "pedoman-pendidikan",
  "panduan-ai"
];
const evaluationPanelIds = [
  "evaluasi",
  "evaluasi-perkuliahan",
  "evaluasi-pbm",
  "evaluasi-project-mahasiswa-2026",
  "output-project-mahasiswa-2026"
];
const learningProcessPanelIds = [...curriculumPanelIds, ...evaluationPanelIds, "lulusan"];
let activeWorkspaceProgram = "none";
let activePanelScrollTarget = "";
let pendingWorkspaceSelection = null;

const I18N = {
  id: {
    "obeTitle": "Matriks Keselarasan Profil Lulusan, PEO, dan CPL",
    "obeSubtitle": "Keterkaitan Profil Lulusan, Program Educational Objectives (PEO), dan Capaian Pembelajaran Lulusan (CPL) dalam kerangka Outcome-Based Education.",
    "obeIntro": "Program Studi Magister Statistika Terapan FMIPA Universitas Padjadjaran memiliki matriks keterkaitan antara Profil Lulusan, Program Educational Objectives (PEO), dan Capaian Pembelajaran Lulusan (CPL) sebagai bagian dari implementasi Outcome-Based Education (OBE). Matriks ini menunjukkan kesinambungan antara peran yang dipersiapkan bagi lulusan, pencapaian profesional yang diharapkan dalam 3–5 tahun setelah kelulusan, dan kemampuan yang harus dikuasai mahasiswa pada saat menyelesaikan program.",
    "obeEvidenceTitle": "Dokumentasi dan Evaluasi",
    "obeEvidence": "Matriks CPL, Profil Lulusan, dan PEO terdokumentasi dalam dokumen kurikulum Program Studi yang telah melalui pembahasan pada tingkat akademik/senat sesuai tata kelola yang berlaku, ditetapkan oleh pimpinan yang berwenang, serta dievaluasi secara berkala sebagai bagian dari siklus peningkatan mutu berkelanjutan.",
    "obeMethod": "Catatan pemetaan: PL–PEO mengikuti rancangan yang diberikan Program Studi. PEO–CPL merupakan interpretasi keselarasan berdasarkan rumusan PEO pada website dan CPL resmi, bukan salinan matriks penetapan. Alasan setiap hubungan dapat diperiksa melalui simbol pada tabel.",
    "obeDistinction": "Profil Lulusan menjelaskan peran yang dipersiapkan bagi lulusan; PEO menggambarkan pencapaian profesional 3–5 tahun setelah kelulusan; sedangkan CPL menunjukkan kemampuan yang harus dikuasai mahasiswa pada saat menyelesaikan program.",
    "obeCurriculum": "Kurikulum & Pembelajaran",
    "obeAssessment": "Asesmen",
    "obeImprove": "Evaluasi & Perbaikan Berkelanjutan",
    "obePlMatrix": "Profil Lulusan × PEO",
    "obePeoMatrix": "PEO × CPL",
    "obePl": "Profil Lulusan",
    "obeCpl": "CPL",
    "obeStrong": "Keterkaitan utama",
    "obeSupport": "Keterkaitan pendukung",
    "obeNone": "Tidak ada hubungan langsung yang substansial",
    "obeHint": "Geser untuk melihat seluruh matriks →",
    "obeHelp": "Arahkan kursor, fokuskan dengan Tab, atau klik simbol untuk membaca alasan keterkaitan. Tekan Escape untuk menutup.",
    "obeIntegrated": "Integrated OBE Alignment Matrix",
    "obeDerived": "Alur ini diturunkan dari dua matriks di atas. CPL yang ditampilkan merupakan gabungan jalur melalui PEO, bukan pengganti matriks langsung Profil Lulusan–CPL pada dokumen kurikulum. Arahkan kursor atau fokuskan kode untuk menyoroti jalurnya.",
    "obeFull": "Lihat Rumusan Lengkap CPL",
    "obeSource": "Sumber: Kurikulum OBE 2025 Edisi Revisi, Tabel 2.1 (Indonesia) dan Tabel 2.4 (Inggris). Rumusan disalin tanpa perubahan; kode tampilan CPL-1–CPL-7 setara dengan CPL1–CPL7 pada sumber.",
    "obeGovernance": "Dokumentasi, Penetapan, dan Evaluasi",
    "obeGov1": "Terdokumentasi",
    "obeGov1Text": "Matriks Profil Lulusan–PEO–CPL menjadi bagian dari dokumentasi Kurikulum OBE Program Studi.",
    "obeGov2": "Dibahas dan Ditetapkan",
    "obeGov2Text": "Dokumen kurikulum melalui mekanisme pembahasan akademik dan penetapan oleh pimpinan sesuai tata kelola Universitas/Fakultas.",
    "obeGov3": "Dievaluasi Berkala",
    "obeGov3Text": "Keselarasan Profil Lulusan, PEO, CPL, dan kurikulum dievaluasi melalui tracer study, survei pengguna lulusan, masukan stakeholder, evaluasi CPL, dan evaluasi kurikulum.",
    "obeLinks": "Dokumen dan Layanan Pendukung",
    "obeDoc": "Dokumen Kurikulum OBE",
    "obeReport": "Laporan PEO",
    "obeSurvey": "Survei Stakeholder/Pengguna Lulusan",
    "obeNoApproval": "Dokumen SK khusus penetapan matriks PEO–CPL belum ditemukan pada arsip yang ditelusuri. Tautan pengesahan khusus tidak ditampilkan.",
    "peoSubtitle": "Tujuan Pendidikan Program",
    "peoIntro": "Program Educational Objectives (PEO) menggambarkan pencapaian profesional yang diharapkan dari lulusan Program Studi Magister Statistika Terapan FMIPA Universitas Padjadjaran dalam 3–5 tahun setelah menyelesaikan studi.",
    "peoBadge": "3–5 Tahun Setelah Lulus",
    "peoPathVision": "Visi dan Misi",
    "peoPathGraduate": "Profil Lulusan",
    "peoPathCpl": "CPL",
    "peoReportTitle": "Laporan dan Evaluasi PEO",
    "peoReportPeriod": "Kurikulum OBE 2023 · Evaluasi 2025",
    "peoReadHtml": "Baca Laporan HTML",
    "peoReadPdf": "Buka Laporan PDF",
    "peoEvaluate": "Evaluasi PEO",
    "peo1Title": "Keunggulan Profesional",
    "peo1Text": "Dalam 3–5 tahun setelah lulus, lulusan mampu berkembang sebagai profesional di bidang statistika dan analitika data dengan menerapkan metode statistika lanjut, komputasi, dan teknologi data untuk memberikan solusi berbasis bukti terhadap permasalahan nyata.",
    "peo2Title": "Riset dan Inovasi",
    "peo2Text": "Dalam 3–5 tahun setelah lulus, lulusan mampu berkontribusi dalam penelitian, pengembangan, dan inovasi melalui penerapan dan/atau pengembangan metodologi statistika dan analitika data untuk menghasilkan pengetahuan dan solusi yang relevan bagi perkembangan ilmu pengetahuan dan kebutuhan masyarakat.",
    "peo3Title": "Kepemimpinan, Komunikasi, dan Kolaborasi",
    "peo3Text": "Dalam 3–5 tahun setelah lulus, lulusan mampu mengambil peran profesional yang semakin mandiri dan bertanggung jawab, berkomunikasi secara efektif, serta berkolaborasi dan/atau memimpin dalam tim multidisiplin untuk mendukung pengambilan keputusan berbasis data.",
    "peo4Title": "Etika dan Pengembangan Profesional Berkelanjutan",
    "peo4Text": "Dalam 3–5 tahun setelah lulus, lulusan menunjukkan integritas dan tanggung jawab profesional dalam penggunaan statistika dan data serta secara berkelanjutan mengembangkan kompetensinya melalui pembelajaran sepanjang hayat, pendidikan lanjut, sertifikasi, penelitian, dan/atau kegiatan profesional.",
    "peoRelation": "Profil Lulusan menjelaskan peran yang dipersiapkan bagi lulusan, sedangkan PEO menggambarkan pencapaian profesional yang diharapkan dalam 3–5 tahun setelah kelulusan. Pencapaian PEO dievaluasi secara berkala melalui tracer study, survei pengguna lulusan, masukan pemangku kepentingan, dan evaluasi kurikulum.",

    topbarCampus: "FMIPA Universitas Padjadjaran",
    topbarCurriculum: "Kurikulum OBE 2025 Edisi Revisi",
    navProfile: "Profil",
    navCurriculum: "Kurikulum",
    navDocs: "Dokumen",
    navVisionMission: "Visi Misi",
    navGraduateProfile: "Profil Lulusan",
    navPbmEvaluations: "Evaluasi",
    navGuide: "Panduan",
    navCourses: "Mata Kuliah",
    navMaterials: "Materi",
    navGraduates: "Lulusan",
    navTracer: "Tracer",
    navSpecialMoment: "Momen",
    navS3: "Web S3",
    navSyllabus: "Silabus",
    navRps: "RPS",
    navLectureEvaluations: "Monitoring",
    navComments: "Komentar",
    navChatbot: "Chatbot",
    navAsk: "Tanya Prodi",
    workspaceMenuTitle: "Menu Program",
    workspaceAcademicCalendar: "Kalender Akademik",
    workspaceProgramProfile: "Program Profile",
    workspaceScholarships: "Beasiswa",
    workspacePmb: "PMB",
    workspaceLamsama: "LAMSAMA",
    workspaceSkDocuments: "Dokumen SK",
    workspacePkm: "Program Pengabdian",
    workspaceResearchRoadmap: "Roadmap Penelitian",
    workspaceResearchGrants: "Hibah Riset Dosen",
    workspaceFacultyPublications: "Publikasi Dosen",
    workspaceFacultyStudentCollaboration: "Kolaborasi Dosen dan Mahasiswa",
    workspacePksMoa: "PKS-MoA",
    workspaceVisionMission: "Visi dan Misi",
    workspaceGraduateProfile: "Profil Lulusan",
    workspaceLearningProcess: "Proses Belajar Mengajar",
    programProfileCombinedTitle: "Profil lengkap S2 Statistika Terapan.",
    programProfileCombinedText: "Ringkasan profil program, visi misi, dan profil lulusan ditempatkan dalam satu panel agar informasi awal S2 langsung utuh saat dibuka.",
    milestoneKicker: "Milestone Program",
    milestoneTitle: "Perjalanan pengembangan S2 Statistika Terapan.",
    milestoneText: "Milestone program ditampilkan sebagai ringkasan visual perkembangan akademik, mutu, dan capaian Program S2 Statistika Terapan FMIPA Universitas Padjadjaran.",
    inspirationKicker: "Pesan dan Inspirasi",
    inspirationTitle: "Suara dari perjalanan akademik kami.",
    inspirationText: "Pesan, kenangan, dan semangat yang tumbuh bersama keluarga besar S2 Statistika Terapan.",
    inspirationPrevious: "Pesan sebelumnya",
    inspirationNext: "Pesan berikutnya",
    inspirationFirst: "Tampilkan gambar pertama",
    inspirationSecond: "Tampilkan gambar kedua",
    inspirationCollection: "MStat Moments",
    inspirationAlumniRole: "Alumni MStat",
    inspirationHeadRole: "Ketua Program Studi",
    inspirationOpenOriginal: "Buka pesan asli",
    inspirationRegionLabel: "Kumpulan pesan dan inspirasi",
    workspaceCurriculum: "Kurikulum",
    workspaceGraduatesOnly: "Lulusan",
    workspaceThesis: "Tesis",
    workspaceCurriculumDocs: "Dokumen Kurikulum",
    workspaceCourses: "Daftar Mata Kuliah",
    workspaceSyllabus: "Silabus Mata Kuliah",
    workspaceRps: "RPS Mata Kuliah",
    workspaceMaterials: "Materi Mata Kuliah",
    workspaceThesisGuide: "Panduan Tesis",
    workspaceAcademicGuide: "Panduan Akademik",
    workspaceEducationGuide: "Pedoman Pendidikan",
    workspaceAiGuide: "Panduan Penggunaan AI",
    workspaceThesisOnline: "Tesis Online",
    workspaceThesisOnlineGuide: "Pedoman Tesis Online",
    workspaceBackHome: "Kembali ke Tampilan Awal",
    workspaceEvaluation: "Evaluasi",
    workspaceLectureEvaluation: "Evaluasi Perkuliahan",
    workspacePbmEvaluation: "Evaluasi PBM-Dosen",
    workspaceGraduates: "Lulusan & Tesis",
    workspaceTracer: "Tracer Studi",
    workspaceStakeholderSurvey: "Stakeholder Survey",
    workspaceAlumniSharing: "Sharing Session Alumni",
    learningProcessKicker: "Proses Belajar Mengajar",
    learningProcessTitle: "Hirarki akademik dari kurikulum, evaluasi PBM, sampai layanan tesis.",
    learningProcessText: "Bagian ini disusun seperti pohon agar alur proses belajar mengajar terlihat jelas: fondasi kurikulum, umpan balik evaluasi PBM, dan layanan tesis online.",
    learningProcessCurriculumText: "Struktur kurikulum, dokumen resmi, daftar mata kuliah, silabus, RPS, materi, dokumen PBM 2024, dan Laporan OBE.",
    learningProcessEvaluationText: "Evaluasi proses belajar mengajar dan kinerja dosen per semester sebagai bahan penjaminan mutu akademik.",
    learningProcessGraduatesText: "Data lulusan, tesis, ringkasan kelulusan, dan capaian studi",
    learningProcessThesisText: "Akses sistem tesis, panduan penulisan, panduan pelaksanaan SUR-SKR-SAM, dan dokumentasi diskusi tesis.",
    academicAppsTitle: "Layanan Akademik Online",
    academicAppsIntro: "Pilih layanan sesuai kebutuhan: evaluasi pembelajaran, izin kuliah, atau pengelolaan tesis.",
    academicAppsAccount: "Gunakan akun Universitas Padjadjaran. Layanan dibuka di tab baru.",
    academicAppsEvaluation: "Evaluasi Pembelajaran",
    academicAppsEvaluationText: "Monitoring pelaksanaan perkuliahan untuk pertemuan 1–16.",
    academicAppsEvaluationAction: "Buka Evaluasi PBM",
    academicAppsPermission: "Izin Kuliah",
    academicAppsPermissionText: "Akses sistem pengajuan izin perkuliahan secara online.",
    academicAppsPermissionAction: "Ajukan Izin Kuliah",
    academicAppsThesis: "Tesis Online",
    academicAppsThesisText: "Log book, dokumen, jadwal, dan penilaian SUR, SKR, serta SAM.",
    academicAppsThesisAction: "Buka Tesis Online",
    academicAppsSupporting: "Layanan pendukung",
    academicAppsPortal: "Portal Aplikasi Pembelajaran",
    learningTreeRootLabel: "Peta Hirarki",
    learningTreeRootTitle: "Proses Belajar Mengajar",
    learningTreeRootText: "Akses akademik disusun seperti pohon: mulai dari kurikulum sebagai fondasi, evaluasi PBM sebagai umpan balik mutu, lalu layanan tesis sebagai ruang akhir perjalanan akademik mahasiswa.",
    learningTreeBranch1: "Cabang 01",
    learningTreeBranch2: "Cabang 02",
    learningTreeBranch3: "Cabang 03",
    learningTreeEvaluationTitle: "Evaluasi PBM",
    learningTreePbmSystemTitle: "Sistem Ijin Kuliah Online",
    learningTreePbmSystemText: "Akses layanan digital pendukung proses belajar mengajar.",
    learningTreeCurriculumSystemTitle: "Project-Based Learning",
    learningTreeCurriculumSystemText: "Akses layanan digital untuk penguatan kurikulum dan tindak lanjut proses belajar mengajar.",
    learningTreeOpenForm: "Buka Form",
    learningTreePbmDocs2024: "Dokumen PBM 2024",
    learningTreePbmDocs2024Text: "Arsip proses belajar mengajar tahun 2024",
    learningTreeOpenThesis: "Buka Sistem Tesis Online",
    learningTreeThesisOnlineText: "Log book, dokumen, jadwal, dan penilaian SUR-SKR-SAM",
    learningTreeThesisWriting: "Panduan Penulisan Tesis",
    learningTreeThesisProcess: "Panduan Pelaksanaan Tesis SUR, SKR, dan SAM",
    learningTreeThesisProcessText: "Tahapan seminar usulan, seminar kemajuan, dan sidang akhir magister",
    learningTreeThesisDiscussion: "Diskusi Tesis",
    learningTreeThesisDiscussionText: "Laporan HTML, materi kegiatan, dan video dokumentasi tesis",
    stakeholderSurveyKicker: "Stakeholder Survey",
    stakeholderSurveyTitle: "Masukan pemangku kepentingan untuk penguatan kurikulum dan mutu prodi.",
    stakeholderSurveyText: "Survey ini disiapkan untuk menghimpun pandangan dosen, mahasiswa, alumni, pengguna lulusan, mitra, dan pemangku kepentingan lain sebagai bahan evaluasi berkelanjutan Program S2 Statistika Terapan.",
    stakeholderSurveyTag1: "Kurikulum",
    stakeholderSurveyTag2: "Profil Lulusan",
    stakeholderSurveyTag3: "Mutu Pembelajaran",
    stakeholderSurveyStatus: "Form aktif",
    stakeholderSurveyOpen: "Buka Stakeholder Survey",
    stakeholderDashboardKicker: "Dashboard Hasil Survei",
    stakeholderDashboardTitle: "Dashboard hasil survei stakeholder kurikulum dan AI.",
    stakeholderDashboardText: "Ringkasan interaktif ini merangkum masukan stakeholder terkait relevansi AI, kebutuhan dunia kerja, praktik pembelajaran, dan etika penggunaan AI untuk penguatan kurikulum.",
    stakeholderDashboardMetricRespondents: "Responden",
    stakeholderDashboardMetricAi: "Relevansi AI",
    stakeholderDashboardMetricWork: "Kebutuhan kerja",
    stakeholderDashboardOpen: "Buka dashboard penuh",
    stakeholderDashboardPreviewLabel: "Pratinjau dashboard",
    workspaceStudentAchievements: "Prestasi Mahasiswa",
    studentAdvisingKicker: "Berita Perwalian",
    studentAdvisingTitle: "Dokumentasi perwalian mahasiswa per angkatan.",
    studentAdvisingText: "Berita perwalian disusun sebagai arsip kegiatan akademik, arahan studi, dan penguatan komunikasi antara program studi dengan mahasiswa.",
    studentAdvisingTotal: "7 berita tersedia",
    studentAdvisingCohortLabel: "Angkatan",
    studentAdvising2026S1Title: "Perwalian Semester 1 Ganjil 2026/2027",
    studentAdvising2026S1Text: "Perwalian mahasiswa baru untuk penguatan kesiapan studi, pemahaman kurikulum, dan ritme akademik semester pertama.",
    studentAdvising2025S1Title: "Perwalian Semester 1 Ganjil 2025/2026",
    studentAdvising2025S1Text: "Arahan awal studi, adaptasi akademik, dan penguatan kesiapan mahasiswa baru.",
    studentAdvising2025S2Title: "Perwalian Semester 2 Genap 2025/2026",
    studentAdvising2025S2Text: "Evaluasi kemajuan belajar dan penyiapan strategi studi semester berikutnya.",
    studentAdvising2025S3Title: "Perwalian Bersama Semester 3 Ganjil 2026/2027",
    studentAdvising2025S3Text: "Penguatan rencana tesis, ritme penyelesaian studi, dan monitoring akademik.",
    studentAdvising2024S1Title: "Perwalian Semester 1 Ganjil 2024/2025",
    studentAdvising2024S1Text: "Pendampingan awal untuk memahami budaya akademik dan rencana studi magister.",
    studentAdvising2024S2Title: "Perwalian Semester 2 Genap 2024/2025",
    studentAdvising2024S2Text: "Refleksi capaian semester dan penajaman pilihan akademik menuju tahap riset.",
    studentAdvising2024S3Title: "Perwalian Angkatan 2024 Semester 3",
    studentAdvising2024S3Text: "Monitoring kesiapan tesis, publikasi, dan penyelesaian studi tepat waktu.",
    alumniSharingKicker: "Sharing Session Alumni",
    alumniSharingTitle: "Pengalaman alumni menjadi ruang belajar bersama.",
    alumniSharingText: "Rangkaian sesi yang mempertemukan mahasiswa dengan alumni untuk membahas keahlian statistik, pengembangan karier, riset, dan pengalaman profesional.",
    alumniSharingSpeakers: "Narasumber",
    alumniSharingPeriod: "Periode kegiatan",
    alumniSharingTopics: "Topik utama",
    alumniSharingFeatured: "Alumni Berprestasi",
    alumniSharingTalk: "Ngobrol Bareng Alumni",
    alumniSharingInspiration: "Inspirasi Alumni",
    alumniSharingSeminar: "Seminar Series Alumni",
    alumniSharingDate: "Tanggal",
    alumniSharingTime: "Waktu",
    alumniSharingFormat: "Format",
    alumniSharingFocus: "Fokus",
    alumniSharingClassroom: "Kelas tatap muka",
    alumniSharingLeivinaText: "Sesi berbagi strategi publikasi bereputasi dari alumni berprestasi, mulai dari penajaman ide riset, pemilihan jurnal, hingga pembelajaran dari proses publikasi Scopus Q1.",
    alumniSharingNaimaText: "Sesi ini memperkenalkan dasar text analysis dalam data science, mulai dari pengolahan teks hingga pemanfaatannya untuk menghasilkan insight berbasis data.",
    alumniSharingYogaText: "Percakapan alumni tentang membangun karier, memanfaatkan AI, dan menerjemahkan kompetensi statistika terapan menjadi peluang profesional setelah lulus.",
    alumniSharingDilaText: "Sesi inspiratif mengenai perjalanan akademik dan profesional alumni, termasuk strategi menyiapkan riset yang mampu menembus publikasi bereputasi Q1.",
    alumniSharingAgusText: "Seminar ini membahas model simultan spasial untuk menganalisis keterkaitan antarwilayah dan penerapannya pada persoalan statistik nyata.",
    studentAchievementKicker: "Prestasi Mahasiswa",
    studentAchievementTitle: "Karya, kompetisi, dan publikasi yang menjadi kebanggaan prodi.",
    studentAchievementText: "Ruang apresiasi untuk mahasiswa dan lulusan muda S2 Statistika Terapan yang menguatkan reputasi akademik melalui publikasi bereputasi, capaian wisuda, dan kompetisi data.",
    studentAchievementStatPublication: "Publikasi bereputasi",
    studentAchievementStatGraduate: "Wisudawan terbaik",
    studentAchievementStatCompetition: "Kompetisi analitik",
    studentAchievementCompetitionBadge: "Kompetisi Data",
    studentAchievementCompetitionLabel: "Capaian Kompetisi",
    studentAchievementDatathonTitle: "Juara Harapan 3 Datathon Jabar Georestart 2024",
    studentAchievementDatathonText: "Laila Budianti, Dila Fitriani Azuri, dan Widi Wildani Alfarisi membawa semangat kolaborasi statistika terapan dalam kompetisi analitik berbasis data wilayah Jawa Barat.",
    studentAchievementGraduateBadge: "Wisuda",
    studentAchievementGraduateLabel: "Wisudawan Terbaik",
    studentAchievementTafiaText: "Mahasiswa fast track angkatan 2022 yang meraih predikat pujian dan menjadi wisudawan terbaik Program Magister, disertai tiga publikasi internasional terindeks Scopus Q1.",
    studentAchievementQ1Badge: "Q1",
    studentAchievementPublicationLabel: "Publikasi Bereputasi",
    studentAchievementArmeliaText: "Publikasi ilmiah bereputasi Top Ten Q1 tentang pengembangan metode EBLUP-FH multivariat untuk estimasi pengeluaran rumah tangga.",
    studentAchievementLeivinaText: "Berhasil mempublikasikan artikel penelitian pada jurnal Risk Management and Healthcare Policy tentang ketimpangan intervensi stunting di wilayah perkotaan.",
    studentAchievementKikiText: "Bersama tim peneliti, mempublikasikan paper pada International Journal of Data and Network Science tentang machine learning spasial untuk pemodelan stunting.",
    pmbKicker: "Penerimaan Mahasiswa Baru",
    pmbTitle: "PMB S2 Statistika Terapan Angkatan 2026.",
    pmbText: "Informasi penerimaan mahasiswa baru, dokumentasi orientasi, wawancara, dan hasil survei calon mahasiswa disusun dalam satu blok agar mudah diakses calon mahasiswa, dosen, dan pengelola program.",
    pmbMainDocTitle: "S2 Statistika Terapan FMIPA Unpad Sambut Mahasiswa Baru Angkatan 2026",
    pmbMainDocText: "Dokumen naratif PMB 2026 memuat rangkaian penerimaan tingkat fakultas, orientasi Program Studi, strategi studi 1,5 tahun, serta dokumentasi ramah tamah di Kiara Payung.",
    pmbInterviewTitle: "Laporan dan Dokumentasi Wawancara",
    pmbInterviewText: "Dokumentasi tiga sesi wawancara calon mahasiswa melalui jalur Mahasiswa Berprestasi, Fast Track, Reguler, KNB, dan Kerja Sama.",
    pmbSurveyTitle: "Hasil Survei Mengenal S2 Statistika Terapan",
    pmbSurveyText: "Ringkasan 44 responden, minat diskusi, pilihan program, afiliasi institusi, dan dinamika respons tahun 2026.",
    pmbOpenMainDoc: "Buka Dokumen PMB 2026",
    pmbOpenArchive: "Buka Arsip PMB",
    pmbOpenReport: "Buka laporan",
    pmbOpenDashboard: "Buka dashboard",
    pmbAsk: "Tanyakan PMB ke chatbot",
    pmbStatsMain: "Dokumen utama",
    pmbStatsArchive: "Arsip PMB",
    pmbStatsSurvey: "Survei calon mahasiswa",
    workspaceSpecialMoment: "Special Moment",
    workspaceTestimonials: "Video Testimoni",
    sidebarVideoKicker: "Video Profil",
    sidebarVideoTitle: "S2 Statistika FMIPA UNPAD",
    sidebarVisionVideoKicker: "Video Visi Misi",
    sidebarVisionVideoTitle: "Visi dan Misi S2 Statistika Terapan",
    workspaceS3: "Web S3 Statistika",
    workspaceS3Overview: "Ringkasan S3",
    workspaceS3VisionMission: "Visi dan Misi",
    workspaceComments: "Komentar & Jejak",
    workspaceChatbot: "Chatbot Prodi",
    heroKicker: "Program Pascasarjana",
    heroTitle: "Pasca Sarjana Statistika FMIPA UNPAD",
    heroLead: "Portal akademik terpadu untuk Program S2 Statistika Terapan dan Program S3 Statistika FMIPA Universitas Padjadjaran.",
    heroAsk: "Tanya Chatbot",
    heroCurriculum: "Lihat Kurikulum",
    heroS3: "Web S3",
    frontS2Title: "S2 Statistika Terapan",
    frontS2Accreditation: "Akreditasi UNGGUL",
    frontS2Text: "Informasi Kurikulum OBE 2025 Edisi Revisi, beasiswa, laporan LAMSAMA, dokumen SK, prestasi mahasiswa, Program Pengabdian, hibah riset dan publikasi dosen, jejaring PKS-MoA, silabus, RPS, materi kuliah, pedoman pendidikan, panduan akademik, panduan AI, panduan tesis, lulusan, dan tracer study.",
    frontS2Meta: "Magister",
    frontS2Open: "Buka Informasi S2",
    frontS3Title: "S3 Statistika",
    frontS3Text: "Informasi Program Doktor Statistika: visi, misi, tujuan, profil lulusan, CPL, dokumen akademik, dan katalog RPS S3 berbasis PDF.",
    frontS3Meta: "Doktor",
    frontS3Open: "Buka Informasi S3",
    frontS2MenuTitle: "Menu Program Informasi S2 Statistika Terapan",
    frontS3MenuTitle: "Menu Program Informasi S3 Statistika",
    statSks: "SKS S2 Statistika Terapan",
    statSchemes: "SKS S3 Statistika",
    statAreas: "RPS S2 tersedia",
    statCurriculum: "RPS S3 tersedia",
    profileKicker: "Profil Program",
    profileTitle: "Pusat pendidikan magister statistika yang unggul dalam pendidikan dan riset.",
    profileText: "Program ini menyiapkan lulusan yang mampu mengembangkan metode statistika, mengelola riset, dan menerapkan analisis data pada masalah nyata melalui pendekatan interdisipliner.",
    aeeLabel: "AEE",
    aeeText: "Kelulusan 4 tahun terakhir 100% tepat waktu.",
    pillBusiness: "Bisnis dan Industri",
    pillSocial: "Sosial",
    pillActuarial: "Aktuaria",
    pillBiostat: "Biostatistik",
    pillDataScience: "Sains Data",
    visionMissionKicker: "Visi dan Misi",
    visionMissionTitle: "Arah pengembangan Program Magister Statistika Terapan.",
    visionMissionText: "Visi dan misi program studi dirangkum dari dokumen Kurikulum OBE 2025 Edisi Revisi sebagai dasar penyelenggaraan pendidikan, riset, kerja sama, dan publikasi ilmiah.",
    visionLabel: "Visi",
    visionTitle: "Menjadi pusat pendidikan Magister Statistika yang unggul.",
    visionText: "Menjadi pusat pendidikan Magister Statistika yang unggul dalam pendidikan dan riset, diakui secara internasional, serta memberikan dampak nyata bagi masyarakat, khususnya dalam bidang statistika bisnis industri, statistika sosial, aktuaria, biostatistik, dan sains data.",
    missionLabel: "Misi",
    missionTitle: "Pendidikan, riset, kerja sama, dan publikasi ilmiah.",
    mission1: "Menyelenggarakan pendidikan dan pembelajaran Magister Statistika dengan fokus pada pengembangan dan penerapan statistika di bidang bisnis industri, sosial, aktuaria, biostatistik, dan sains data.",
    mission2: "Melaksanakan penelitian yang mendukung pengembangan statistika dan memberikan dampak positif bagi masyarakat.",
    mission3: "Menjalin kerja sama dalam bidang pendidikan dan penelitian dengan berbagai pihak di tingkat nasional maupun internasional.",
    mission4: "Mendorong publikasi ilmiah bereputasi sebagai kontribusi program studi pada pengembangan keilmuan.",
    visionSourceTitle: "Sumber",
    visionSourceText: "Dokumen Kurikulum OBE 2025 Edisi Revisi Program Magister Statistika Terapan.",
    curriculumKicker: "Struktur Kurikulum",
    curriculumTitle: "Struktur 42 SKS dengan jalur kuliah, riset, dan RPL.",
    curriculumText: "Kurikulum OBE 2025 Edisi Revisi dirancang untuk memperkuat penguasaan teori, kemampuan analitik, kompetensi riset, rekognisi pembelajaran, dan publikasi ilmiah.",
    curriculumHubKicker: "Kurikulum",
    curriculumHubTitle: "Pusat akses Kurikulum S2 Statistika Terapan.",
    curriculumHubText: "Struktur kurikulum, dokumen resmi, daftar mata kuliah, silabus, RPS, materi, dan panduan akademik ditempatkan dalam satu pintu akses agar lebih mudah ditelusuri.",
    curriculumHubStructure: "Struktur Kurikulum",
    curriculumHubStructureText: "Jalur kuliah, riset, RPL, dan beban SKS",
    curriculumHubDocsText: "Arsip PDF kurikulum 2020-2025 Revisi",
    curriculumHubCoursesText: "Daftar mata kuliah, SKS, dan kelompok",
    curriculumHubSyllabusText: "Deskripsi, bahan kajian, dan referensi",
    curriculumHubRpsText: "Dokumen RPS wajib dan pilihan",
    curriculumHubMaterialsText: "Materi HTML, ringkasan, dan kontrak",
    curriculumHubThesisText: "Penulisan dan pelaksanaan tesis",
    curriculumHubAcademicGuideText: "Pedoman Akademik 2022-2025",
    curriculumHubEducationGuideText: "Pedoman Akademik 2022-2025 dan Pedoman Pendidikan 2026-2030",
    curriculumHubAiGuideText: "Panduan dan peraturan penggunaan AI generatif",
    curriculumHubThesisOnlineText: "Log book, dokumen, jadwal, dan penilaian SUR-SKR-SAM",
    workspaceObeReport: "Laporan OBE",
    curriculumHubObeReportText: "Laporan pendukung implementasi Kurikulum OBE",
    curriculumHubThesisOnlineGuideText: "Panduan penggunaan sistem Tesis Online dua bahasa",
    curriculumInfographicKicker: "Kurikulum OBE",
    curriculumInfographicTitle: "Kurikulum OBE 2025 Edisi Revisi",
    curriculumInfographicText: "Ringkasan visual struktur 42 SKS, jalur kuliah dan riset, bidang keahlian, profil lulusan, CPL, RPL, serta komponen pembelajaran.",
    curriculumInfographicOpen: "Buka Infografis Penuh",
    evaluationHubKicker: "Evaluasi",
    evaluationHubTitle: "Pusat akses evaluasi akademik S2.",
    evaluationHubText: "Evaluasi akademik dan galeri output project mahasiswa ditempatkan dalam satu pintu akses agar mudah ditemukan.",
    evaluationHubLectureText: "Monitoring pelaksanaan perkuliahan sesi 1-16 dan form evaluasi mahasiswa",
    evaluationHubPbmText: "Arsip evaluasi proses belajar mengajar dan kinerja dosen per semester",
    workspaceProjectEvaluation: "Evaluasi Project Mahasiswa 2026",
    evaluationHubProjectText: "Form evaluasi project Epidemiologi, Analisis Spasial, dan Pembelajaran Mesin",
    projectEvalKicker: "Evaluasi Project Mahasiswa",
    projectEvalTitle: "Form evaluasi project mata kuliah 2026.",
    projectEvalText: "Pilih mata kuliah untuk membuka form penilaian project mahasiswa. Setiap tautan mengarah langsung ke formulir evaluasi yang sesuai.",
    projectEvalPeriod: "Periode",
    projectEvalCourseLabel: "Mata Kuliah",
    projectEvalEpidemiology: "Epidemiologi",
    projectEvalEpidemiologyText: "Evaluasi project mahasiswa pada mata kuliah Epidemiologi.",
    projectEvalSpatial: "Analisis Spasial",
    projectEvalSpatialText: "Evaluasi paper dan project mahasiswa pada mata kuliah Analisis Spasial.",
    projectEvalMachineLearning: "Pembelajaran Mesin",
    projectEvalMachineLearningText: "Evaluasi makalah dan project mahasiswa pada mata kuliah Pembelajaran Mesin.",
    projectEvalOpen: "Buka Form Evaluasi",
    workspaceProjectOutput: "Output Project Mahasiswa 2026",
    evaluationHubOutputText: "Galeri 37 Shiny Apps dan makalah mahasiswa dari tiga mata kuliah",
    projectOutputKicker: "Output Project Mahasiswa",
    projectOutputTitle: "Galeri karya mahasiswa 2026.",
    projectOutputText: "Jelajahi aplikasi interaktif Shiny dan makalah RPubs dari mata kuliah Analisis Spasial, Epidemiologi, dan Pembelajaran Mesin.",
    projectOutputWorks: "Karya unik",
    projectOutputPapers: "Makalah RPubs",
    projectOutputItems: "karya",
    projectOutputApps: "aplikasi interaktif",
    projectOutputCourse: "Mata Kuliah",
    projectOutputRpubsTitle: "Makalah RPubs",
    projectOutputPapersShort: "makalah",
    projectOutputOpen: "Buka karya",
    projectOutputNote: "Tautan identik ditampilkan satu kali agar daftar tetap ringkas dan mudah ditelusuri.",
    lectureEvalKicker: "Evaluasi Pelaksanaan Perkuliahan",
    lectureEvalTitle: "Monitoring perkuliahan setiap sesi 1-16.",
    lectureEvalText: "Blok ini berisi laporan evaluasi pelaksanaan perkuliahan per sesi/pertemuan. Ini berbeda dari Evaluasi PBM-Dosen yang dilakukan pada akhir semester.",
    lectureEvalCtaLabel: "Form Monitoring Mahasiswa",
    lectureEvalCtaText: "Isi Evaluasi Ganjil MStat",
    lectureEvalCountLabel: "laporan HTML",
    lectureEvalAsk: "Tanyakan Evaluasi Perkuliahan ke chatbot",
    lectureEvalArchive: "Laporan HTML",
    lectureEvalSessions: "Sesi",
    lectureEvalMonitoring: "Monitoring mahasiswa",
    lectureEvalOpenHtml: "Buka Laporan HTML",
    navAcademicCalendar: "Kalender",
    academicKicker: "Kalender Akademik",
    academicTitle: "Semester Gasal 2026/2027 dalam satu infografis.",
    academicText: "Ringkasan kegiatan akademik Universitas Padjadjaran untuk masa penerimaan mahasiswa baru, perkuliahan, administrasi, ujian, nilai, wisuda, dan akhir semester.",
    academicOpenPdf: "Buka Kalender Akademik UNPAD 2026",
    academicSemesterLabel: "Semester Gasal",
    academicPdfBadge: "Dokumen PDF resmi tersedia",
    accreditationKicker: "Akreditasi S2",
    accreditationTitle: "S2 Statistika Terapan FMIPA UNPAD",
    accreditationText: "Terakreditasi Unggul oleh LAMSAMA sebagai pengakuan atas mutu akademik Program Magister Statistika Terapan.",
    accreditationView: "Lihat sertifikat penuh",
    accreditationNumber: "Nomor sertifikat",
    accreditationValidUntil: "Berlaku sampai",
    academicSummaryClasses: "Perkuliahan",
    academicSummaryMidterm: "Ujian Tengah Semester",
    academicSummaryFinal: "Ujian Akhir Semester",
    academicSummaryGraduation: "Wisuda",
    academicAugOrientation: "Orientasi mahasiswa baru",
    academicAugPmb: "Prosesi penerimaan mahasiswa baru",
    academicAugKrs: "Pengisian KRS mahasiswa baru",
    academicAugClassStart: "Perkuliahan tahap pertama dimulai",
    academicAugMonev: "Monev data semester untuk pelaporan PDDIKTI",
    academicAugPkrs: "Masa perubahan KRS",
    academicSepDies: "Dies Natalis Universitas Padjadjaran",
    academicSepLeaveSk: "Batas akhir SK Dekan tentang cuti",
    academicSepStatus: "Batas akhir penetapan status mahasiswa",
    academicOctMidterm: "Ujian Tengah Semester",
    academicOctPddikti: "Pelaporan PDDIKTI semester genap sebelumnya",
    academicOctGradDeadline: "Batas akhir pendaftaran Wisuda Gelombang I",
    academicOctClassResume: "Perkuliahan tahap kedua",
    academicNovGraduation: "Prosesi Wisuda Gelombang I",
    academicDecFinal: "Ujian Akhir Semester",
    academicDecGrades: "Pengumuman hasil ujian akhir semester",
    academicJanPayment: "Pembayaran uang kuliah semester genap",
    academicJanSchedule: "Unggah jadwal perkuliahan semester genap",
    academicJanGradeProgram: "Perubahan Nilai T tingkat program studi",
    academicJanGradDeadline: "Batas akhir pendaftaran Wisuda Gelombang II",
    academicJanLeaveRequest: "Batas akhir permohonan cuti/penghentian studi sementara",
    academicJanGradeFaculty: "Perubahan Nilai T tingkat fakultas",
    academicJanAdvising: "Masa bimbingan akademik",
    academicFebGraduation: "Prosesi Wisuda Gelombang II",
    academicFebEnd: "Batas akhir Semester Gasal",
    academicSourceTitle: "Sumber kalender",
    academicSourceText: "Disarikan dari Kalender Kegiatan Akademik Universitas Padjadjaran Tahun 2026/2027.",
    courseworkTitle: "Magister Berbasis Kuliah",
    coursework1: "21 SKS mata kuliah wajib.",
    coursework2: "9 SKS mata kuliah pilihan.",
    coursework3: "12 SKS tesis: SUR 2 SKS, SKR 4 SKS, Sidang Akhir Magister 6 SKS.",
    researchTitle: "Magister Berbasis Riset",
    research1: "12 SKS mata kuliah wajib.",
    research2: "9 SKS keterampilan dan 9 SKS publikasi.",
    research3: "12 SKS tesis dengan fokus penelitian inovatif dan diseminasi ilmiah.",
    rplTitle: "Rekognisi Pembelajaran Lampau",
    rpl1: "Rekognisi capaian pembelajaran formal, nonformal, informal, atau pengalaman kerja.",
    rpl2: "Mata kuliah yang dapat direkognisi mengikuti tabel RPL Kurikulum OBE 2025 Edisi Revisi.",
    rpl3: "Mata kuliah tesis dan fondasi tertentu tetap ditempuh di prodi.",
    curriculumDocsKicker: "Dokumen Kurikulum",
    curriculumDocsTitle: "Arsip dokumen kurikulum 2020-2025 Revisi",
    curriculumDocsText: "Dokumen kurikulum dan naskah akademik ditempatkan sebagai rujukan resmi dan arsip akademik. Kurikulum terbaru tersedia sebagai PDF dan versi web.",
    curriculumDocsCountLabel: "dokumen kurikulum/naskah akademik",
    curriculumDocsAsk: "Tanyakan dokumen ke chatbot",
    lamsamaKicker: "LAMSAMA",
    lamsamaTitle: "Dokumen akreditasi LAMSAMA S2 Statistika Terapan.",
    lamsamaText: "Arsip hasil asesmen, pemantauan mutu, dan tindak lanjut akreditasi bersama Lembaga Akreditasi Mandiri Sains Alam dan Ilmu Formal.",
    lamsamaPeriodLabel: "Periode laporan",
    lamsamaCountLabel: "dokumen PDF",
    lamsamaAssessmentLabel: "Asesmen lapangan",
    lamsamaAsk: "Tanyakan LAMSAMA ke chatbot",
    lamsamaAccreditation2027: "Verifikasi Data S2 Statistika Terapan",
    lamsamaUpdateData: "Update Data LAMSAMA",
    lamsamaLoginNote: "Akses internal: halaman berikutnya akan meminta email dan password khusus.",
    lamsamaYearLabel: "Tahun laporan",
    lamsamaSequenceLabel: "Tahun ke-",
    lamsamaArchive: "Laporan Akreditasi",
    lamsamaOpen: "Buka laporan PDF",
    lamsamaAskDocument: "Tanya chatbot",
    lamsamaAssessmentDoc: "Dokumen asesmen",
    noLamsamaReports: "Dokumen LAMSAMA belum tersedia.",
    skDocKicker: "Dokumen SK",
    skDocTitle: "Arsip surat keputusan pengelola dan penjaminan mutu.",
    skDocText: "Kumpulan dokumen resmi yang mendukung struktur pengelolaan, kepemimpinan fakultas, dan sistem penjaminan mutu Program S2 Statistika Terapan FMIPA Universitas Padjadjaran.",
    skDocSummaryLabel: "Sub-blok",
    skDocManagerLabel: "Dokumen Pengelola",
    skDocCountLabel: "dokumen PDF",
    skDocManagerBadge: "Dokumen Pengelola",
    skDocManagerTitle: "SK Pengelola Program, Fakultas, dan Penjaminan Mutu",
    skDocManagerText: "Dokumen ditata sebagai arsip publik agar mudah dilacak saat dibutuhkan untuk tata kelola, akreditasi, evaluasi mutu, dan administrasi program studi.",
    skDocUpdated: "Diperbarui 31 Agustus 2026",
    skDocOpen: "Buka Dokumen",
    pkmKicker: "Program Pengabdian",
    pkmTitle: "Arsip kegiatan pengabdian berbasis statistika terapan.",
    pkmText: "Blok ini menghimpun laporan kegiatan Program Pengabdian sebagai dokumentasi kontribusi akademik, penerapan statistika, dan kolaborasi program studi dengan masyarakat.",
    pkmSummaryLabel: "Dokumen tersedia",
    pkmSummaryText: "laporan PDF",
    pkmFocusLabel: "Fokus kegiatan",
    pkmFocusText: "Pengabdian kepada masyarakat berbasis statistika terapan",
    pkmAsk: "Tanyakan Program Pengabdian ke chatbot",
    pkmArchive: "Laporan PKM",
    pkmPeriodLabel: "Periode",
    pkmFocusCardLabel: "Fokus",
    pkmOpen: "Buka laporan PDF",
    pkmAskDocument: "Tanya chatbot",
    noPkmReports: "Laporan Program Pengabdian belum tersedia.",
    roadmapKicker: "Roadmap Penelitian",
    roadmapTitle: "Arah riset S2 Statistika Terapan yang terstruktur dan berdampak.",
    roadmapText: "Dokumen roadmap penelitian menjadi rujukan pengembangan tema riset, kolaborasi dosen-mahasiswa, publikasi ilmiah, dan kontribusi keilmuan program studi.",
    roadmapOpenHtml: "Buka Roadmap HTML",
    roadmapOpenPdf: "Buka PDF Final",
    roadmapYearLabel: "Tahun dokumen",
    roadmapFormatLabel: "Format",
    roadmapFormatValue: "Bilingual",
    roadmapStatusLabel: "Status",
    roadmapStatusValue: "Final",
    roadmapAxisBadge: "Peta arah riset",
    roadmapAxisTitle: "Fokus penelitian disusun untuk menguatkan VMTS, kurikulum OBE, dan rekam jejak publikasi.",
    roadmapAxisMethod: "Pengembangan metode statistika",
    roadmapAxisComputation: "Komputasi, AI, dan sains data",
    roadmapAxisApplied: "Aplikasi kesehatan, sosial, industri, dan lingkungan",
    roadmapAxisPublication: "Publikasi, kolaborasi, dan diseminasi ilmiah",
    grantKicker: "Hibah Riset Dosen",
    grantTitle: "Portofolio riset yang tumbuh dari data, kolaborasi, dan dampak.",
    grantText: "Dokumentasi hibah dan pendanaan riset dosen Statistika FMIPA UNPAD, meliputi pengembangan metode, kesehatan, lingkungan, teknologi, sosial, aktuaria, dan kecerdasan artifisial.",
    grantTotalLabel: "Kegiatan riset",
    grantFundingLabel: "Total pendanaan",
    grantDocumentLabel: "Kontrak terbatas",
    grantAllYears: "Semua Tahun",
    grantSearchLabel: "Cari hibah riset",
    grantSearchPlaceholder: "Cari peneliti, judul, skema, atau sumber dana",
    grantDownloadSource: "Data kontrak khusus admin",
    grantAccessNotice: "Kontrak dosen tahun 2023–2026 tersedia pada blok Arsip Kontrak di bawah. Dokumen lainnya mengikuti ketentuan akses masing-masing.",
    grantShownLabel: "kegiatan ditampilkan",
    grantResearcherLabel: "Peneliti utama",
    grantSchemeLabel: "Skema riset",
    grantFundingSourceLabel: "Sumber dana",
    grantContractLabel: "Nomor kontrak",
    grantAmountLabel: "Nilai pendanaan",
    grantOpenDocument: "Dokumen khusus admin",
    grantDocumentUnavailable: "Kontrak belum tersedia",
    grantNotListed: "Tidak dicantumkan",
    grantNoResults: "Tidak ada hibah riset yang cocok dengan pencarian.",
    publicationKicker: "Publikasi Dosen",
    publicationTitle: "Jejak publikasi yang memperkuat kontribusi Statistika.",
    publicationText: "Ringkasan publikasi dosen Statistika FMIPA UNPAD yang berhasil dihimpun dari sumber publik SINTA untuk periode 2022–2026.",
    publicationTotalLabel: "Publikasi terhimpun",
    publicationFacultyLabel: "Profil dosen",
    publicationPeriodLabel: "Periode data",
    publicationSheetKicker: "Ringkasan Workbook",
    publicationSheetTitle: "Ikhtisar dari setiap sheet data.",
    publicationOpenWorkbook: "Buka workbook Excel",
    publicationYearKicker: "Tren Tahunan",
    publicationYearTitle: "Publikasi per tahun",
    publicationIndexKicker: "Sumber Indeks",
    publicationIndexTitle: "Komposisi sumber publik",
    publicationCategoryKicker: "Kategori",
    publicationCategoryTitle: "SINTA dan kuartil Scopus",
    publicationDataNote: "Data merupakan versi publik terverifikasi. Publikasi penuh yang berada di balik SINTA Insight atau login resmi mungkin belum tercakup.",
    publicationViewRecords: "Daftar Publikasi",
    publicationViewFaculty: "Profil Dosen",
    publicationAllYears: "Semua Tahun",
    publicationSearchLabel: "Cari publikasi atau dosen",
    publicationSearchPlaceholder: "Cari judul, dosen, jurnal, kategori, atau ID",
    publicationRecordsShown: "publikasi ditampilkan",
    publicationFacultyShown: "profil dosen ditampilkan",
    publicationSheetLabel: "Sheet",
    publicationLecturerLabel: "Dosen",
    publicationVenueLabel: "Jurnal / prosiding",
    publicationIndexSourceLabel: "Sumber indeks",
    publicationSintaScoreLabel: "SINTA Score 3Yr",
    publicationHIndexLabel: "H-Index Scopus",
    publicationCapturedLabel: "Publikasi terhimpun",
    publicationSintaIdLabel: "SINTA ID",
    publicationScopusIdLabel: "Scopus ID",
    publicationOpenSinta: "Buka profil SINTA",
    publicationNoRecords: "Tidak ada publikasi yang cocok dengan filter.",
    publicationNoFaculty: "Tidak ada profil dosen yang cocok dengan filter.",
    collabPublicationKicker: "Kolaborasi Dosen dan Mahasiswa",
    collabPublicationTitle: "Publikasi bersama sebagai budaya riset program studi.",
    collabPublicationText: "Telusuri publikasi bersama mahasiswa S2 Statistika Terapan dan dosen. Cari nama penulis, pilih tahun, dan buka tautan publikasinya.",
    collabPublicationMetricInteractive: "Katalog interaktif",
    collabPublicationMetricArchive: "Arsip dokumen",
    collabPublicationBadge: "Publikasi Bersama",
    collabPublicationReportTitle: "Dashboard Publikasi Bersama S2 Statistika Terapan Unpad",
    collabPublicationReportText: "Jelajahi publikasi berdasarkan dosen, mahasiswa, tahun, dan topik. Lihat pie chart bidang riset, tren tahunan, serta 144 pasangan unik dosen–mahasiswa. Tautan karya dan bukti sumber tersedia di katalog; PDF merupakan arsip laporan sebelumnya.",
    collabPublicationOpenHtml: "Buka Dashboard Kolaborasi",
    collabPublicationOpenPdf: "Buka Arsip PDF",
    collabPublicationVisualLabel: "Ekosistem Riset",
    collabPublicationVisualTitle: "Peta publikasi dan kolaborasi dosen–mahasiswa.",
    collabPublicationVisualVerified: "Publikasi dihitung",
    collabPublicationVisualTopics: "Topik utama riset",
    collabPublicationScope: "66 entri katalog; 65 dihitung dan 1 perlu verifikasi tanggal terbit. Topik ditelaah dari judul; data 2026 belum setahun penuh.",
    collabPublicationVisualPeriod: "Rentang data",
    collabPublicationVisualFaculty: "Dosen",
    collabPublicationVisualFacultyRole: "18 dosen penulis",
    collabPublicationVisualStudent: "Mahasiswa",
    collabPublicationVisualStudentRole: "62 mahasiswa penulis",
    collabPublicationVisualMethod: "Metodologi",
    collabPublicationVisualDissemination: "Diseminasi",
    collabHkiBadge: "Hak Kekayaan Intelektual",
    collabHkiTitle: "Luaran HKI dari riset mahasiswa bersama dosen.",
    collabHkiText: "Dokumentasi sertifikat pencatatan ciptaan untuk aplikasi statistik, komputasi, dan data science yang dikembangkan dari kolaborasi mahasiswa S2 Statistika Terapan bersama dosen pembimbing.",
    collabHkiMetaCertificates: "Sertifikat HKI",
    collabHkiMetaType: "Program Komputer",
    collabHkiMetaOutput: "Luaran riset terapan",
    collabHkiOpen: "Buka HKI",
    collabHkiDilaTitle: "Aplikasi R-Shiny untuk pemetaan magnitudo gempa resolusi tinggi berbasis Bayesian spatiotemporal SPDE.",
    collabHkiKikiTitle: "Aplikasi R-Shiny untuk explainable spatial machine learning pada pemodelan dan prediksi stunting.",
    collabHkiSalwaTitle: "Aplikasi R-Shiny untuk pemodelan earthquake insurance/reinsurance: hazard, exposure, vulnerability, dan financial loss.",
    collabHkiWandaTitle: "Aplikasi Python untuk deteksi ujaran kebencian pada media sosial X menggunakan IndoBERT dan SWAG.",
    collabWorkshopBadge: "Kegiatan Akademik Kolaboratif",
    collabWorkshopTitle: "Workshop Pemodelan Asuransi Gempa dan Retensi Optimal",
    collabWorkshopText: "Dokumentasi partisipasi mahasiswa S2 Statistika Terapan dalam workshop internasional tentang earthquake insurance/reinsurance modeling, aktuaria risiko katastrofe, dan komputasi statistik.",
    collabWorkshopDate: "Tanggal",
    collabWorkshopVenue: "Tempat",
    collabWorkshopTopic: "Topik",
    collabWorkshopOpen: "Buka Berita Workshop",
    pksMoaKicker: "PKS-MoA",
    pksMoaTitle: "Jejaring kerja sama nasional dan internasional.",
    pksMoaText: "Portofolio perjanjian kerja sama pendidikan, penelitian, pertukaran mahasiswa, serta pengabdian kepada masyarakat bersama mitra institusi.",
    pksMoaTotal: "Total kerja sama",
    pksMoaNational: "Nasional",
    pksMoaInternational: "Internasional",
    pksMoaFilterAll: "Semua",
    pksMoaSearchLabel: "Cari kerja sama",
    pksMoaSearchPlaceholder: "Cari mitra, kegiatan, atau nomor dokumen",
    pksMoaSource: "Tabel sumber khusus admin",
    pksMoaAccessNotice: "Dokumen PKS, MoU, dan MoA hanya dapat diakses oleh admin.",
    pksMoaRecorded: "dokumen kerja sama ditampilkan",
    pksMoaPartner: "Mitra kolaborasi",
    pksMoaDocument: "Dokumen tercatat",
    pksMoaOpen: "Dokumen khusus admin",
    pksMoaSourceTable: "Dokumen khusus admin",
    pksMoaNoResults: "Tidak ada kerja sama yang cocok dengan pencarian.",
    adminAccessKicker: "Akses Terbatas",
    adminAccessTitle: "Dokumen hanya untuk admin",
    adminAccessText: "Dokumen PKS/MoA dan kontrak penelitian tidak tersedia untuk akses publik. Mohon hubungi admin di mindra@unpad.ac.id.",
    adminAccessEmailLabel: "Admin dokumen",
    adminAccessContextLabel: "Dokumen yang diminta",
    adminAccessContact: "Hubungi admin",
    adminAccessClose: "Tutup",
    adminAccessCloseLabel: "Tutup dialog",
    scholarshipKicker: "Beasiswa dan Mobilitas",
    scholarshipTitle: "Peluang pendanaan studi, riset, dan mobilitas global.",
    scholarshipText: "Akses cepat menuju program beasiswa nasional, internasional, pendanaan riset, dan mobilitas yang relevan bagi komunitas pascasarjana.",
    scholarshipCountLabel: "program tersedia",
    scholarshipCoverage: "Studi · Riset · Mobilitas",
    scholarshipNote: "Jadwal pendaftaran, cakupan pendanaan, dan persyaratan mengikuti informasi terbaru dari masing-masing penyelenggara.",
    scholarshipAsk: "Tanyakan beasiswa ke chatbot",
    scholarshipAudience: "Sasaran",
    scholarshipOfficial: "Kunjungi situs resmi",
    scholarshipAskProgram: "Tanya chatbot",
    scholarshipOfficialSite: "Situs resmi",
    noScholarships: "Informasi beasiswa belum tersedia.",
    curriculumDocPeriod: "Periode",
    curriculumDocArchive: "Arsip PDF",
    openWebVersion: "Buka Versi Web",
    pbmEvalKicker: "Evaluasi PBM-Dosen",
    pbmEvalTitle: "Arsip Evaluasi PBM-Dosen per semester.",
    pbmEvalText: "Dokumen Evaluasi PBM-Dosen disusun sebagai blok akses cepat untuk meninjau arsip mutu akademik, proses belajar mengajar, dan bahan pemantauan kinerja dosen setiap semester.",
    pbmEvalCountLabel: "dokumen evaluasi",
    pbmEvalAsk: "Tanyakan Evaluasi PBM-Dosen ke chatbot",
    pbmEvalArchive: "Arsip Evaluasi",
    pbmEvalSemester: "Semester",
    pbmEvalAcademicYear: "Tahun akademik",
    thesisGuideKicker: "Panduan Tesis",
    thesisGuideTitle: "Dokumen panduan penulisan dan pelaksanaan tesis.",
    thesisGuideText: "Rujukan resmi untuk penyusunan naskah tesis, Seminar Usulan Riset, Seminar Kemajuan Riset, dan Sidang Akhir Magister.",
    thesisGuideCountLabel: "dokumen panduan",
    thesisGuideAsk: "Tanyakan panduan ke chatbot",
    thesisOnlineAccessTitle: "Pedoman Sistem Tesis Online",
    thesisOnlineAccessText: "Panduan penggunaan Tesis Online untuk log book, dokumen, jadwal, dan penilaian SUR-SKR-SAM, tersedia dalam dua bahasa.",
    academicGuideKicker: "Panduan Akademik",
    academicGuideTitle: "Dokumen akademik S2 Statistika Terapan.",
    academicGuideText: "Dokumen ini ditempatkan sebagai rujukan cepat untuk ketentuan akademik dan SOP penyelenggaraan Program S2 Statistika Terapan.",
    academicGuideCountLabel: "dokumen akademik",
    academicGuideAsk: "Tanyakan panduan akademik ke chatbot",
    academicGuideDocTitle: "Dokumen Akademik S2",
    academicGuideDocText: "Panduan akademik dari folder @SOP untuk membantu mahasiswa dan pengelola program membaca ketentuan akademik secara cepat.",
    academicGuideTopic1: "Ketentuan dan administrasi akademik program",
    academicGuideTopic2: "Rujukan SOP akademik S2 Statistika Terapan",
    academicGuideTopic3: "Akses PDF langsung dari website",
    graduateCompetencyKicker: "Profil Lulusan",
    graduateCompetencyTitle: "Profil lulusan yang fleksibel untuk akademik, riset, konsultansi, dan industri.",
    academicianTitle: "Akademisi",
    academicianText: "Siap berkarier sebagai dosen, instruktur, dan pembina akademik melalui Tri Dharma Perguruan Tinggi.",
    researcherTitle: "Peneliti",
    researcherText: "Mampu melakukan riset inovatif dalam statistika teoritis dan terapan serta menghasilkan karya ilmiah bermutu.",
    consultantTitle: "Konsultan",
    consultantText: "Memberikan layanan analisis data dan pemecahan masalah berbasis statistika untuk lembaga dan organisasi.",
    practitionerTitle: "Praktisi",
    practitionerText: "Bekerja sebagai profesional analitik di perusahaan, pemerintahan, industri, lembaga riset, dan jasa konsultansi.",
    alumniKicker: "Lulusan & Tesis",
    alumniTitle: "Jejak riset lulusan 2022-2026",
    alumniText: "Ringkasan judul tesis, pembimbing, tema riset, dan tahun lulus berdasarkan data lulusan program magister.",
    workspaceThesisTitles: "Judul Tesis Mahasiswa",
    alumniSearchLabel: "Cari lulusan atau tesis",
    alumniSearchPlaceholder: "Nama, topik, pembimbing, tahun...",
    alumniDisplayed: "tesis tampil",
    alumniYearDistribution: "Distribusi Tahun Lulus",
    alumniResearchThemes: "Tema Riset Dominan",
    tracerKicker: "Tracer Studi",
    tracerTitle: "Tracer Studi dan kepuasan pengguna lulusan.",
    tracerText: "Blok ini memisahkan laporan survei alumni dan laporan kepuasan pengguna lulusan agar evaluasi luaran program lebih mudah dibaca.",
    tracerCtaBadge: "Form Resmi Unpad",
    tracerCtaTitle: "Isi Tracer Study Universitas Padjadjaran",
    tracerCtaText: "Alumni dapat meninggalkan jejak karier dan pengalaman studi melalui form tracer study resmi Unpad.",
    tracerCtaButton: "Buka Form Tracer Study",
    tracerAlumniKicker: "Alumni",
    tracerAlumniTitle: "Survey kepada alumni",
    tracerAlumniText: "Laporan tracer study tahunan untuk melihat waktu tunggu kerja pertama, respons lulusan, dan indikator awal serapan lulusan.",
    tracerCountLabel: "laporan tracer study",
    tracerAsk: "Tanyakan tracer study ke chatbot",
    tracerSummaryBadge: "Ringkasan Dinamis",
    tracerSummaryTitle: "Outcome lulusan dalam satu tampilan.",
    tracerSummaryText: "Pilih tahun 2022-2026 untuk memperbarui seluruh indikator dan grafik. Tren utama 2024-2026 menggunakan sumber data terbaru; 2022-2023 ditampilkan sebagai pembanding historis.",
    tracerSummaryCumulative: "Cakupan kumulatif",
    tracerSummaryOpenReport: "Buka laporan tahun ini",
    tracerSummaryResponses: "Respons dianalisis",
    tracerSummaryMeanWait: "Rata-rata waktu tunggu",
    tracerSummaryMonths: "bulan",
    tracerSummaryUnder3: "Pekerjaan <= 3 bulan",
    tracerSummaryBeforeGraduate: "Bekerja sebelum lulus",
    tracerSummaryIncomeUmr: "Pendapatan >= UMR",
    tracerSummaryApplied: "Statistika diterapkan",
    tracerSummaryTrendTitle: "Tren indikator utama",
    tracerSummaryTrendText: "Perbandingan kumulatif 2024-2026 dari sumber data yang sama.",
    tracerSummaryWaitTitle: "Distribusi waktu tunggu",
    tracerSummaryWaitText: "Termasuk alumni yang telah bekerja sebelum lulus pada kategori 0 bulan.",
    tracerSummaryIncomeTitle: "Pergerakan penghasilan",
    tracerSummaryIncomeText: "Distribusi penghasilan pertama dibandingkan dengan penghasilan saat ini.",
    tracerSummaryFirstIncome: "Penghasilan pertama",
    tracerSummaryCurrentIncome: "Penghasilan saat ini",
    tracerSummaryQualityTitle: "Relevansi dan kualitas outcome",
    tracerSummaryFieldAlignment: "Sesuai bidang ilmu",
    tracerSummaryEducationAlignment: "Sesuai tingkat pendidikan",
    tracerSummaryHelpful: "Kompetensi membantu pekerjaan",
    tracerSummarySatisfaction: "Pekerjaan memuaskan",
    tracerSummaryValid: "respons valid",
    tracerSummaryHistoricalTitle: "Pembanding historis 2022-2023",
    tracerSummaryHistoricalText: "Menggunakan data awal; ditampilkan sebagai konteks dan tidak dibandingkan langsung dengan tren utama.",
    tracerSummaryReference: "Rujukan indikator",
    tracerSummaryNoData: "Data ringkasan tracer study belum tersedia.",
    graduateUserKicker: "Pengguna Lulusan",
    graduateUserTitle: "Survey kepada pengguna lulusan",
    graduateUserText: "Laporan kepuasan pengguna lulusan pada level program studi dan fakultas sebagai bahan evaluasi mutu lulusan.",
    graduateUserCountLabel: "laporan kepuasan pengguna",
    graduateUserAsk: "Tanyakan pengguna lulusan ke chatbot",
    graduateUserLevel: "Level",
    graduateUserFormat: "Format",
    graduateUserPages: "Halaman",
    graduateUserOpen: "Buka laporan",
    graduateUserAskDocument: "Tanya chatbot",
    specialMomentKicker: "Special Moment",
    specialMomentTitle: "Galeri momen tiap angkatan 2022-2025.",
    specialMomentText: "Dokumentasi kegiatan dan kebersamaan mahasiswa ditata per angkatan agar mudah ditelusuri tanpa memuat semua foto sekaligus.",
    specialMomentTotalLabel: "Total foto",
    specialMomentShown: "foto ditampilkan",
    specialMomentPhotos: "foto",
    specialMomentOpen: "Buka foto",
    specialMomentCohort: "Angkatan",
    testimonialKicker: "Video Testimoni",
    testimonialTitle: "Cerita singkat dari keluarga S2 Statistika Terapan.",
    testimonialText: "Kumpulan video pengalaman dan kesan tentang Program S2 Statistika Terapan FMIPA Universitas Padjadjaran.",
    testimonialTotalLabel: "Total video",
    testimonialS2Only: "Khusus informasi Program S2",
    testimonialBadge: "S2 Statistika Terapan",
    testimonialPlay: "Putar video",
    testimonialUnsupported: "Browser Anda tidak mendukung pemutar video HTML5.",
    coursesKicker: "Mata Kuliah",
    coursesTitle: "Daftar mata kuliah Kurikulum OBE 2025 Edisi Revisi",
    coursesSearchLabel: "Cari mata kuliah",
    coursesSearchPlaceholder: "Machine learning, spasial, survival...",
    filterAll: "Semua",
    filterRequired: "Wajib",
    filterElective: "Pilihan",
    filterResearch: "Riset",
    filterSkills: "Keterampilan",
    filterPublication: "Publikasi",
    tableCourseId: "Mata Kuliah",
    tableCourseEn: "Course",
    tableCredits: "SKS",
    tableGroup: "Kelompok",
    materialsKicker: "Materi Kuliah",
    materialsTitle: "Materi RPS Revisi AI 2026",
    materialsText: "Materi HTML, ringkasan presentasi, dan kontrak perkuliahan telah diselaraskan dengan RPS baru. CPL tetap; AI digunakan secara bertanggung jawab untuk mempercepat ketercapaian CPMK dan Sub-CPMK.",
    materialsSearchLabel: "Cari materi",
    materialsSearchPlaceholder: "Spasial, aktuaria, regresi, epidemiologi...",
    materialsShown: "materi tampil",
    materialsAsk: "Tanyakan materi ke chatbot",
    syllabusKicker: "Silabus",
    syllabusTitle: "Silabus mata kuliah dari Kurikulum OBE 2025 Edisi Revisi",
    syllabusText: "Setiap entri memuat deskripsi, bahan kajian, dan referensi yang diekstrak dari dokumen kurikulum resmi.",
    syllabusSearchLabel: "Cari silabus",
    syllabusSearchPlaceholder: "Pembelajaran Mesin, Basis Data, SUR...",
    syllabusShown: "silabus tampil",
    syllabusAsk: "Tanyakan ke chatbot",
    rpsKicker: "RPS 2026",
    rpsTitle: "Dokumen RPS mata kuliah wajib dan pilihan.",
    rpsText: "Seluruh Rencana Pembelajaran Semester dari folder @RPS 2026 disusun sebagai katalog PDF yang mudah dicari dan dibuka langsung.",
    rpsSearchLabel: "Cari RPS",
    rpsSearchPlaceholder: "Regresi, Survival, Basis Data...",
    rpsShown: "RPS tampil",
    rpsAsk: "Tanyakan RPS ke chatbot",
    rpsRequired: "Mata Kuliah Wajib",
    rpsElective: "Mata Kuliah Pilihan",
    rpsDocument: "Dokumen RPS",
    rpsCredits: "SKS",
    rpsCourseCode: "Kode MK",
    s3Kicker: "Web S3 Statistika",
    s3Title: "Program Doktor Statistika FMIPA Unpad.",
    s3Text: "Ruang informasi S3 Statistika yang memuat visi, misi, tujuan, profil lulusan, CPL, dokumen akademik, dan seluruh RPS mata kuliah/kegiatan doktoral.",
    s3StudyLoad: "Beban Studi",
    s3ResearchBased: "Kurikulum berbasis riset",
    s3FullTime: "Penuh waktu",
    s3PartTime: "Paruh waktu",
    s3Semester: "semester",
    s3RpsMetric: "RPS S3",
    s3Documents: "dokumen",
    s3CplMetric: "CPL",
    s3Outcomes: "capaian",
    s3VisionLabel: "Visi",
    s3VisionTitle: "Unggul, bereputasi internasional, dan berdampak.",
    s3MissionLabel: "Misi",
    s3MissionTitle: "Pendidikan doktoral, riset orisinal, komputasi, dan kolaborasi.",
    s3ObjectivesLabel: "Tujuan",
    s3DocsLabel: "Dokumen Akademik",
    s3ProfilesKicker: "Profil Lulusan S3",
    s3ProfilesTitle: "Empat profil lulusan: akademisi, pemimpin riset dan pengembang metodologi, serta statistical scientist bidang kesehatan dan transisi energi.",
    s3CplKicker: "Capaian Pembelajaran Lulusan",
    s3CplTitle: "Delapan CPL jenjang doktoral sesuai KKNI Level 9.",
    s3SurveysKicker: "Survei S3",
    s3SurveysTitle: "Masukan pemangku kepentingan dan minat calon pendaftar S3 Statistika.",
    s3SurveysText: "Dua formulir ini digunakan untuk menjaring masukan visi-misi, profil lulusan, minat studi doktoral, dan bidang riset yang dituju.",
    s3SurveyFill: "Isi survei",
    s3SurveyArchive: "Buka arsip HTML",
    s3RpsKicker: "RPS S3 Statistika",
    s3RpsTitle: "Katalog RPS mata kuliah dan kegiatan akademik S3.",
    s3RpsText: "Seluruh RPS dari folder @Dokumen S3/RPS_S3_Statistika disusun sebagai katalog PDF yang bisa dicari, dibuka, dan ditanyakan ke chatbot.",
    s3RpsSearchLabel: "Cari RPS S3",
    s3RpsSearchPlaceholder: "SUR, diseminasi, riset dasar...",
    s3RpsShown: "RPS tampil",
    s3RpsAsk: "Tanyakan RPS S3 ke chatbot",
    s3OpenDocx: "Buka PDF",
    s3AskChatbot: "Tanya chatbot",
    s3Credits: "SKS",
    s3GroupAll: "Semua RPS S3",
    s3NoData: "Data Web S3 belum tersedia.",
    s3NoRps: "RPS S3 yang dicari belum ditemukan.",
    commentsKicker: "Komentar & Jejak Pengunjung",
    commentsTitle: "Ruang komentar dan ringkasan kunjungan website.",
    commentsText: "Section ini disiapkan untuk komentar publik dan analytics pengunjung berbasis layanan eksternal yang aman untuk website statis.",
    commentsPublicTitle: "Komentar pengunjung",
    commentsConfigNeeded: "Komentar siap diaktifkan setelah konfigurasi Giscus diisi.",
    visitorTitle: "Statistik pengunjung",
    visitorTotal: "Total kunjungan",
    visitorOrigin: "Negara/kota",
    openAnalyticsDashboard: "Lihat dashboard",
    analyticsActiveTitle: "Negara/kota pengunjung tersedia di dashboard.",
    loadingMetric: "Memuat",
    metricUnavailable: "Lihat dashboard",
    chatKicker: "Chatbot Akademik",
    chatTitle: "Tanya Kurikulum S2 Statistika Terapan",
    chatText: "Jawaban chatbot ditambatkan pada ekstraksi dokumen Kurikulum OBE 2025 Edisi Revisi, dokumen kurikulum 2020-2025 Revisi, Evaluasi Pelaksanaan Perkuliahan, Evaluasi PBM-Dosen, panduan akademik, panduan tesis, silabus mata kuliah, PDF RPS, katalog materi HTML, data lulusan, tracer study, LAMSAMA, Program Pengabdian, Special Moment, dan ringkasan administratif dari SMUP Program Magister.",
    knowledgePieces: "potongan pengetahuan terindeks",
    assistantName: "Asisten Prodi",
    loadingKnowledge: "Memuat knowledge base",
    promptSks: "Berapa SKS?",
    promptPath: "Jalur studi",
    promptVision: "Visi misi",
    promptProfile: "Profil lulusan",
    promptDataScience: "Sains data",
    promptSyllabus: "Silabus ML",
    promptRps: "RPS Regresi",
    promptMaterials: "Materi HTML",
    promptGuide: "Panduan tesis",
    promptThesisFlow: "SUR SKR SAM",
    promptAlumni: "Tesis lulusan",
    promptTracer: "Tracer 2026",
    promptCurriculumDocs: "Dokumen 2025 Revisi",
    promptLectureEvaluation: "Evaluasi Perkuliahan",
    promptPbmEvaluation: "Evaluasi PBM-Dosen",
    welcomeText: "Selamat datang di Prodi S2 Statistika Terapan FMIPA Unpad. Apakah ada yang bisa kami bantu?",
    welcomeSources: "Sumber utama: Kurikulum OBE 2025 Edisi Revisi, dokumen kurikulum, Evaluasi Pelaksanaan Perkuliahan, Evaluasi PBM-Dosen, panduan akademik, panduan tesis, data lulusan, tracer study, kepuasan pengguna lulusan, LAMSAMA, Program Pengabdian, Special Moment, RPS 2026, dan katalog materi kuliah",
    questionLabel: "Pertanyaan",
    questionPlaceholder: "Tulis pertanyaan...",
    send: "Kirim",
    footerText: "Website profesional dengan chatbot berbasis knowledge base kurikulum.",
    backTop: "Kembali ke atas",
    openPdf: "Buka PDF",
    openHtml: "Buka HTML",
    openGuide: "Buka Pedoman",
    openThesisOnline: "Buka Tesis Online",
    openReport: "Buka laporan",
    openMaterial: "Buka Materi",
    openSummary: "Buka Ringkasan",
    openContract: "Buka Kontrak",
    openQuiz: "Kuis",
    openRpubs: "Buka RPubs",
    openRegressionSection: "Konsep & Teori",
    askChatbot: "Tanya chatbot",
    educationGuideKicker: "Pedoman Pendidikan",
    educationGuideTitle: "Pedoman pendidikan dan akademik Program S2 Statistika Terapan.",
    educationGuideText: "Pedoman Akademik 2022-2025 dan Pedoman Pendidikan 2026-2030 ditempatkan dalam satu blok agar rujukan akademik lama dan terbaru mudah ditemukan.",
    educationGuideCountLabel: "dokumen pedoman",
    educationGuideAsk: "Tanyakan pedoman ke chatbot",
    educationGuideAcademicTitle: "Pedoman Akademik 2022-2025",
    educationGuideAcademicText: "Rujukan akademik periode 2022-2025 dari folder @SOP untuk ketentuan akademik dan administrasi Program S2 Statistika Terapan.",
    educationGuideEducationTitle: "Pedoman Pendidikan 2026-2030",
    educationGuideEducationText: "Pedoman pendidikan terbaru disediakan dalam versi HTML untuk dibaca langsung dan PDF sebagai arsip resmi.",
    educationGuideThesisOnlineTitle: "Pedoman Tesis Online",
    educationGuideThesisOnlineText: "Panduan penggunaan sistem Tesis Online untuk kaprodi, dosen pembimbing/penguji, dan mahasiswa.",
    bilingualGuideLabel: "ID + EN",
    aiGuideKicker: "Panduan Penggunaan AI",
    aiGuideTitle: "Rujukan penggunaan AI generatif dalam pembelajaran.",
    aiGuideText: "Blok ini menghimpun panduan dan regulasi penggunaan AI generatif agar pemanfaatannya tetap etis, transparan, dan selaras dengan ketentuan akademik.",
    aiGuideCountLabel: "dokumen AI",
    aiGuideAsk: "Tanyakan panduan AI ke chatbot",
    aiGuideRegulationTitle: "Peraturan Rektor No. 8 Tahun 2025",
    aiGuideRegulationText: "Ketentuan penggunaan kecerdasan buatan generatif dalam kegiatan pembelajaran di lingkungan Universitas Padjadjaran.",
    aiGuideBookTitle: "Buku Panduan Penggunaan AI Perguruan Tinggi",
    aiGuideBookText: "Panduan praktis pemanfaatan AI generatif dalam pembelajaran, penulisan, asesmen, dan etika akademik di pendidikan tinggi.",
    pages: "halaman",
    folder: "Folder",
    fileHtml: "File HTML",
    noThesisGuides: "Panduan tesis belum tersedia.",
    noCurriculumDocs: "Dokumen kurikulum belum tersedia.",
    noLectureEvaluations: "Laporan Evaluasi Pelaksanaan Perkuliahan belum tersedia.",
    noPbmEvaluations: "Dokumen Evaluasi PBM-Dosen belum tersedia.",
    noCourses: "Tidak ada mata kuliah yang cocok.",
    noSyllabus: "Silabus yang dicari belum ditemukan.",
    noRpsDocs: "Dokumen RPS yang dicari belum ditemukan.",
    noMaterials: "Materi yang dicari belum ditemukan.",
    noTracer: "Laporan tracer study belum tersedia.",
    noGraduateUserReports: "Laporan kepuasan pengguna lulusan belum tersedia.",
    noSpecialMoments: "Foto Special Moment belum tersedia.",
    noTestimonials: "Video testimoni S2 belum tersedia.",
    noAlumni: "Data lulusan yang dicari belum ditemukan.",
    studyMaterials: "Bahan kajian dan referensi",
    topics: "Bahan Kajian",
    references: "Referensi",
    noTopics: "Bahan kajian belum tersedia.",
    noReferences: "Referensi belum tersedia.",
    responses: "Respons",
    medianWait: "Median tunggu",
    under3Months: "<= 3 bulan",
    beforeGraduation: "Sebelum lulus",
    graduationYear: "Tahun lulus",
    appliedStatistics: "Statistika Terapan",
    npmUnavailable: "NPM tidak tersedia",
    advisors: "Pembimbing",
    notAvailable: "Belum tersedia",
    and: "dan",
    you: "Anda",
    searchingKnowledge: "Sedang mencari jawaban pada knowledge base kurikulum...",
    source: "Sumber",
    pageShort: "Hal.",
    modePrefix: "Mode",
    modeServer: "Knowledge base server",
    modeServerApi: "API + knowledge base",
    modeLocal: "Knowledge base lokal",
    modeLocalStatic: "Knowledge base lokal statis",
    modeLocalFallback: "Knowledge base cadangan",
    modeFallbackLocal: "Fallback lokal"
  },
  en: {
    "obeTitle": "Graduate Profile – PEO – PLO Alignment Matrix",
    "obeSubtitle": "Alignment of Graduate Profiles, Program Educational Objectives (PEOs), and Program Learning Outcomes (PLOs) within the Outcome-Based Education framework.",
    "obeIntro": "The Master of Applied Statistics Program, Faculty of Mathematics and Natural Sciences, Universitas Padjadjaran, has an alignment matrix linking Graduate Profiles, Program Educational Objectives (PEOs), and Program Learning Outcomes (PLOs) as part of its implementation of Outcome-Based Education (OBE). The matrix connects the roles for which graduates are prepared, the professional achievements expected within 3–5 years after graduation, and the abilities students must demonstrate upon completing the program.",
    "obeEvidenceTitle": "Documentation and Evaluation",
    "obeEvidence": "The PLO, Graduate Profile, and PEO matrix is documented in the program curriculum, which undergoes academic/senate discussion in accordance with applicable governance, is adopted by the authorized leadership, and is periodically evaluated as part of the continuous quality improvement cycle.",
    "obeMethod": "Mapping note: the Graduate Profile–PEO matrix follows the design supplied by the program. The PEO–PLO matrix interprets alignment between the website PEO statements and official PLOs; it is not a reproduction of an approved matrix. Select any table symbol to inspect its rationale.",
    "obeDistinction": "Graduate Profiles describe the roles for which graduates are prepared; PEOs describe professional achievements 3–5 years after graduation; PLOs describe the abilities students must demonstrate upon completing the program.",
    "obeCurriculum": "Curriculum & Learning",
    "obeAssessment": "Assessment",
    "obeImprove": "Evaluation & Continuous Improvement",
    "obePlMatrix": "Graduate Profiles × PEOs",
    "obePeoMatrix": "PEOs × PLOs",
    "obePl": "Graduate Profile",
    "obeCpl": "PLO",
    "obeStrong": "Strong alignment",
    "obeSupport": "Supporting alignment",
    "obeNone": "No substantial direct alignment",
    "obeHint": "Scroll to view the entire matrix →",
    "obeHelp": "Hover, focus with Tab, or select a symbol to read the rationale. Press Escape to close.",
    "obeIntegrated": "Integrated OBE Alignment Matrix",
    "obeDerived": "These pathways are derived from the two matrices above. The PLOs shown are the union of paths through PEOs, not a replacement for the curriculum’s direct Graduate Profile–PLO matrix. Hover or focus on a code to highlight its path.",
    "obeFull": "View Full PLO Statements",
    "obeSource": "Source: 2025 OBE Curriculum, Revised Edition, Table 2.1 (Indonesian) and Table 2.4 (English). Statements are reproduced without alteration; display codes PLO-1–PLO-7 correspond to CPL1–CPL7 in the source.",
    "obeGovernance": "Documentation, Approval, and Evaluation",
    "obeGov1": "Documented",
    "obeGov1Text": "The Graduate Profile–PEO–PLO matrix forms part of the program’s OBE curriculum documentation.",
    "obeGov2": "Discussed and Approved",
    "obeGov2Text": "Curriculum documents undergo academic discussion and approval by the leadership in accordance with University/Faculty governance.",
    "obeGov3": "Periodically Evaluated",
    "obeGov3Text": "Alignment of Graduate Profiles, PEOs, PLOs, and the curriculum is evaluated through tracer studies, employer surveys, stakeholder input, PLO evaluation, and curriculum evaluation.",
    "obeLinks": "Supporting Documents and Services",
    "obeDoc": "OBE Curriculum Document",
    "obeReport": "PEO Report",
    "obeSurvey": "Stakeholder/Employer Survey",
    "obeNoApproval": "A decree specifically approving the PEO–PLO matrix was not found in the reviewed archive. No specific approval link is displayed.",
    "peoSubtitle": "Program Educational Objectives",
    "peoIntro": "The Program Educational Objectives (PEOs) describe the professional achievements expected of graduates of the Master of Applied Statistics Program, Faculty of Mathematics and Natural Sciences, Universitas Padjadjaran, within 3–5 years after graduation.",
    "peoBadge": "3–5 Years After Graduation",
    "peoPathVision": "Vision and Mission",
    "peoPathGraduate": "Graduate Profiles",
    "peoPathCpl": "Program Learning Outcomes",
    "peoReportTitle": "PEO Report and Evaluation",
    "peoReportPeriod": "OBE Curriculum 2023 · Evaluation 2025",
    "peoReadHtml": "Read HTML Report",
    "peoReadPdf": "Open PDF Report",
    "peoEvaluate": "PEO Evaluation",
    "peo1Title": "Professional Excellence",
    "peo1Text": "Within 3–5 years after graduation, graduates are expected to develop as professionals in statistics and data analytics by applying advanced statistical methods, computational approaches, and data technologies to provide evidence-based solutions to real-world problems.",
    "peo2Title": "Research and Innovation",
    "peo2Text": "Within 3–5 years after graduation, graduates are expected to contribute to research, development, and innovation through the application and/or development of statistical and data-analytics methodologies to generate knowledge and solutions relevant to scientific advancement and societal needs.",
    "peo3Title": "Leadership, Communication, and Collaboration",
    "peo3Text": "Within 3–5 years after graduation, graduates are expected to assume increasingly independent and responsible professional roles, communicate effectively, and collaborate and/or lead multidisciplinary teams in supporting data-driven decision-making.",
    "peo4Title": "Ethics and Lifelong Professional Development",
    "peo4Text": "Within 3–5 years after graduation, graduates are expected to demonstrate integrity and professional responsibility in the use of statistics and data while continuously developing their competencies through lifelong learning, further education, professional certification, research, and/or professional activities.",
    "peoRelation": "Graduate Profiles describe the roles for which graduates are prepared, whereas PEOs describe the professional achievements expected within 3–5 years after graduation. PEO attainment is periodically evaluated through graduate tracer studies, employer/user surveys, stakeholder feedback, and curriculum evaluation.",

    topbarCampus: "Faculty of Mathematics and Natural Sciences, Universitas Padjadjaran",
    topbarCurriculum: "2025 OBE Curriculum, Revised Edition",
    navProfile: "Profile",
    navCurriculum: "Curriculum",
    navDocs: "Documents",
    navVisionMission: "Vision Mission",
    navGraduateProfile: "Graduate Profile",
    navPbmEvaluations: "Evaluation",
    navGuide: "Guides",
    navCourses: "Courses",
    navMaterials: "Materials",
    navGraduates: "Graduates",
    navTracer: "Tracer",
    navSpecialMoment: "Moments",
    navS3: "S3 Site",
    navSyllabus: "Syllabus",
    navRps: "RPS",
    navLectureEvaluations: "Monitoring",
    navComments: "Comments",
    navChatbot: "Chatbot",
    navAsk: "Ask Program",
    workspaceMenuTitle: "Program Menu",
    workspaceAcademicCalendar: "Academic Calendar",
    workspaceProgramProfile: "Program Profile",
    workspaceScholarships: "Scholarships",
    workspacePmb: "Admissions",
    workspaceLamsama: "LAMSAMA",
    workspaceSkDocuments: "Decree Documents",
    workspacePkm: "Community Engagement",
    workspaceResearchRoadmap: "Research Roadmap",
    workspaceResearchGrants: "Faculty Research Grants",
    workspaceFacultyPublications: "Faculty Publications",
    workspaceFacultyStudentCollaboration: "Faculty-Student Collaboration",
    workspacePksMoa: "Partnerships",
    workspaceVisionMission: "Vision and Mission",
    workspaceGraduateProfile: "Graduate Profile",
    workspaceLearningProcess: "Teaching and Learning Process",
    programProfileCombinedTitle: "Complete profile of the Applied Statistics Master's Program.",
    programProfileCombinedText: "Program profile, vision and mission, and graduate profile are combined in one panel so the first S2 view feels complete.",
    milestoneKicker: "Program Milestone",
    milestoneTitle: "Development journey of the Applied Statistics Master's Program.",
    milestoneText: "The program milestone is presented as a visual summary of academic development, quality progress, and achievements of the Applied Statistics Master's Program at FMIPA Universitas Padjadjaran.",
    inspirationKicker: "Messages and Inspiration",
    inspirationTitle: "Voices from our academic journey.",
    inspirationText: "Messages, memories, and encouragement shared across the Applied Statistics Master's community.",
    inspirationPrevious: "Previous message",
    inspirationNext: "Next message",
    inspirationFirst: "Show the first image",
    inspirationSecond: "Show the second image",
    inspirationCollection: "MStat Moments",
    inspirationAlumniRole: "MStat Alumni",
    inspirationHeadRole: "Head of Study Program",
    inspirationOpenOriginal: "Open original message",
    inspirationRegionLabel: "Messages and inspiration collection",
    workspaceCurriculum: "Curriculum",
    workspaceGraduatesOnly: "Graduates",
    workspaceThesis: "Thesis",
    workspaceCurriculumDocs: "Curriculum Documents",
    workspaceCourses: "Course List",
    workspaceSyllabus: "Course Syllabus",
    workspaceRps: "Course RPS",
    workspaceMaterials: "Course Materials",
    workspaceThesisGuide: "Thesis Guides",
    workspaceAcademicGuide: "Academic Guide",
    workspaceEducationGuide: "Education Guide",
    workspaceAiGuide: "AI Usage Guide",
    workspaceThesisOnline: "Online Thesis",
    workspaceThesisOnlineGuide: "Online Thesis Guide",
    workspaceBackHome: "Back to Opening View",
    workspaceEvaluation: "Evaluation",
    workspaceLectureEvaluation: "Course Evaluation",
    workspaceSpecialMoment: "Special Moment",
    workspaceTestimonials: "Video Testimonials",
    sidebarVideoKicker: "Profile Video",
    sidebarVideoTitle: "Applied Statistics Master's FMIPA UNPAD",
    sidebarVisionVideoKicker: "Vision Mission Video",
    sidebarVisionVideoTitle: "Vision and Mission of the Applied Statistics Master's Program",
    workspacePbmEvaluation: "PBM-Lecturer Evaluation",
    workspaceGraduates: "Graduates & Theses",
    workspaceTracer: "Tracer Studies",
    workspaceStakeholderSurvey: "Stakeholder Survey",
    workspaceAlumniSharing: "Alumni Sharing Sessions",
    learningProcessKicker: "Teaching and Learning Process",
    learningProcessTitle: "Academic hierarchy from curriculum and PBM evaluation to thesis services.",
    learningProcessText: "This section is arranged as a tree so the teaching and learning flow is easier to read: curriculum foundation, PBM evaluation feedback, and online thesis services.",
    learningProcessCurriculumText: "Curriculum structure, official documents, course list, syllabi, RPS, materials, 2024 PBM documents, and OBE report.",
    learningProcessEvaluationText: "Teaching and learning process evaluation and lecturer performance review by semester for academic quality assurance.",
    learningProcessGraduatesText: "Graduate data, theses, completion summary, and study achievements",
    learningProcessThesisText: "Access to the thesis system, writing guide, SUR-SKR-SAM implementation guide, and thesis discussion documentation.",
    academicAppsTitle: "Online Academic Services",
    academicAppsIntro: "Choose a service for learning evaluation, class permission, or thesis management.",
    academicAppsAccount: "Use your Universitas Padjadjaran account. Services open in a new tab.",
    academicAppsEvaluation: "Learning Evaluation",
    academicAppsEvaluationText: "Monitor learning implementation for sessions 1–16.",
    academicAppsEvaluationAction: "Open PBM Evaluation",
    academicAppsPermission: "Class Permission",
    academicAppsPermissionText: "Access the online class permission request system.",
    academicAppsPermissionAction: "Request Class Permission",
    academicAppsThesis: "Online Thesis",
    academicAppsThesisText: "Log book, documents, schedules, and SUR, SKR, and SAM assessments.",
    academicAppsThesisAction: "Open Online Thesis",
    academicAppsSupporting: "Supporting services",
    academicAppsPortal: "Learning Applications Portal",
    learningTreeRootLabel: "Hierarchy Map",
    learningTreeRootTitle: "Teaching and Learning Process",
    learningTreeRootText: "Academic access is arranged like a tree: curriculum as the foundation, PBM evaluation as quality feedback, and thesis services as the final academic pathway.",
    learningTreeBranch1: "Branch 01",
    learningTreeBranch2: "Branch 02",
    learningTreeBranch3: "Branch 03",
    learningTreeEvaluationTitle: "PBM Evaluation",
    learningTreePbmSystemTitle: "Online Lecture Permission System",
    learningTreePbmSystemText: "Access the digital service supporting the teaching and learning process.",
    learningTreeCurriculumSystemTitle: "Project-Based Learning",
    learningTreeCurriculumSystemText: "Open the digital service for curriculum strengthening and teaching-learning follow-up.",
    learningTreeOpenForm: "Open Form",
    learningTreePbmDocs2024: "2024 PBM Documents",
    learningTreePbmDocs2024Text: "Teaching and learning process archive for 2024",
    learningTreeOpenThesis: "Open Online Thesis System",
    learningTreeThesisOnlineText: "Log book, documents, schedules, and SUR-SKR-SAM assessment",
    learningTreeThesisWriting: "Thesis Writing Guide",
    learningTreeThesisProcess: "SUR, SKR, and SAM Thesis Implementation Guide",
    learningTreeThesisProcessText: "Research proposal seminar, progress seminar, and master's final defense stages",
    learningTreeThesisDiscussion: "Thesis Discussion",
    learningTreeThesisDiscussionText: "HTML report, activity materials, and thesis documentation video",
    stakeholderSurveyKicker: "Stakeholder Survey",
    stakeholderSurveyTitle: "Stakeholder input to strengthen curriculum and program quality.",
    stakeholderSurveyText: "This survey collects perspectives from lecturers, students, alumni, graduate users, partners, and other stakeholders as part of continuous evaluation for the Applied Statistics Master's Program.",
    stakeholderSurveyTag1: "Curriculum",
    stakeholderSurveyTag2: "Graduate Profile",
    stakeholderSurveyTag3: "Learning Quality",
    stakeholderSurveyStatus: "Active form",
    stakeholderSurveyOpen: "Open Stakeholder Survey",
    stakeholderDashboardKicker: "Survey Results Dashboard",
    stakeholderDashboardTitle: "Stakeholder survey dashboard for curriculum and AI.",
    stakeholderDashboardText: "This interactive dashboard summarizes stakeholder input on AI relevance, workforce needs, learning practice, and AI ethics for curriculum strengthening.",
    stakeholderDashboardMetricRespondents: "Respondents",
    stakeholderDashboardMetricAi: "AI relevance",
    stakeholderDashboardMetricWork: "Workforce demand",
    stakeholderDashboardOpen: "Open full dashboard",
    stakeholderDashboardPreviewLabel: "Dashboard preview",
    workspaceStudentAchievements: "Student Achievements",
    studentAdvisingKicker: "Advising News",
    studentAdvisingTitle: "Student advising documentation by cohort.",
    studentAdvisingText: "These advising news pages document academic guidance, study direction, and communication between the program and students.",
    studentAdvisingTotal: "7 news pages available",
    studentAdvisingCohortLabel: "Cohort",
    studentAdvising2026S1Title: "Semester 1 Advising, Odd Semester 2026/2027",
    studentAdvising2026S1Text: "New-student advising to strengthen study readiness, curriculum understanding, and the academic rhythm of the first semester.",
    studentAdvising2025S1Title: "Semester 1 Advising, Odd Semester 2025/2026",
    studentAdvising2025S1Text: "Initial study guidance, academic adaptation, and readiness strengthening for new students.",
    studentAdvising2025S2Title: "Semester 2 Advising, Even Semester 2025/2026",
    studentAdvising2025S2Text: "Learning progress review and study strategy preparation for the next semester.",
    studentAdvising2025S3Title: "Joint Semester 3 Advising, Odd Semester 2026/2027",
    studentAdvising2025S3Text: "Strengthening thesis planning, study completion rhythm, and academic monitoring.",
    studentAdvising2024S1Title: "Semester 1 Advising, Odd Semester 2024/2025",
    studentAdvising2024S1Text: "Early mentoring to understand academic culture and master's study planning.",
    studentAdvising2024S2Title: "Semester 2 Advising, Even Semester 2024/2025",
    studentAdvising2024S2Text: "Semester achievement reflection and academic direction toward the research stage.",
    studentAdvising2024S3Title: "Cohort 2024 Semester 3 Advising",
    studentAdvising2024S3Text: "Monitoring thesis readiness, publication progress, and timely study completion.",
    alumniSharingKicker: "Alumni Sharing Sessions",
    alumniSharingTitle: "Alumni experience becomes a shared learning space.",
    alumniSharingText: "A series connecting students with alumni to explore statistical expertise, career development, research, and professional experience.",
    alumniSharingSpeakers: "Speakers",
    alumniSharingPeriod: "Activity period",
    alumniSharingTopics: "Main topics",
    alumniSharingFeatured: "Outstanding Alumna",
    alumniSharingTalk: "Alumni Conversation",
    alumniSharingInspiration: "Alumni Inspiration",
    alumniSharingSeminar: "Alumni Seminar Series",
    alumniSharingDate: "Date",
    alumniSharingTime: "Time",
    alumniSharingFormat: "Format",
    alumniSharingFocus: "Focus",
    alumniSharingClassroom: "In-person class",
    alumniSharingLeivinaText: "A sharing session on reputable publication strategies from an outstanding alumna, covering research idea refinement, journal selection, and lessons from the Scopus Q1 publication process.",
    alumniSharingNaimaText: "This session introduces the foundations of text analysis in data science, from processing text to turning it into data-driven insight.",
    alumniSharingYogaText: "An alumni conversation on building a career, using AI, and translating applied statistics competencies into professional opportunities after graduation.",
    alumniSharingDilaText: "An inspiring discussion about the speaker's academic and professional journey, including strategies for developing research suitable for a reputable Q1 publication.",
    alumniSharingAgusText: "A seminar on simultaneous spatial models for analyzing relationships across regions and applying them to real statistical problems.",
    studentAchievementKicker: "Student Achievements",
    studentAchievementTitle: "Research, competitions, and publications that make the program proud.",
    studentAchievementText: "An appreciation space for students and young graduates of the Applied Statistics Master's Program who strengthen academic reputation through reputable publications, graduation honors, and data competitions.",
    studentAchievementStatPublication: "Reputable publications",
    studentAchievementStatGraduate: "Best graduate",
    studentAchievementStatCompetition: "Analytics competition",
    studentAchievementCompetitionBadge: "Data Competition",
    studentAchievementCompetitionLabel: "Competition Achievement",
    studentAchievementDatathonTitle: "Third Honorable Winner, Datathon Jabar Georestart 2024",
    studentAchievementDatathonText: "Laila Budianti, Dila Fitriani Azuri, and Widi Wildani Alfarisi brought applied statistics collaboration into an analytics competition using West Java regional data.",
    studentAchievementGraduateBadge: "Graduation",
    studentAchievementGraduateLabel: "Best Graduate",
    studentAchievementTafiaText: "A 2022 fast-track student who graduated with distinction and became the best graduate of the Master's Program, supported by three Q1 Scopus-indexed international publications.",
    studentAchievementQ1Badge: "Q1",
    studentAchievementPublicationLabel: "Reputable Publication",
    studentAchievementArmeliaText: "A Top Ten Q1 scholarly publication on developing a multivariate EBLUP-FH method for estimating average household expenditure.",
    studentAchievementLeivinaText: "Published a research article in Risk Management and Healthcare Policy on inequality in urban stunting interventions.",
    studentAchievementKikiText: "Together with a research team, published a paper in the International Journal of Data and Network Science on spatial machine learning for stunting modeling.",
    pmbKicker: "New Student Admission",
    pmbTitle: "2026 Admissions for the Applied Statistics Master's Program.",
    pmbText: "Admission information, orientation documentation, interview reports, and applicant survey results are gathered in one block for prospective students, lecturers, and program managers.",
    pmbMainDocTitle: "Applied Statistics Master's Program Welcomes the 2026 New Student Cohort",
    pmbMainDocText: "The 2026 admissions narrative documents faculty-level admission activities, program orientation, the 1.5-year study strategy, and the Kiara Payung community gathering.",
    pmbInterviewTitle: "Interview Report and Documentation",
    pmbInterviewText: "Documentation of three interview sessions for prospective students through the achievement, fast-track, regular, KNB, and partnership pathways.",
    pmbSurveyTitle: "Survey Results: Getting to Know the Applied Statistics Master's Program",
    pmbSurveyText: "A dashboard summarizing 44 respondents, discussion interests, program preferences, institutional affiliations, and 2026 response patterns.",
    pmbOpenMainDoc: "Open 2026 Admissions Document",
    pmbOpenArchive: "Open Admissions Archive",
    pmbOpenReport: "Open report",
    pmbOpenDashboard: "Open dashboard",
    pmbAsk: "Ask the chatbot about admissions",
    pmbStatsMain: "Main document",
    pmbStatsArchive: "Admissions archive",
    pmbStatsSurvey: "Prospective student survey",
    workspaceS3: "Doctoral Statistics Site",
    workspaceS3Overview: "S3 Overview",
    workspaceS3VisionMission: "Vision and Mission",
    workspaceComments: "Comments & Visits",
    workspaceChatbot: "Program Chatbot",
    heroKicker: "Graduate Programs",
    heroTitle: "Graduate Statistics Programs, FMIPA UNPAD",
    heroLead: "An integrated academic portal for the Applied Statistics Master's Program and Doctoral Program in Statistics at FMIPA Universitas Padjadjaran.",
    heroAsk: "Ask Chatbot",
    heroCurriculum: "View Curriculum",
    heroS3: "S3 Site",
    frontS2Title: "Applied Statistics Master's Program",
    frontS2Accreditation: "UNGGUL Accreditation",
    frontS2Text: "Information on the 2025 OBE Curriculum Revised Edition, scholarships, LAMSAMA reports, decree documents, student achievements, community engagement, faculty research grants and publications, the PKS-MoA partnership network, syllabi, RPS, course materials, education guide, academic guides, AI guide, thesis guides, graduates, and tracer studies.",
    frontS2Meta: "Master's",
    frontS2Open: "Open S2 Information",
    frontS3Title: "Doctoral Program in Statistics",
    frontS3Text: "Doctoral program information: vision, mission, objectives, graduate profiles, learning outcomes, academic documents, and PDF-based doctoral RPS catalog.",
    frontS3Meta: "Doctoral",
    frontS3Open: "Open S3 Information",
    frontS2MenuTitle: "Applied Statistics Master's Information Menu",
    frontS3MenuTitle: "Doctoral Statistics Information Menu",
    statSks: "S2 Applied Statistics credits",
    statSchemes: "S3 Statistics credits",
    statAreas: "S2 RPS available",
    statCurriculum: "S3 RPS available",
    profileKicker: "Program Profile",
    profileTitle: "A master's education center in statistics with strength in teaching and research.",
    profileText: "The program prepares graduates to develop statistical methods, manage research, and apply data analysis to real problems through interdisciplinary approaches.",
    aeeLabel: "AEE",
    aeeText: "100% of graduates completed on time over the last four years.",
    pillBusiness: "Business and Industry",
    pillSocial: "Social Statistics",
    pillActuarial: "Actuarial",
    pillBiostat: "Biostatistics",
    pillDataScience: "Data Science",
    visionMissionKicker: "Vision and Mission",
    visionMissionTitle: "The development direction of the Applied Statistics Master's Program.",
    visionMissionText: "The program vision and mission are summarized from the 2026 OBE Curriculum document as the foundation for education, research, partnerships, and scientific publication.",
    visionLabel: "Vision",
    visionTitle: "To become an excellent master's education center in statistics.",
    visionText: "To become a master's education center in statistics that excels in education and research, is internationally recognized, and creates real impact for society, particularly in business and industrial statistics, social statistics, actuarial science, biostatistics, and data science.",
    missionLabel: "Mission",
    missionTitle: "Education, research, partnerships, and scientific publication.",
    mission1: "Deliver master's education and learning focused on developing and applying statistics in business and industry, social fields, actuarial science, biostatistics, and data science.",
    mission2: "Conduct impactful research that is relevant to societal needs and the development of statistical science.",
    mission3: "Develop national and international partnerships to strengthen education, research, and academic networks.",
    mission4: "Encourage reputable scientific publications as the program's contribution to knowledge development.",
    visionSourceTitle: "Source",
    visionSourceText: "2026 OBE Curriculum document of the Applied Statistics Master's Program.",
    curriculumKicker: "Curriculum Structure",
    curriculumTitle: "A 42-credit structure with coursework, research, and RPL pathways.",
    curriculumText: "The 2025 OBE Curriculum Revised Edition strengthens theoretical mastery, analytical ability, research competence, learning recognition, and scientific publication.",
    curriculumHubKicker: "Curriculum",
    curriculumHubTitle: "The Applied Statistics Master's curriculum access center.",
    curriculumHubText: "Curriculum structure, official documents, course list, syllabi, RPS, materials, and academic guides are organized in one entry point for easier navigation.",
    curriculumHubStructure: "Curriculum Structure",
    curriculumHubStructureText: "Coursework, research, RPL, and credits",
    curriculumHubDocsText: "Curriculum PDF archive 2020-2025 Revised",
    curriculumHubCoursesText: "Course list, credits, and groups",
    curriculumHubSyllabusText: "Descriptions, topics, and references",
    curriculumHubRpsText: "Required and elective RPS documents",
    curriculumHubMaterialsText: "HTML materials, summaries, and contracts",
    curriculumHubThesisText: "Thesis writing and implementation",
    curriculumHubAcademicGuideText: "Academic Guide 2022-2025",
    curriculumHubEducationGuideText: "Academic Guide 2022-2025 and Education Guide 2026-2030",
    curriculumHubAiGuideText: "Guides and regulations for generative AI use",
    curriculumHubThesisOnlineText: "Log book, documents, schedules, and SUR-SKR-SAM assessment",
    workspaceObeReport: "OBE Report",
    curriculumHubObeReportText: "Supporting report for OBE curriculum implementation",
    curriculumHubThesisOnlineGuideText: "Bilingual guide for using the Online Thesis system",
    curriculumInfographicKicker: "OBE Curriculum",
    curriculumInfographicTitle: "2025 OBE Curriculum, Revised Edition",
    curriculumInfographicText: "A visual summary of the 42-credit structure, coursework and research pathways, areas of expertise, graduate profiles, learning outcomes, RPL, and learning components.",
    curriculumInfographicOpen: "Open Full Infographic",
    evaluationHubKicker: "Evaluation",
    evaluationHubTitle: "The S2 academic evaluation access center.",
    evaluationHubText: "Academic evaluations and the student project output gallery are grouped in one access point for easier navigation.",
    evaluationHubLectureText: "Session 1-16 course delivery monitoring and student evaluation form",
    evaluationHubPbmText: "Teaching-learning process and lecturer evaluation archives by semester",
    workspaceProjectEvaluation: "Student Project Evaluation 2026",
    evaluationHubProjectText: "Project evaluation forms for Epidemiology, Spatial Analysis, and Machine Learning",
    projectEvalKicker: "Student Project Evaluation",
    projectEvalTitle: "2026 course project evaluation forms.",
    projectEvalText: "Choose a course to open its student project assessment form. Each link leads directly to the relevant evaluation form.",
    projectEvalPeriod: "Period",
    projectEvalCourseLabel: "Course",
    projectEvalEpidemiology: "Epidemiology",
    projectEvalEpidemiologyText: "Student project evaluation for the Epidemiology course.",
    projectEvalSpatial: "Spatial Analysis",
    projectEvalSpatialText: "Student paper and project evaluation for the Spatial Analysis course.",
    projectEvalMachineLearning: "Machine Learning",
    projectEvalMachineLearningText: "Student paper and project evaluation for the Machine Learning course.",
    projectEvalOpen: "Open Evaluation Form",
    workspaceProjectOutput: "Student Project Outputs 2026",
    evaluationHubOutputText: "A gallery of 37 student Shiny Apps and papers from three courses",
    projectOutputKicker: "Student Project Outputs",
    projectOutputTitle: "2026 student work gallery.",
    projectOutputText: "Explore interactive Shiny applications and RPubs papers from Spatial Analysis, Epidemiology, and Machine Learning.",
    projectOutputWorks: "Unique works",
    projectOutputPapers: "RPubs papers",
    projectOutputItems: "works",
    projectOutputApps: "interactive apps",
    projectOutputCourse: "Course",
    projectOutputRpubsTitle: "RPubs Papers",
    projectOutputPapersShort: "papers",
    projectOutputOpen: "Open work",
    projectOutputNote: "Identical links are displayed once to keep the gallery concise and easy to browse.",
    navAcademicCalendar: "Calendar",
    academicKicker: "Academic Calendar",
    academicTitle: "Odd Semester 2026/2027 in one infographic.",
    academicText: "A visual summary of Universitas Padjadjaran academic activities for new student admission, classes, administration, exams, grades, graduation, and semester closing.",
    academicOpenPdf: "Open UNPAD 2026 Academic Calendar",
    academicSemesterLabel: "Odd Semester",
    academicPdfBadge: "Official PDF document available",
    accreditationKicker: "Master's Accreditation",
    accreditationTitle: "Applied Statistics Master's, FMIPA UNPAD",
    accreditationText: "Accredited UNGGUL by LAMSAMA in recognition of the academic quality of the Applied Statistics Master's Program.",
    accreditationView: "View full certificate",
    accreditationNumber: "Certificate number",
    accreditationValidUntil: "Valid until",
    academicSummaryClasses: "Classes",
    academicSummaryMidterm: "Midterm Exams",
    academicSummaryFinal: "Final Exams",
    academicSummaryGraduation: "Graduation",
    academicAugOrientation: "New student orientation",
    academicAugPmb: "New student admission ceremony",
    academicAugKrs: "Course registration for new students",
    academicAugClassStart: "First class period begins",
    academicAugMonev: "Semester data monitoring for PDDIKTI reporting",
    academicAugPkrs: "Course registration revision period",
    academicSepDies: "Universitas Padjadjaran anniversary",
    academicSepLeaveSk: "Dean decree deadline for academic leave",
    academicSepStatus: "Student status determination deadline",
    academicOctMidterm: "Midterm exams",
    academicOctPddikti: "PDDIKTI reporting for previous even semester",
    academicOctGradDeadline: "Graduation Wave I registration deadline",
    academicOctClassResume: "Second class period",
    academicNovGraduation: "Graduation Ceremony Wave I",
    academicDecFinal: "Final exams",
    academicDecGrades: "Final exam result announcement",
    academicJanPayment: "Even semester tuition payment",
    academicJanSchedule: "Even semester class schedule upload",
    academicJanGradeProgram: "Grade T revision at program level",
    academicJanGradDeadline: "Graduation Wave II registration deadline",
    academicJanLeaveRequest: "Academic leave/temporary study suspension request deadline",
    academicJanGradeFaculty: "Grade T revision at faculty level",
    academicJanAdvising: "Academic advising period",
    academicFebGraduation: "Graduation Ceremony Wave II",
    academicFebEnd: "Odd Semester closing date",
    academicSourceTitle: "Calendar source",
    academicSourceText: "Summarized from Universitas Padjadjaran Academic Activity Calendar 2026/2027.",
    courseworkTitle: "Coursework-Based Master's",
    coursework1: "21 credits of required courses.",
    coursework2: "9 credits of elective courses.",
    coursework3: "12 thesis credits: SUR 2 credits, SKR 4 credits, and Master's Final Defense 6 credits.",
    researchTitle: "Research-Based Master's",
    research1: "12 credits of required courses.",
    research2: "9 credits of research skills and 9 credits of publication.",
    research3: "12 thesis credits focused on innovative research and scientific dissemination.",
    rplTitle: "Recognition of Prior Learning",
    rpl1: "Recognition of formal, non-formal, informal learning outcomes, or work experience.",
    rpl2: "Courses eligible for recognition follow the RPL table in the 2025 OBE Curriculum Revised Edition.",
    rpl3: "Thesis courses and selected foundation courses are still taken in the program.",
    curriculumDocsKicker: "Curriculum Documents",
    curriculumDocsTitle: "Curriculum document archive 2020-2025 Revised",
    curriculumDocsText: "Curriculum documents and academic papers are provided as official references and academic archives. The latest curriculum is available as both PDF and web version.",
    curriculumDocsCountLabel: "curriculum/academic paper documents",
    curriculumDocsAsk: "Ask the chatbot about documents",
    lamsamaKicker: "LAMSAMA",
    lamsamaTitle: "LAMSAMA accreditation documents for the Applied Statistics Master's Program.",
    lamsamaText: "Assessment result, quality monitoring, and accreditation follow-up archive with the Independent Accreditation Agency for Natural Sciences and Formal Sciences.",
    lamsamaPeriodLabel: "Report period",
    lamsamaCountLabel: "PDF documents",
    lamsamaAssessmentLabel: "Site assessment",
    lamsamaAsk: "Ask the chatbot about LAMSAMA",
    lamsamaAccreditation2027: "Applied Statistics Master's Data Verification",
    lamsamaUpdateData: "Update LAMSAMA Data",
    lamsamaLoginNote: "Internal access: the next page will ask for email and a dedicated access password.",
    lamsamaYearLabel: "Report year",
    lamsamaSequenceLabel: "Year ",
    lamsamaArchive: "Accreditation Report",
    lamsamaOpen: "Open PDF report",
    lamsamaAskDocument: "Ask chatbot",
    lamsamaAssessmentDoc: "Assessment document",
    noLamsamaReports: "LAMSAMA documents are not yet available.",
    skDocKicker: "Decree Documents",
    skDocTitle: "Archive of management and quality assurance decrees.",
    skDocText: "Official documents supporting governance structure, faculty leadership, and the quality assurance system of the Applied Statistics Master's Program at FMIPA Universitas Padjadjaran.",
    skDocSummaryLabel: "Sub-block",
    skDocManagerLabel: "Management Documents",
    skDocCountLabel: "PDF documents",
    skDocManagerBadge: "Management Documents",
    skDocManagerTitle: "Program, Faculty, and Quality Assurance Management Decrees",
    skDocManagerText: "These documents are arranged as a public archive for governance, accreditation, quality evaluation, and program administration needs.",
    skDocUpdated: "Updated 31 August 2026",
    skDocOpen: "Open Document",
    pkmKicker: "Community Engagement",
    pkmTitle: "Applied statistics community engagement activity archive.",
    pkmText: "This block collects Program Pengabdian reports as documentation of academic contribution, statistical application, and program collaboration with communities.",
    pkmSummaryLabel: "Available documents",
    pkmSummaryText: "PDF report",
    pkmFocusLabel: "Activity focus",
    pkmFocusText: "Community engagement based on applied statistics",
    pkmAsk: "Ask the chatbot about community engagement",
    pkmArchive: "PKM Report",
    pkmPeriodLabel: "Period",
    pkmFocusCardLabel: "Focus",
    pkmOpen: "Open PDF report",
    pkmAskDocument: "Ask chatbot",
    noPkmReports: "Community engagement reports are not yet available.",
    roadmapKicker: "Research Roadmap",
    roadmapTitle: "A structured and impactful research direction for the Applied Statistics Master's Program.",
    roadmapText: "The research roadmap serves as a reference for developing research themes, faculty-student collaboration, scientific publications, and the program's scholarly contribution.",
    roadmapOpenHtml: "Open HTML Roadmap",
    roadmapOpenPdf: "Open Final PDF",
    roadmapYearLabel: "Document year",
    roadmapFormatLabel: "Format",
    roadmapFormatValue: "Bilingual",
    roadmapStatusLabel: "Status",
    roadmapStatusValue: "Final",
    roadmapAxisBadge: "Research direction map",
    roadmapAxisTitle: "Research priorities are organized to strengthen the VMTS, OBE curriculum, and publication record.",
    roadmapAxisMethod: "Statistical method development",
    roadmapAxisComputation: "Computation, AI, and data science",
    roadmapAxisApplied: "Health, social, industrial, and environmental applications",
    roadmapAxisPublication: "Publication, collaboration, and scientific dissemination",
    grantKicker: "Faculty Research Grants",
    grantTitle: "A research portfolio built through data, collaboration, and impact.",
    grantText: "Faculty research grant and funding records across methodological development, health, environment, technology, society, actuarial science, and artificial intelligence.",
    grantTotalLabel: "Research activities",
    grantFundingLabel: "Total funding",
    grantDocumentLabel: "Restricted contracts",
    grantAllYears: "All Years",
    grantSearchLabel: "Search research grants",
    grantSearchPlaceholder: "Search researchers, titles, schemes, or funding sources",
    grantDownloadSource: "Admin-only contract data",
    grantAccessNotice: "Lecturer contracts for 2023–2026 are available in the contract archive below. Other documents retain their respective access requirements.",
    grantShownLabel: "activities shown",
    grantResearcherLabel: "Lead researcher",
    grantSchemeLabel: "Research scheme",
    grantFundingSourceLabel: "Funding source",
    grantContractLabel: "Contract number",
    grantAmountLabel: "Funding amount",
    grantOpenDocument: "Admin-only document",
    grantDocumentUnavailable: "Contract not available",
    grantNotListed: "Not listed",
    grantNoResults: "No research grants match your search.",
    publicationKicker: "Faculty Publications",
    publicationTitle: "A publication record strengthening the contribution of Statistics.",
    publicationText: "A summary of Statistics faculty publications collected from public SINTA sources for the 2022–2026 period.",
    publicationTotalLabel: "Publications captured",
    publicationFacultyLabel: "Faculty profiles",
    publicationPeriodLabel: "Data period",
    publicationSheetKicker: "Workbook Summary",
    publicationSheetTitle: "Overview of each data sheet.",
    publicationOpenWorkbook: "Open Excel workbook",
    publicationYearKicker: "Annual Trend",
    publicationYearTitle: "Publications by year",
    publicationIndexKicker: "Index Sources",
    publicationIndexTitle: "Public source composition",
    publicationCategoryKicker: "Categories",
    publicationCategoryTitle: "SINTA and Scopus quartiles",
    publicationDataNote: "This is a verified public-data version. Full publications behind SINTA Insight or official login may not be included.",
    publicationViewRecords: "Publication Records",
    publicationViewFaculty: "Faculty Profiles",
    publicationAllYears: "All Years",
    publicationSearchLabel: "Search publications or faculty",
    publicationSearchPlaceholder: "Search titles, faculty, journals, categories, or IDs",
    publicationRecordsShown: "publications shown",
    publicationFacultyShown: "faculty profiles shown",
    publicationSheetLabel: "Sheet",
    publicationLecturerLabel: "Faculty member",
    publicationVenueLabel: "Journal / proceedings",
    publicationIndexSourceLabel: "Index source",
    publicationSintaScoreLabel: "SINTA Score 3Yr",
    publicationHIndexLabel: "Scopus H-Index",
    publicationCapturedLabel: "Publications captured",
    publicationSintaIdLabel: "SINTA ID",
    publicationScopusIdLabel: "Scopus ID",
    publicationOpenSinta: "Open SINTA profile",
    publicationNoRecords: "No publications match the selected filters.",
    publicationNoFaculty: "No faculty profiles match the selected filters.",
    collabPublicationKicker: "Faculty-Student Collaboration",
    collabPublicationTitle: "Joint publications as part of the program's research culture.",
    collabPublicationText: "Explore joint publications by Applied Statistics Master's students and faculty. Search authors, filter by year, and open publication links.",
    collabPublicationMetricInteractive: "Interactive catalog",
    collabPublicationMetricArchive: "Document archive",
    collabPublicationBadge: "Joint Publications",
    collabPublicationReportTitle: "Joint Publications Dashboard of the Applied Statistics Master's Program",
    collabPublicationReportText: "Explore publications by faculty, student, year, and topic. View research topic charts, annual trends, and 144 unique faculty–student pairs. Publication links and source evidence are available in the catalog; the PDF archives the previous report.",
    collabPublicationOpenHtml: "Open Collaboration Dashboard",
    collabPublicationOpenPdf: "Open PDF Archive",
    collabPublicationVisualLabel: "Research Ecosystem",
    collabPublicationVisualTitle: "Mapping publications and faculty–student collaboration.",
    collabPublicationVisualVerified: "Publications counted",
    collabPublicationVisualTopics: "Primary research topics",
    collabPublicationScope: "66 catalog entries; 65 counted and 1 awaiting publication-date verification. Topics are reviewed from titles; 2026 is an incomplete year.",
    collabPublicationVisualPeriod: "Data period",
    collabPublicationVisualFaculty: "Faculty",
    collabPublicationVisualFacultyRole: "18 faculty authors",
    collabPublicationVisualStudent: "Students",
    collabPublicationVisualStudentRole: "62 student authors",
    collabPublicationVisualMethod: "Methodology",
    collabPublicationVisualDissemination: "Dissemination",
    collabHkiBadge: "Intellectual Property Rights",
    collabHkiTitle: "IPR outputs from student-faculty research.",
    collabHkiText: "A curated set of copyright registration certificates for statistical, computational, and data science applications developed through collaboration between Applied Statistics Master's students and faculty supervisors.",
    collabHkiMetaCertificates: "IPR certificates",
    collabHkiMetaType: "Computer Programs",
    collabHkiMetaOutput: "Applied research outputs",
    collabHkiOpen: "Open IPR",
    collabHkiDilaTitle: "An R-Shiny application for high-resolution earthquake magnitude mapping using Bayesian spatiotemporal SPDE.",
    collabHkiKikiTitle: "An R-Shiny application for explainable spatial machine learning in stunting modeling and prediction.",
    collabHkiSalwaTitle: "An R-Shiny application for earthquake insurance/reinsurance modeling: hazard, exposure, vulnerability, and financial loss.",
    collabHkiWandaTitle: "A Python application for hate speech detection on social media X using IndoBERT and SWAG.",
    collabWorkshopBadge: "Collaborative Academic Activity",
    collabWorkshopTitle: "Earthquake Insurance Modeling and Optimal Retention Workshop",
    collabWorkshopText: "Documentation of an Applied Statistics Master's student participating in an international workshop on earthquake insurance/reinsurance modeling, catastrophe risk actuarial methods, and statistical computing.",
    collabWorkshopDate: "Date",
    collabWorkshopVenue: "Venue",
    collabWorkshopTopic: "Topic",
    collabWorkshopOpen: "Open Workshop News",
    pksMoaKicker: "PKS-MoA",
    pksMoaTitle: "National and international partnership network.",
    pksMoaText: "A portfolio of agreements for education, research, student exchange, and community engagement with institutional partners.",
    pksMoaTotal: "Total partnerships",
    pksMoaNational: "National",
    pksMoaInternational: "International",
    pksMoaFilterAll: "All",
    pksMoaSearchLabel: "Search partnerships",
    pksMoaSearchPlaceholder: "Search partners, activities, or document numbers",
    pksMoaSource: "Admin-only source table",
    pksMoaAccessNotice: "PKS, MoU, and MoA documents are accessible only to the administrator.",
    pksMoaRecorded: "partnership documents shown",
    pksMoaPartner: "Collaborating partner",
    pksMoaDocument: "Recorded document",
    pksMoaOpen: "Admin-only document",
    pksMoaSourceTable: "Admin-only document",
    pksMoaNoResults: "No partnerships match your search.",
    adminAccessKicker: "Restricted Access",
    adminAccessTitle: "Administrator-only document",
    adminAccessText: "PKS/MoA and research contract documents are not available for public access. Please contact the administrator at mindra@unpad.ac.id.",
    adminAccessEmailLabel: "Document administrator",
    adminAccessContextLabel: "Requested document",
    adminAccessContact: "Contact administrator",
    adminAccessClose: "Close",
    adminAccessCloseLabel: "Close dialog",
    scholarshipKicker: "Scholarships and Mobility",
    scholarshipTitle: "Funding opportunities for study, research, and global mobility.",
    scholarshipText: "Quick access to national and international scholarships, research funding, and mobility opportunities relevant to the graduate community.",
    scholarshipCountLabel: "available programs",
    scholarshipCoverage: "Study · Research · Mobility",
    scholarshipNote: "Application dates, funding coverage, and eligibility requirements follow the latest information from each provider.",
    scholarshipAsk: "Ask the chatbot about scholarships",
    scholarshipAudience: "Audience",
    scholarshipOfficial: "Visit official website",
    scholarshipAskProgram: "Ask chatbot",
    scholarshipOfficialSite: "Official website",
    noScholarships: "Scholarship information is not yet available.",
    curriculumDocPeriod: "Period",
    curriculumDocArchive: "PDF Archive",
    openWebVersion: "Open Web Version",
    lectureEvalKicker: "Course Delivery Evaluation",
    lectureEvalTitle: "Session-by-session monitoring from session 1 to 16.",
    lectureEvalText: "This block contains course delivery evaluation reports by session/meeting. It is different from PBM-Lecturer Evaluation conducted at the end of the semester.",
    lectureEvalCtaLabel: "Student Monitoring Form",
    lectureEvalCtaText: "Submit Odd Semester MStat Evaluation",
    lectureEvalCountLabel: "HTML report",
    lectureEvalAsk: "Ask the chatbot about course evaluation",
    lectureEvalArchive: "HTML Report",
    lectureEvalSessions: "Sessions",
    lectureEvalMonitoring: "Student monitoring",
    lectureEvalOpenHtml: "Open HTML Report",
    pbmEvalKicker: "PBM-Lecturer Evaluation",
    pbmEvalTitle: "PBM-Lecturer Evaluation archive by semester.",
    pbmEvalText: "PBM-Lecturer Evaluation documents are organized as quick-access blocks for academic quality archives, teaching-learning process review, and lecturer performance monitoring by semester.",
    pbmEvalCountLabel: "evaluation documents",
    pbmEvalAsk: "Ask the chatbot about PBM-Lecturer Evaluation",
    pbmEvalArchive: "Evaluation Archive",
    pbmEvalSemester: "Semester",
    pbmEvalAcademicYear: "Academic year",
    thesisGuideKicker: "Thesis Guides",
    thesisGuideTitle: "Thesis writing and implementation guide documents.",
    thesisGuideText: "Official references for thesis writing, Research Proposal Seminar, Research Progress Seminar, and Master's Final Defense.",
    thesisGuideCountLabel: "guide documents",
    thesisGuideAsk: "Ask the chatbot about guides",
    thesisOnlineAccessTitle: "Online Thesis System Guide",
    thesisOnlineAccessText: "Bilingual guidance on using Online Thesis for log books, documents, schedules, and SUR-SKR-SAM assessments.",
    academicGuideKicker: "Academic Guide",
    academicGuideTitle: "Academic documents for the Applied Statistics Master's Program.",
    academicGuideText: "This document is provided as a quick reference for academic regulations and SOPs for the Applied Statistics Master's Program.",
    academicGuideCountLabel: "academic document",
    academicGuideAsk: "Ask the chatbot about the academic guide",
    academicGuideDocTitle: "S2 Academic Document",
    academicGuideDocText: "An academic guide from the @SOP folder to help students and program managers access academic regulations quickly.",
    academicGuideTopic1: "Academic regulations and administration",
    academicGuideTopic2: "SOP reference for the Applied Statistics Master's Program",
    academicGuideTopic3: "Direct PDF access from the website",
    graduateCompetencyKicker: "Graduate Profile",
    graduateCompetencyTitle: "Flexible graduate profiles for academia, research, consulting, and industry.",
    academicianTitle: "Academician",
    academicianText: "Prepared for careers as lecturers, instructors, and academic mentors through higher education's three missions.",
    researcherTitle: "Researcher",
    researcherText: "Able to conduct innovative research in theoretical and applied statistics and produce quality scientific work.",
    consultantTitle: "Consultant",
    consultantText: "Provides statistical data analysis and problem-solving services for institutions and organizations.",
    practitionerTitle: "Practitioner",
    practitionerText: "Works as an analytics professional in companies, government, industry, research institutions, and consulting services.",
    alumniKicker: "Graduates & Theses",
    alumniTitle: "Graduate research record 2022-2026",
    alumniText: "A summary of thesis titles, supervisors, research themes, and graduation years based on master's program graduate data.",
    workspaceThesisTitles: "Student Thesis Titles",
    alumniSearchLabel: "Search graduates or theses",
    alumniSearchPlaceholder: "Name, topic, supervisor, year...",
    alumniDisplayed: "theses shown",
    alumniYearDistribution: "Graduation Year Distribution",
    alumniResearchThemes: "Dominant Research Themes",
    tracerKicker: "Tracer Study",
    tracerTitle: "Tracer studies and graduate user satisfaction.",
    tracerText: "This block separates alumni survey reports and graduate user satisfaction reports so program outcomes are easier to review.",
    tracerCtaBadge: "Official Unpad Form",
    tracerCtaTitle: "Fill Out Universitas Padjadjaran Tracer Study",
    tracerCtaText: "Graduates can leave their career and study-experience record through Unpad's official tracer study form.",
    tracerCtaButton: "Open Tracer Study Form",
    tracerAlumniKicker: "Alumni",
    tracerAlumniTitle: "Alumni survey",
    tracerAlumniText: "Annual tracer study reports for first-job waiting time, graduate responses, and early employment indicators.",
    tracerCountLabel: "tracer study reports",
    tracerAsk: "Ask the chatbot about tracer studies",
    tracerSummaryBadge: "Dynamic Summary",
    tracerSummaryTitle: "Graduate outcomes in one view.",
    tracerSummaryText: "Select a year from 2022-2026 to update every indicator and chart. The 2024-2026 primary trend uses the current dataset; 2022-2023 are shown as historical comparisons.",
    tracerSummaryCumulative: "Cumulative coverage",
    tracerSummaryOpenReport: "Open this year's report",
    tracerSummaryResponses: "Responses analyzed",
    tracerSummaryMeanWait: "Average waiting time",
    tracerSummaryMonths: "months",
    tracerSummaryUnder3: "First job <= 3 months",
    tracerSummaryBeforeGraduate: "Working before graduation",
    tracerSummaryIncomeUmr: "Income >= minimum wage",
    tracerSummaryApplied: "Statistics applied at work",
    tracerSummaryTrendTitle: "Key indicator trend",
    tracerSummaryTrendText: "Cumulative 2024-2026 comparison from the same data source.",
    tracerSummaryWaitTitle: "Waiting-time distribution",
    tracerSummaryWaitText: "Graduates already working before graduation are included in the 0-month category.",
    tracerSummaryIncomeTitle: "Income progression",
    tracerSummaryIncomeText: "First-job income distribution compared with current income.",
    tracerSummaryFirstIncome: "First-job income",
    tracerSummaryCurrentIncome: "Current income",
    tracerSummaryQualityTitle: "Outcome relevance and quality",
    tracerSummaryFieldAlignment: "Aligned with field of study",
    tracerSummaryEducationAlignment: "Aligned with education level",
    tracerSummaryHelpful: "Competencies support the job",
    tracerSummarySatisfaction: "Satisfied with current job",
    tracerSummaryValid: "valid responses",
    tracerSummaryHistoricalTitle: "Historical benchmark 2022-2023",
    tracerSummaryHistoricalText: "Uses the original dataset; shown as context and not directly compared with the primary trend.",
    tracerSummaryReference: "Indicator references",
    tracerSummaryNoData: "Tracer study summary data is not available yet.",
    graduateUserKicker: "Graduate Users",
    graduateUserTitle: "Graduate user survey",
    graduateUserText: "Graduate user satisfaction reports at program and faculty levels as references for graduate quality evaluation.",
    graduateUserCountLabel: "user satisfaction reports",
    graduateUserAsk: "Ask the chatbot about graduate users",
    graduateUserLevel: "Level",
    graduateUserFormat: "Format",
    graduateUserPages: "Pages",
    graduateUserOpen: "Open report",
    graduateUserAskDocument: "Ask chatbot",
    specialMomentKicker: "Special Moment",
    specialMomentTitle: "Photo gallery by cohort 2022-2025.",
    specialMomentText: "Student activities and shared moments are organized by cohort so visitors can browse them easily without loading every photo at once.",
    specialMomentTotalLabel: "Total photos",
    specialMomentShown: "photos shown",
    specialMomentPhotos: "photos",
    specialMomentOpen: "Open photo",
    specialMomentCohort: "Cohort",
    testimonialKicker: "Video Testimonials",
    testimonialTitle: "Short stories from the Applied Statistics Master's community.",
    testimonialText: "A collection of experiences and reflections on the Applied Statistics Master's Program at FMIPA Universitas Padjadjaran.",
    testimonialTotalLabel: "Total videos",
    testimonialS2Only: "Applied Statistics Master's information only",
    testimonialBadge: "Applied Statistics Master's",
    testimonialPlay: "Play video",
    testimonialUnsupported: "Your browser does not support HTML5 video playback.",
    coursesKicker: "Courses",
    coursesTitle: "Course list in the 2026 Curriculum",
    coursesSearchLabel: "Search courses",
    coursesSearchPlaceholder: "Machine learning, spatial, survival...",
    filterAll: "All",
    filterRequired: "Required",
    filterElective: "Elective",
    filterResearch: "Research",
    filterSkills: "Skills",
    filterPublication: "Publication",
    tableCourseId: "Course",
    tableCourseEn: "Indonesian Name",
    tableCredits: "Credits",
    tableGroup: "Group",
    materialsKicker: "Learning Materials",
    materialsTitle: "2026 AI-Revised RPS Learning Materials",
    materialsText: "HTML materials, presentation summaries, and learning contracts have been aligned with the revised RPS. The program learning outcomes remain unchanged; responsible AI accelerates the attainment of course and sub-course learning outcomes.",
    materialsSearchLabel: "Search materials",
    materialsSearchPlaceholder: "Spatial, actuarial, regression, epidemiology...",
    materialsShown: "materials shown",
    materialsAsk: "Ask the chatbot about materials",
    syllabusKicker: "Syllabus",
    syllabusTitle: "Course syllabi from the 2026 Curriculum",
    syllabusText: "Each entry contains descriptions, topics, and references extracted from the official curriculum document.",
    syllabusSearchLabel: "Search syllabus",
    syllabusSearchPlaceholder: "Machine Learning, Database, SUR...",
    syllabusShown: "syllabi shown",
    syllabusAsk: "Ask the chatbot",
    rpsKicker: "RPS 2026",
    rpsTitle: "RPS documents for required and elective courses.",
    rpsText: "All Semester Learning Plan documents from the @RPS 2026 folder are organized as a searchable PDF catalog that can be opened directly.",
    rpsSearchLabel: "Search RPS",
    rpsSearchPlaceholder: "Regression, Survival, Database...",
    rpsShown: "RPS shown",
    rpsAsk: "Ask the chatbot about RPS",
    rpsRequired: "Required Courses",
    rpsElective: "Elective Courses",
    rpsDocument: "RPS Document",
    rpsCredits: "Credits",
    rpsCourseCode: "Course code",
    s3Kicker: "Doctoral Statistics Site",
    s3Title: "Doctoral Program in Statistics, FMIPA Unpad.",
    s3Text: "An information space for the doctoral program containing vision, mission, objectives, graduate profiles, learning outcomes, academic documents, and all doctoral course/activity RPS files.",
    s3StudyLoad: "Study Load",
    s3ResearchBased: "Research-based curriculum",
    s3FullTime: "Full-time",
    s3PartTime: "Part-time",
    s3Semester: "semesters",
    s3RpsMetric: "Doctoral RPS",
    s3Documents: "documents",
    s3CplMetric: "Learning outcomes",
    s3Outcomes: "outcomes",
    s3VisionLabel: "Vision",
    s3VisionTitle: "Excellent, internationally reputable, and impactful.",
    s3MissionLabel: "Mission",
    s3MissionTitle: "Doctoral education, original research, computation, and collaboration.",
    s3ObjectivesLabel: "Objectives",
    s3DocsLabel: "Academic Documents",
    s3ProfilesKicker: "Doctoral Graduate Profiles",
    s3ProfilesTitle: "Four graduate profiles: doctoral academics, research leaders and methodology developers, and statistical scientists in health and energy transition.",
    s3CplKicker: "Program Learning Outcomes",
    s3CplTitle: "Eight doctoral learning outcomes aligned with KKNI Level 9.",
    s3SurveysKicker: "Doctoral Surveys",
    s3SurveysTitle: "Stakeholder input and prospective applicant interest for the doctoral statistics program.",
    s3SurveysText: "These two forms collect input on vision, mission, graduate profile, doctoral study interest, and intended research fields.",
    s3SurveyFill: "Fill survey",
    s3SurveyArchive: "Open HTML archive",
    s3RpsKicker: "Doctoral Statistics RPS",
    s3RpsTitle: "RPS catalog for doctoral courses and academic activities.",
    s3RpsText: "All RPS files from @Dokumen S3/RPS_S3_Statistika are organized as a searchable PDF catalog that can be opened and queried through the chatbot.",
    s3RpsSearchLabel: "Search doctoral RPS",
    s3RpsSearchPlaceholder: "SUR, dissemination, research foundation...",
    s3RpsShown: "RPS shown",
    s3RpsAsk: "Ask chatbot about doctoral RPS",
    s3OpenDocx: "Open PDF",
    s3AskChatbot: "Ask chatbot",
    s3Credits: "credits",
    s3GroupAll: "All doctoral RPS",
    s3NoData: "Doctoral program data is not available yet.",
    s3NoRps: "No matching doctoral RPS was found.",
    commentsKicker: "Comments & Visitor Trace",
    commentsTitle: "Comment space and website visit summary.",
    commentsText: "This section is prepared for public comments and visitor analytics using external services that work safely with static websites.",
    commentsPublicTitle: "Visitor comments",
    commentsConfigNeeded: "Comments are ready to activate after the Giscus configuration is added.",
    visitorTitle: "Visitor statistics",
    visitorTotal: "Total visits",
    visitorOrigin: "Country/city",
    openAnalyticsDashboard: "Open dashboard",
    analyticsActiveTitle: "Visitor country/city details are available in the dashboard.",
    loadingMetric: "Loading",
    metricUnavailable: "View dashboard",
    chatKicker: "Academic Chatbot",
    chatTitle: "Ask About the Applied Statistics Master's Curriculum",
    chatText: "The chatbot answers are grounded in the revised 2025 OBE curriculum extraction, 2020-2025 revised curriculum documents, course delivery evaluations, PBM-Lecturer Evaluation, academic guides, thesis guides, course syllabi, RPS PDFs, HTML learning material catalog, graduate data, tracer studies, LAMSAMA, community engagement reports, Special Moment gallery, and administrative summaries from SMUP.",
    knowledgePieces: "indexed knowledge chunks",
    assistantName: "Program Assistant",
    loadingKnowledge: "Loading knowledge base",
    promptSks: "Credits?",
    promptPath: "Study paths",
    promptVision: "Vision mission",
    promptProfile: "Graduate profile",
    promptDataScience: "Data science",
    promptSyllabus: "ML syllabus",
    promptRps: "Regression RPS",
    promptMaterials: "HTML material",
    promptGuide: "Thesis guide",
    promptThesisFlow: "SUR SKR SAM",
    promptAlumni: "Graduate theses",
    promptTracer: "Tracer 2026",
    promptCurriculumDocs: "2025 Revised Document",
    promptLectureEvaluation: "Course Evaluation",
    promptPbmEvaluation: "PBM-Lecturer Evaluation",
    welcomeText: "Welcome to the Master's Program in Applied Statistics, FMIPA Unpad. How can we help you?",
    welcomeSources: "Main sources: revised 2025 OBE Curriculum, curriculum documents, course delivery evaluations, PBM-Lecturer Evaluation, academic guides, thesis guides, graduate data, tracer studies, graduate user satisfaction reports, LAMSAMA, community engagement reports, Special Moment gallery, RPS 2026, and learning material catalog",
    questionLabel: "Question",
    questionPlaceholder: "Type a question...",
    send: "Send",
    footerText: "A professional website with a curriculum knowledge-base chatbot.",
    backTop: "Back to top",
    openPdf: "Open PDF",
    openHtml: "Open HTML",
    openGuide: "Open Guide",
    openThesisOnline: "Open Online Thesis",
    openReport: "Open report",
    openMaterial: "Open Material",
    openSummary: "Open Summary",
    openContract: "Open Contract",
    openQuiz: "Quiz",
    openRpubs: "Open RPubs",
    openRegressionSection: "Concepts & Theory",
    askChatbot: "Ask chatbot",
    educationGuideKicker: "Education Guide",
    educationGuideTitle: "Education and academic guides for the Applied Statistics Master's Program.",
    educationGuideText: "The 2022-2025 Academic Guide and the 2026-2030 Education Guide are grouped together so older and newest academic references are easy to find.",
    educationGuideCountLabel: "guide documents",
    educationGuideAsk: "Ask the chatbot about the guide",
    educationGuideAcademicTitle: "Academic Guide 2022-2025",
    educationGuideAcademicText: "The 2022-2025 academic reference from the @SOP folder for regulations and academic administration of the Applied Statistics Master's Program.",
    educationGuideEducationTitle: "Education Guide 2026-2030",
    educationGuideEducationText: "The newest education guide is available as an HTML page for direct reading and as a PDF official archive.",
    educationGuideThesisOnlineTitle: "Online Thesis Guide",
    educationGuideThesisOnlineText: "A usage guide for the Online Thesis system for the head of program, supervisors/examiners, and students.",
    bilingualGuideLabel: "ID + EN",
    aiGuideKicker: "AI Usage Guide",
    aiGuideTitle: "References for generative AI use in learning.",
    aiGuideText: "This block collects guides and regulations for generative AI use so that its adoption remains ethical, transparent, and aligned with academic rules.",
    aiGuideCountLabel: "AI documents",
    aiGuideAsk: "Ask the chatbot about AI guidance",
    aiGuideRegulationTitle: "Rector Regulation No. 8 of 2025",
    aiGuideRegulationText: "Rules on the use of generative artificial intelligence in learning activities at Universitas Padjadjaran.",
    aiGuideBookTitle: "Higher Education AI Usage Guidebook",
    aiGuideBookText: "A practical guide for using generative AI in learning, writing, assessment, and academic ethics in higher education.",
    pages: "pages",
    folder: "Folder",
    fileHtml: "HTML file",
    noThesisGuides: "Thesis guides are not available yet.",
    noCurriculumDocs: "Curriculum documents are not available yet.",
    noLectureEvaluations: "Course delivery evaluation reports are not available yet.",
    noPbmEvaluations: "PBM-Lecturer Evaluation documents are not available yet.",
    noCourses: "No matching courses found.",
    noSyllabus: "No matching syllabus found.",
    noRpsDocs: "No matching RPS document found.",
    noMaterials: "No matching materials found.",
    noTracer: "Tracer study reports are not available yet.",
    noGraduateUserReports: "Graduate user satisfaction reports are not available yet.",
    noSpecialMoments: "Special Moment photos are not available yet.",
    noTestimonials: "Applied Statistics Master's testimonial videos are not available yet.",
    noAlumni: "No matching graduate data found.",
    studyMaterials: "Topics and references",
    topics: "Topics",
    references: "References",
    noTopics: "Topics are not available yet.",
    noReferences: "References are not available yet.",
    responses: "Responses",
    medianWait: "Median wait",
    under3Months: "<= 3 months",
    beforeGraduation: "Before graduation",
    graduationYear: "Graduation year",
    appliedStatistics: "Applied Statistics",
    npmUnavailable: "Student ID unavailable",
    advisors: "Supervisors",
    notAvailable: "Not available",
    and: "and",
    you: "You",
    searchingKnowledge: "Searching the curriculum knowledge base...",
    source: "Source",
    pageShort: "p.",
    modePrefix: "Mode",
    modeServer: "Knowledge base server",
    modeServerApi: "API + knowledge base",
    modeLocal: "Local knowledge base",
    modeLocalStatic: "Static local knowledge base",
    modeLocalFallback: "Fallback knowledge base",
    modeFallbackLocal: "Local fallback"
  }
};

const GROUP_LABELS = {
  id: {
    Semua: "Semua",
    Wajib: "Wajib",
    Pilihan: "Pilihan",
    Riset: "Riset",
    "Keterampilan Riset": "Keterampilan Riset",
    Publikasi: "Publikasi",
    "Mata Kuliah": "Mata Kuliah",
    "Materi Kuliah": "Materi Kuliah"
  },
  en: {
    Semua: "All",
    Wajib: "Required",
    Pilihan: "Elective",
    Riset: "Research",
    "Keterampilan Riset": "Research Skills",
    Publikasi: "Publication",
    "Mata Kuliah": "Course",
    "Materi Kuliah": "Learning Material"
  }
};

const LANGUAGE_KEY = "s2-statistika-language";
let currentLang = "id";
try {
  currentLang = localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "id";
} catch (error) {
  currentLang = "id";
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function t(key) {
  return I18N[currentLang]?.[key] || I18N.id[key] || key;
}

function normalizeWorkspacePanelId(id) {
  if (id === "program-pengabdian") return "pkm";
  if (id === "lulusan-tesis") return "lulusan";
  if (id === "peo" || id === "obe-alignment") return "program-profile";
  if (id === "panduan-akademik") return "pedoman-pendidikan";
  if (id === "prestasi-mahasiswa") return "mahasiswa";
  return id;
}

function workspacePanelScrollTargetFromHash(id) {
  if (id === "program-pengabdian") return id;
  if (id === "peo" || id === "obe-alignment") return id;
  return id === "prestasi-mahasiswa" ? "prestasi-mahasiswa" : "";
}

function groupLabel(value) {
  return GROUP_LABELS[currentLang]?.[value] || GROUP_LABELS.id[value] || value || "";
}

function activeWorkspaceIdFromHash() {
  const id = normalizeWorkspacePanelId(decodeURIComponent(location.hash.replace(/^#/, "")));
  return workspacePanelIds.includes(id) ? id : "kalender-akademik";
}

function workspaceProgramForPanel(panelId, fallback = activeWorkspaceProgram) {
  if (panelId === "web-s3" || ["s3-vision-mission", "s3-tujuan", "s3-profil", "s3-cpl", "s3-dokumen", "s3-survei", "s3-rps", "s3-panduan-disertasi"].includes(panelId)) return "s3";
  if (panelId === "kalender-akademik") return "none";
  if (panelId === "chatbot" || panelId === "komentar") {
    return fallback === "s3" ? "s3" : "s2";
  }
  return workspacePanelIds.includes(panelId) ? "s2" : "none";
}

function setWorkspaceProgram(program = "none") {
  activeWorkspaceProgram = ["s2", "s3"].includes(program) ? program : "none";
  if (workspaceLayout) {
    workspaceLayout.dataset.program = activeWorkspaceProgram;
  }
}

function scrollWorkspaceToLayout() {
  if (!workspaceLayout) return;
  const stickyHeaderHeight = document.querySelector(".site-header")?.offsetHeight || 0;
  const targetTop = window.scrollY + workspaceLayout.getBoundingClientRect().top - stickyHeaderHeight - 12;
  window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
}

function scrollWithinWorkspacePanel(anchorId) {
  if (!anchorId) return;
  const anchor = document.getElementById(anchorId);
  const activePanel = document.querySelector(".workspace-panels > .section.active-panel");
  if (!anchor || !activePanel || !activePanel.contains(anchor)) return;
  const panelRect = activePanel.getBoundingClientRect();
  const anchorRect = anchor.getBoundingClientRect();
  const top = activePanel.scrollTop + anchorRect.top - panelRect.top - 14;
  activePanel.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

function hydrateWorkspaceFrames(panelId) {
  const panel = document.getElementById(panelId);
  if (!panel) return;
  panel.querySelectorAll("iframe[data-src]").forEach((frame) => {
    if (!frame.getAttribute("src")) {
      frame.setAttribute("src", frame.dataset.src || "");
    }
  });
}

function setActiveWorkspacePanel(
  panelId = activeWorkspaceIdFromHash(),
  shouldScroll = false,
  programOverride = "",
  panelScrollTarget = ""
) {
  if (panelId === "web-s3" && ["s3-vision-mission", "s3-tujuan", "s3-profil", "s3-cpl", "s3-dokumen", "s3-survei", "s3-rps", "s3-panduan-disertasi"].includes(panelScrollTarget)) { panelId = panelScrollTarget; panelScrollTarget = ""; }
  const requestedId = normalizeWorkspacePanelId(panelId);
  const activeId = workspacePanelIds.includes(requestedId) ? requestedId : "kalender-akademik";
  const nextProgram = programOverride || workspaceProgramForPanel(activeId);
  const nextPanelScrollTarget = panelScrollTarget === "s3-overview" ? "" : panelScrollTarget;
  setWorkspaceProgram(nextProgram);
  activePanelScrollTarget = nextPanelScrollTarget;
  document.querySelectorAll(".workspace-panels > .section").forEach((section) => {
    section.classList.toggle("active-panel", section.id === activeId);
  });
  if (nextProgram === "s3") document.getElementById(activeId)?.scrollTo({top:0,behavior:"instant"});
  hydrateWorkspaceFrames(activeId);
  document.querySelectorAll(".workspace-menu-list [data-workspace-target]").forEach((link) => {
    const linkProgram = link.dataset.programSelect || activeWorkspaceProgram;
    const linkPanelScrollTarget = link.dataset.panelScroll || "";
    const linkTarget = link.dataset.workspaceTarget;
    const parentLearningProcessMatch = linkTarget === "kurikulum" && learningProcessPanelIds.includes(activeId);
    const parentEvaluationMatch = linkTarget === "evaluasi" && evaluationPanelIds.includes(activeId);
    const sameProgram = linkProgram === activeWorkspaceProgram;
    const parentResearchMatch = linkTarget === "pusat-riset" && ["roadmap-penelitian", "hibah-riset", "publikasi-dosen", "kolaborasi-dosen-mahasiswa"].includes(activeId);
    const samePanel = linkTarget === activeId || parentLearningProcessMatch || parentEvaluationMatch || parentResearchMatch;
    const sameSubPanel = parentLearningProcessMatch || parentEvaluationMatch
      ? true
      : activePanelScrollTarget
      ? linkPanelScrollTarget === activePanelScrollTarget
      : !linkPanelScrollTarget;
    const isActive = sameProgram && samePanel && sameSubPanel;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  if (shouldScroll && workspaceLayout) {
    requestAnimationFrame(scrollWorkspaceToLayout);
    window.setTimeout(scrollWorkspaceToLayout, 120);
    window.setTimeout(scrollWorkspaceToLayout, 700);
  }
  if (activePanelScrollTarget) {
    const scrollSubPanel = () => scrollWithinWorkspacePanel(activePanelScrollTarget);
    requestAnimationFrame(scrollSubPanel);
    window.setTimeout(scrollSubPanel, 180);
    window.setTimeout(scrollSubPanel, 760);
  }
  loadWorkspacePanelData(["s3-vision-mission", "s3-tujuan", "s3-profil", "s3-cpl", "s3-dokumen", "s3-survei", "s3-rps", "s3-panduan-disertasi"].includes(activeId) ? "web-s3" : activeId);
}

function placeStudentAchievementsInsideStudentPanel() {
  const studentPanel = document.getElementById("mahasiswa");
  const achievementSection = document.getElementById("prestasi-mahasiswa");
  if (!studentPanel || !achievementSection || studentPanel.contains(achievementSection)) return;
  const achievementContainer = achievementSection.querySelector(".container");
  if (!achievementContainer) return;
  const wrapper = document.createElement("div");
  wrapper.className = "student-achievement-embedded";
  wrapper.id = "prestasi-mahasiswa";
  wrapper.append(...Array.from(achievementContainer.childNodes));
  achievementSection.remove();
  studentPanel.querySelector(".student-cohort-shell")?.appendChild(wrapper);
}

function setMode(key) {
  if (!modeLabel) return;
  modeLabel.dataset.i18n = key;
  modeLabel.textContent = t(key);
}

function updateInspirationVoiceLanguage() {
  const cards = [...document.querySelectorAll("[data-voice-card]")];
  cards.forEach((card, cardIndex) => {
    card.setAttribute("aria-label", currentLang === "en"
      ? `Message ${cardIndex + 1} of ${cards.length}`
      : `Pesan ${cardIndex + 1} dari ${cards.length}`);
  });
  document.querySelectorAll("[data-voice-source]").forEach((link) => {
    link.title = t("inspirationOpenOriginal");
  });
  const viewport = document.querySelector("[data-voice-viewport]");
  if (viewport) viewport.setAttribute("aria-label", t("inspirationRegionLabel"));
}

function applyLanguage() {
  renderObeAlignment();
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key) element.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (key) element.setAttribute("placeholder", t(key));
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (key) element.setAttribute("aria-label", t(key));
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    const isActive = button.dataset.lang === currentLang;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderCourses();
  renderCurriculumDocs();
  renderLamsamaReports();
  renderPkmReports();
  renderResearchGrants();
  renderFacultyPublications();
  renderPksMoa();
  renderScholarships();
  renderThesisGuides();
  renderSyllabus();
  renderRpsDocs();
  renderMaterials();
  renderTracerSummary();
  renderTracerStudies();
  renderGraduateUserSatisfaction();
  renderSpecialMoments();
  renderTestimonials();
  renderS3Site();
  renderLectureEvaluations();
  renderPbmEvaluations();
  renderAlumni();
  renderAnalyticsPanel();
  updateInspirationVoiceLanguage();
}

function renderInspirationVoices() {
  const track = document.getElementById("inspirationVoiceTrack");
  if (!track) return;
  track.innerHTML = INSPIRATION_VOICES.map((voice, index) => {
    const roleKey = voice.roleKey || "inspirationAlumniRole";
    return `
      <article class="inspiration-voice-card" data-voice-card aria-label="Pesan ${index + 1} dari ${INSPIRATION_VOICES.length}">
        <div class="inspiration-voice-card-head">
          <div class="inspiration-voice-avatar" style="--voice-focus-x:${escapeHTML(voice.focusX)};--voice-focus-y:${escapeHTML(voice.focusY)};--voice-zoom:${escapeHTML(voice.zoom)}" aria-hidden="true">
            <img src="${escapeHTML(voice.image)}" alt="" loading="lazy" decoding="async" />
          </div>
          <div class="inspiration-voice-identity">
            <strong>${escapeHTML(voice.name)}</strong>
            <span data-i18n="${escapeHTML(roleKey)}">${escapeHTML(t(roleKey))}</span>
          </div>
          <a class="inspiration-voice-source" href="${escapeHTML(voice.image)}" target="_blank" rel="noopener" data-voice-source title="${escapeHTML(t("inspirationOpenOriginal"))}">
            <span aria-hidden="true">&#8599;</span>
            <span class="sr-only" data-i18n="inspirationOpenOriginal">${escapeHTML(t("inspirationOpenOriginal"))}</span>
          </a>
        </div>
        <blockquote>
          <p>
            <span class="inspiration-voice-lang inspiration-voice-lang-id">${escapeHTML(voice.messageId)}</span>
            <span class="inspiration-voice-lang inspiration-voice-lang-en" lang="en">${escapeHTML(voice.messageEn)}</span>
          </p>
        </blockquote>
      </article>
    `;
  }).join("");
}

function setupInspirationVoices() {
  const showcase = document.querySelector("[data-inspiration-voices]");
  if (!showcase) return;
  renderInspirationVoices();

  const viewport = showcase.querySelector("[data-voice-viewport]");
  const cards = [...showcase.querySelectorAll("[data-voice-card]")];
  const currentLabel = showcase.querySelector("[data-voice-current]");
  const totalLabel = showcase.querySelector("[data-voice-total]");
  const progress = showcase.querySelector("[data-voice-progress]");
  const previousButton = showcase.querySelector("[data-voice-previous]");
  const nextButton = showcase.querySelector("[data-voice-next]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let autoplayTimer = null;
  let scrollFrame = null;
  let resumeTimer = null;
  let showcaseIsVisible = false;

  if (totalLabel) totalLabel.textContent = String(cards.length).padStart(2, "0");

  function stopAutoplay() {
    if (!autoplayTimer) return;
    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  }

  function startAutoplay() {
    stopAutoplay();
    if (reducedMotion.matches || !showcaseIsVisible || document.hidden || cards.length < 2) return;
    autoplayTimer = window.setInterval(() => goToCard(activeIndex + 1, false), 7000);
  }

  function updateStatus(index) {
    activeIndex = Math.max(0, Math.min(index, cards.length - 1));
    if (currentLabel) currentLabel.textContent = String(activeIndex + 1).padStart(2, "0");
    if (progress) progress.style.width = `${((activeIndex + 1) / cards.length) * 100}%`;
    cards.forEach((card, cardIndex) => {
      if (cardIndex === activeIndex) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
    });
  }

  function goToCard(index, restartAutoplay = true) {
    const targetIndex = (index + cards.length) % cards.length;
    const target = cards[targetIndex];
    if (!viewport || !target) return;
    viewport.scrollTo({
      left: target.offsetLeft,
      behavior: reducedMotion.matches ? "auto" : "smooth"
    });
    updateStatus(targetIndex);
    if (restartAutoplay) startAutoplay();
  }

  previousButton?.addEventListener("click", () => goToCard(activeIndex - 1));
  nextButton?.addEventListener("click", () => goToCard(activeIndex + 1));

  viewport?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToCard(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToCard(activeIndex + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goToCard(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goToCard(cards.length - 1);
    }
  });

  viewport?.addEventListener("pointerdown", stopAutoplay);
  viewport?.addEventListener("scroll", () => {
    stopAutoplay();
    if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    scrollFrame = window.requestAnimationFrame(() => {
      const step = cards[1]?.offsetLeft - cards[0]?.offsetLeft || cards[0]?.offsetWidth || 1;
      updateStatus(Math.round((viewport.scrollLeft || 0) / step));
    });
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(startAutoplay, 1100);
  }, { passive: true });

  showcase.addEventListener("pointerenter", stopAutoplay);
  showcase.addEventListener("pointerleave", startAutoplay);
  showcase.addEventListener("focusin", stopAutoplay);
  showcase.addEventListener("focusout", (event) => {
    if (!showcase.contains(event.relatedTarget)) startAutoplay();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });
  reducedMotion.addEventListener?.("change", startAutoplay);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      showcaseIsVisible = Boolean(entry?.isIntersecting);
      if (showcaseIsVisible) startAutoplay();
      else stopAutoplay();
    }, { threshold: 0.35 });
    observer.observe(showcase);
  } else {
    showcaseIsVisible = true;
    startAutoplay();
  }

  updateStatus(0);
}

function goatCounterSiteUrl() {
  return ANALYTICS_INTEGRATION.goatCounterEndpoint.replace(/\/count\/?$/, "");
}

function renderAnalyticsPanel() {
  const siteUrl = goatCounterSiteUrl();
  if (goatDashboardLink && siteUrl) {
    goatDashboardLink.href = siteUrl;
  }
  if (goatTotalCount && !goatTotalCount.dataset.loaded) {
    goatTotalCount.textContent = t("loadingMetric");
  }
}

async function updateGoatCounterTotal() {
  if (!goatTotalCount || !ANALYTICS_INTEGRATION.goatCounterEndpoint) return;
  const siteUrl = goatCounterSiteUrl();
  goatTotalCount.textContent = t("loadingMetric");
  try {
    const response = await fetch(`${siteUrl}/counter/TOTAL.json`, { cache: "no-store" });
    if (!response.ok) throw new Error("GoatCounter total is not publicly available.");
    const data = await response.json();
    goatTotalCount.textContent = data.count || t("metricUnavailable");
    goatTotalCount.dataset.loaded = "true";
  } catch (error) {
    goatTotalCount.textContent = t("metricUnavailable");
    goatTotalCount.dataset.loaded = "false";
  }
}

function mountCommentIntegration() {
  const mount = document.getElementById("commentsMount");
  const config = COMMENT_INTEGRATION.giscus;
  const repo = window.location.hostname === "mindra-bit.github.io"
    ? config.legacyRepo
    : config.repo;
  if (!mount || !repo || !config.repoId || !config.category || !config.categoryId) return;

  mount.innerHTML = "";
  const script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  script.dataset.repo = repo;
  script.dataset.repoId = config.repoId;
  script.dataset.category = config.category;
  script.dataset.categoryId = config.categoryId;
  script.dataset.mapping = "pathname";
  script.dataset.strict = "0";
  script.dataset.reactionsEnabled = "1";
  script.dataset.emitMetadata = "0";
  script.dataset.inputPosition = "bottom";
  script.dataset.theme = "light";
  script.dataset.lang = currentLang === "en" ? "en" : "id";
  script.crossOrigin = "anonymous";
  script.async = true;
  mount.appendChild(script);
}

function mountAnalyticsIntegration() {
  if (ANALYTICS_INTEGRATION.goatCounterEndpoint) {
    const script = document.createElement("script");
    script.dataset.goatcounter = ANALYTICS_INTEGRATION.goatCounterEndpoint;
    script.src = "https://gc.zgo.at/count.js";
    script.async = true;
    document.head.appendChild(script);
    updateGoatCounterTotal();
  }

  if (ANALYTICS_INTEGRATION.cloudflareToken) {
    const script = document.createElement("script");
    script.defer = true;
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.dataset.cfBeacon = JSON.stringify({ token: ANALYTICS_INTEGRATION.cloudflareToken });
    document.head.appendChild(script);
  }
}

function promptQuestion(button) {
  return currentLang === "en"
    ? button.dataset.qEn || button.dataset.qId || button.dataset.q
    : button.dataset.qId || button.dataset.q || button.dataset.qEn;
}

function tokenize(value) {
  return normalize(value)
    .split(" ")
    .filter((token) => token.length > 2 && !STOPWORDS.has(token));
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function wholeTokenMatches(text, token) {
  return text.match(new RegExp(`\\b${escapeRegExp(token)}\\b`, "g")) || [];
}

function hasWholeToken(text, token) {
  return wholeTokenMatches(text, token).length > 0;
}

function expandQuestion(question) {
  const normalized = normalize(question);
  const synonyms = [];

  if (/(sains data|data science|machine|pembelajaran mesin|ai|kecerdasan buatan|data mining|penambangan)/.test(normalized)) {
    synonyms.push("sains data machine learning pembelajaran mesin artificial intelligence penambangan data data mining");
  }
  if (/(biostatistik|kesehatan|epidemiologi|survival)/.test(normalized)) {
    synonyms.push("biostatistik epidemiologi analisis survival kesehatan");
  }
  if (/(aktuaria|risiko|keuangan|antrian)/.test(normalized)) {
    synonyms.push("aktuaria teori risiko matematika keuangan teori antrian");
  }
  if (/(riset|tesis|sur|skr|sam|publikasi|sidang akhir|seminar usulan|seminar kemajuan)/.test(normalized)) {
    synonyms.push("seminar usulan riset seminar kemajuan riset sidang akhir magister publikasi tesis SUR SKR SAM");
  }
  if (/(panduan|penulisan tesis|format tesis|pelaksanaan tesis|proposal tesis|naskah tesis|bimbingan|penguji|sur|skr|sam)/.test(normalized)) {
    synonyms.push("panduan tesis penulisan tesis format tesis pelaksanaan tesis seminar usulan riset seminar kemajuan riset sidang akhir magister pembimbing penguji penilaian administrasi");
  }
  if (/(silabus|sylabus|rps|materi|referensi|bahan kajian)/.test(normalized)) {
    synonyms.push("silabus rps deskripsi mata kuliah bahan kajian topik perkuliahan referensi");
  }
  if (/(rps|rencana pembelajaran semester|course plan|semester learning plan|download rps|unduh rps|buka rps)/.test(normalized)) {
    synonyms.push("rps rencana pembelajaran semester course plan semester learning plan dokumen pdf mata kuliah wajib pilihan");
  }
  if (/(s3|doktor|doctoral|doctorate|program doktor|statistika doktor|web s3|disertasi|promosi doktor|pnd|und|spd|diseminasi nasional|diseminasi internasional)/.test(normalized)) {
    synonyms.push("s3 doktor program doktor statistika doctoral doctorate disertasi promosi doktor pnd und spd rps s3 visi misi tujuan profil lulusan cpl doctoral learning outcomes");
  }
  if (/(materi|bahan ajar|modul|html|katalog|slide|pertemuan)/.test(normalized)) {
    synonyms.push("materi html bahan ajar modul pembelajaran katalog kuliah file html");
  }
  if (/(alumni|lulusan|judul tesis|tesis lulusan|pembimbing)/.test(normalized)) {
    synonyms.push("alumni lulusan tesis judul tesis pembimbing tahun lulus riset lulusan");
  }
  if (/(tracer|tacer|waktu tunggu|pekerjaan pertama|serapan lulusan|bekerja sebelum lulus|gaji pertama|gaji sekarang|penghasilan pertama|penghasilan saat ini|pendapatan pertama|pendapatan sekarang)/.test(normalized)) {
    synonyms.push("tracer study tracer studi waktu tunggu pekerjaan pertama serapan lulusan respons lulusan bekerja sebelum lulus gaji penghasilan pendapatan");
  }
  if (/(kepuasan pengguna|pengguna lulusan|user satisfaction|graduate user|employer satisfaction|survei pengguna)/.test(normalized)) {
    synonyms.push("kepuasan pengguna lulusan survei pengguna lulusan user satisfaction graduate user employer satisfaction mutu lulusan");
  }
  if (/(pkm|pengabdian|program pengabdian|pengabdian masyarakat|community engagement|community service)/.test(normalized)) {
    synonyms.push("pkm program pengabdian pengabdian kepada masyarakat laporan kegiatan community engagement community service applied statistics");
  }
  if (/(special moment|momen|foto angkatan|galeri|gallery|dokumentasi)/.test(normalized)) {
    synonyms.push("special moment momen galeri foto angkatan cohort dokumentasi kebersamaan mahasiswa");
  }
  if (/(dokumen kurikulum|file kurikulum|pdf kurikulum|arsip kurikulum|evaluasi kurikulum|survei kurikulum|survey kurikulum|hasil survei|kurikulum 2020|kurikulum 2021|kurikulum 2022|kurikulum 2023|kurikulum 2024|kurikulum 2025|kurikulum 2026|curriculum document|curriculum pdf|curriculum evaluation|curriculum survey)/.test(normalized)) {
    synonyms.push("dokumen kurikulum file kurikulum pdf kurikulum arsip kurikulum evaluasi kurikulum survei kurikulum survey kurikulum hasil survei curriculum document curriculum pdf curriculum evaluation curriculum survey 2020 2021 2022 2023 2024 2025 2026");
  }
  if (/(lamsama|akreditasi|unggul|asesmen|persiapan akreditasi|accreditation)/.test(normalized)) {
    synonyms.push("lamsama akreditasi unggul asesmen lapangan laporan tahunan persiapan akreditasi 2027 sertifikat mutu akademik accreditation assessment");
  }
  if (/(pks|moa|mou|kerja sama|kerjasama|mitra|kolaborator|partner|partnership)/.test(normalized)) {
    synonyms.push("pks moa mou kerja sama kerjasama mitra kolaborator partner partnership nasional internasional dokumen kerja sama");
  }
  if (/(hibah|riset dosen|penelitian|roadmap|publikasi dosen|publikasi mahasiswa|kolaborasi dosen|research grant|publication)/.test(normalized)) {
    synonyms.push("hibah riset dosen penelitian roadmap penelitian publikasi dosen publikasi mahasiswa kolaborasi dosen mahasiswa program penelitian research grant publication");
  }
  if (/(stakeholder|pemangku kepentingan|vmts|visi misi|renstra|survey vmts|evaluasi vmts)/.test(normalized)) {
    synonyms.push("stakeholder pemangku kepentingan vmts visi misi tujuan strategi renstra survey evaluasi sosialisasi naskah akademik penyusunan visi misi");
  }
  if (/(prestasi|mahasiswa berprestasi|sharing session|alumni berprestasi|karya mahasiswa|project mahasiswa|datathon)/.test(normalized)) {
    synonyms.push("prestasi mahasiswa mahasiswa berprestasi sharing session alumni berprestasi karya mahasiswa output project shiny rpubs datathon publikasi q1");
  }
  if (/(beasiswa|scholarship|lpdp|knb|brin|pendanaan|funding)/.test(normalized)) {
    synonyms.push("beasiswa scholarship lpdp knb brin pendanaan mobilitas visiting grant asean scholarship funding");
  }
  if (/(evaluasi pbm|pbm|pbm dosen|evaluasi dosen|evaluasi pembelajaran|proses belajar mengajar|mutu akademik|learning evaluation|lecturer evaluation|teaching learning evaluation)/.test(normalized)) {
    synonyms.push("evaluasi pbm dosen evaluasi pembelajaran evaluasi dosen proses belajar mengajar mutu akademik dokumen evaluasi semester ganjil genap learning evaluation lecturer evaluation teaching learning evaluation");
  }

  return [question, ...synonyms].join(" ");
}

function scoreChunk(question, chunk) {
  const normalizedQuestion = normalize(question);
  const query = expandQuestion(question);
  const tokens = [...new Set(tokenize(query))];
  const originalTokens = tokenize(question).filter((token) => !GENERIC_QUERY_TERMS.has(token));
  const text = normalize(chunk.text);
  let score = 0;
  const asksAlumni = /alumni|lulusan|judul tesis|tesis lulusan|data lulusan|pembimbing/.test(normalizedQuestion);
  const asksThesisGuide = (
    (/tesis/.test(normalizedQuestion) && /panduan|penulisan|format|pelaksanaan|proposal|naskah|bimbingan|penguji|sidang|seminar|sur|skr|sam/.test(normalizedQuestion))
    || /panduan tesis|sur|skr|sam|sidang akhir|seminar usulan|seminar kemajuan/.test(normalizedQuestion)
  ) && !(asksAlumni && !/panduan|format|penulisan|pelaksanaan|sur|skr|sam/.test(normalizedQuestion));
  const asksMaterial = /materi|bahan ajar|modul|html|katalog|slide|pertemuan|file kuliah/.test(normalizedQuestion)
    && !/silabus|sylabus|rps/.test(normalizedQuestion);
  const asksTracer = /tracer|tacer|waktu tunggu|pekerjaan pertama|serapan lulusan|bekerja sebelum lulus|gaji pertama|gaji sekarang|penghasilan pertama|penghasilan saat ini|pendapatan pertama|pendapatan sekarang/.test(normalizedQuestion);
  const asksGraduateUser = /kepuasan pengguna|pengguna lulusan|user satisfaction|graduate user|employer satisfaction|survei pengguna/.test(normalizedQuestion);
  const asksSpecialMoment = /special moment|momen|foto angkatan|galeri|gallery|dokumentasi/.test(normalizedQuestion);
  const asksCurriculumDoc = /dokumen kurikulum|file kurikulum|pdf kurikulum|arsip kurikulum|evaluasi kurikulum|survei kurikulum|survey kurikulum|hasil survei|curriculum document|curriculum pdf|curriculum evaluation|curriculum survey|buka kurikulum|download kurikulum|unduh kurikulum/.test(normalizedQuestion);
  const asksLectureEvaluation = /evaluasi pelaksanaan perkuliahan|evaluasi perkuliahan|monitoring perkuliahan|monitoring mahasiswa|pertemuan perkuliahan|sesi perkuliahan|course delivery evaluation|course evaluation|student monitoring/.test(normalizedQuestion);
  const asksPbmEvaluation = /evaluasi pbm|pbm|pbm dosen|evaluasi dosen|evaluasi pembelajaran|proses belajar mengajar|mutu akademik|learning evaluation|lecturer evaluation|teaching learning evaluation|buka evaluasi|download evaluasi|unduh evaluasi/.test(normalizedQuestion);
  const asksRpsDoc = /rps|rencana pembelajaran semester|course plan|semester learning plan|buka rps|download rps|unduh rps/.test(normalizedQuestion);
  const asksSyllabus = /silabus|sylabus|referensi|topik kuliah|bahan kajian|deskripsi mata kuliah/.test(normalizedQuestion) && !asksRpsDoc;
  const asksS3 = /s3|doktor|doctoral|doctorate|program doktor|statistika doktor|web s3|disertasi|promosi doktor|pnd|und|spd|diseminasi nasional|diseminasi internasional/.test(normalizedQuestion);

  if (asksS3 && chunk.id?.startsWith("s3-")) score += 220;
  if (asksS3 && (chunk.id?.startsWith("manual") || chunk.id?.startsWith("syllabus-") || chunk.id?.startsWith("rps-doc-"))) score -= 70;
  if (asksAlumni && chunk.id?.startsWith("alumni-")) score += 140;
  if (asksAlumni && chunk.id?.startsWith("syllabus-")) score -= 80;
  if (asksThesisGuide && chunk.id?.startsWith("thesis-guide-")) score += 160;
  if (asksThesisGuide && chunk.id?.startsWith("alumni-")) score -= 70;
  if (asksMaterial && chunk.id?.startsWith("material-")) score += 160;
  if (asksMaterial && chunk.id?.startsWith("syllabus-")) score -= 40;
  if (asksTracer && chunk.id?.startsWith("tracer-study-")) score += 170;
  if (asksTracer && chunk.id?.startsWith("syllabus-")) score -= 60;
  if (asksGraduateUser && chunk.id?.startsWith("graduate-user-satisfaction-")) score += 190;
  if (asksGraduateUser && chunk.id?.startsWith("tracer-study-")) score += 35;
  if (asksSpecialMoment && chunk.id?.startsWith("special-moment-")) score += 175;
  if (asksSpecialMoment && chunk.id?.startsWith("syllabus-")) score -= 60;
  if (asksCurriculumDoc && chunk.id?.startsWith("curriculum-doc-")) score += 180;
  if (asksCurriculumDoc && chunk.id?.startsWith("syllabus-")) score -= 50;
  if (asksLectureEvaluation && chunk.id?.startsWith("lecture-evaluation-")) score += 190;
  if (asksLectureEvaluation && chunk.id?.startsWith("pbm-evaluation-")) score -= 45;
  if (asksPbmEvaluation && chunk.id?.startsWith("pbm-evaluation-")) score += 185;
  if (asksPbmEvaluation && chunk.id?.startsWith("syllabus-")) score -= 50;
  if (asksRpsDoc && chunk.id?.startsWith("rps-doc-")) score += 195;
  if (asksRpsDoc && chunk.id?.startsWith("syllabus-")) score -= 55;

  for (const token of tokens) {
    const matches = wholeTokenMatches(text, token);
    if (matches) score += Math.min(matches.length, 6);
  }

  const phrase = normalize(question);
  if (phrase.length > 8 && text.includes(phrase)) score += 18;

  if (asksSyllabus && chunk.id?.startsWith("syllabus-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title].join(" "));
    const courseTitle = normalize(String(chunk.sourceTitle || "").replace(/^Silabus\s+/i, "").replace(/\s*\(.+$/, ""));
    if (courseTitle) {
      const titleTokens = courseTitle.split(" ").filter((token) => token.length > 2 && !GENERIC_QUERY_TERMS.has(token));
      if (titleTokens.length && titleTokens.every((token) => originalTokens.includes(token))) score += 120;
    }
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 20;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 55;
  }

  if (asksMaterial && chunk.id?.startsWith("material-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 22;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 60;
  }

  if (asksThesisGuide && chunk.id?.startsWith("thesis-guide-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    const guideTitle = normalize(chunk.sourceTitle || chunk.title || "");
    for (const token of originalTokens) {
      if (hasWholeToken(guideTitle, token)) score += 35;
    }
    const originalPhrase = originalTokens.join(" ");
    if (originalPhrase.length > 4 && metadata.includes(originalPhrase)) score += 90;
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 18;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 50;
  }

  if (asksTracer && chunk.id?.startsWith("tracer-study-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 20;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 60;
  }

  if (asksGraduateUser && chunk.id?.startsWith("graduate-user-satisfaction-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 24;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 76;
  }

  if (asksSpecialMoment && chunk.id?.startsWith("special-moment-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 22;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 65;
  }

  if (asksCurriculumDoc && chunk.id?.startsWith("curriculum-doc-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 22;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 70;
  }

  if (asksPbmEvaluation && chunk.id?.startsWith("pbm-evaluation-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 23;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 72;
  }

  if (asksLectureEvaluation && chunk.id?.startsWith("lecture-evaluation-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 24;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 74;
  }

  if (asksRpsDoc && chunk.id?.startsWith("rps-doc-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 26;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 78;
  }

  if (asksS3 && chunk.id?.startsWith("s3-")) {
    const metadata = normalize([chunk.id, chunk.sourceTitle, chunk.title, chunk.text].join(" "));
    const specificTokens = tokens.filter((token) => !GENERIC_QUERY_TERMS.has(token));
    for (const token of specificTokens) {
      if (hasWholeToken(metadata, token)) score += 30;
    }
    const specificPhrase = specificTokens.join(" ");
    if (specificPhrase.length > 4 && metadata.includes(specificPhrase)) score += 90;
  }

  return score > 0 && chunk.id?.startsWith("manual") ? score + 2 : score;
}

function retrieve(question, limit = 5) {
  return knowledge
    .map((chunk) => ({ ...chunk, score: scoreChunk(question, chunk) }))
    .filter((chunk) => chunk.score >= 10)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function sourceFromHit(hit) {
  if (hit.sourceUrl) {
    return {
      title: hit.sourceTitle || hit.title || hit.id,
      url: hit.sourceUrl,
      updated: hit.updated
    };
  }
  return { page: hit.page, title: hit.sourceTitle || hit.title || hit.id };
}

function hitLabel(hit) {
  return hit.page ? `Hal. ${hit.page}` : (hit.sourceTitle || hit.title || hit.id);
}

function hitExcerpt(hit, length = 320) {
  return `${hitLabel(hit)}: ${hit.text.slice(0, length)}${hit.text.length > length ? "..." : ""}`;
}

function syllabusTitleFromHit(hit) {
  const match = String(hit.sourceTitle || "").match(/^Silabus\s+(.+?)\s+\(Kurikulum/i);
  return match ? match[1] : "";
}

function findSyllabusEntry(question, hits) {
  const text = normalize(question);
  const exact = syllabus.find((entry) => text.includes(normalize(entry.title)));
  if (exact) return exact;

  for (const hit of hits) {
    if (!String(hit.id || "").startsWith("syllabus-")) continue;
    const title = normalize(syllabusTitleFromHit(hit));
    const entry = syllabus.find((item) => normalize(item.title) === title);
    if (entry) return entry;
  }

  return null;
}

function numberedText(items = [], limit = 14) {
  return items
    .slice(0, limit)
    .map((item, index) => `${index + 1}. ${item}`)
    .join("\n");
}

function buildCapabilityAnswer(question) {
  const text = normalize(question);
  const asksCapability = /chatbot|chatboot|bisa apa|bisa jawab|pertanyaan apa|contoh pertanyaan|bantuan|help|what can|can you|examples/.test(text);
  if (!asksCapability) return null;

  const answer = currentLang === "en"
    ? [
      "I can answer questions using the website knowledge base, including:",
      "1. Revised 2025 OBE curriculum, credits, study pathways, RPL, CPL, and graduate profiles.",
      "2. Course syllabi, RPS/course plan PDFs, topics, references, and HTML learning materials.",
      "3. Academic guides, thesis guides, SUR, SKR, and Master's Final Defense.",
      "4. S3 Statistics information: vision, mission, objectives, graduate profiles, CPL, academic documents, and doctoral RPS files.",
      "5. Graduate thesis data, tracer study reports, graduate user satisfaction reports, LAMSAMA documents, scholarships, PKS-MoA, research roadmap, faculty grants, faculty/student publications, stakeholder survey, student achievements, alumni sharing sessions, Special Moment gallery, curriculum PDF archives, course delivery evaluation reports, PBM-Lecturer Evaluation documents, fees, and SMUP admissions.",
      "",
      serverApiReady
        ? "Generative API mode is active, but answers remain grounded in the program knowledge base."
        : "Free-form answers outside the program knowledge base require enabling a generative AI API on the server."
    ].join("\n")
    : [
      "Saya bisa menjawab pertanyaan berdasarkan knowledge base website, terutama:",
      "1. Kurikulum OBE 2025 Edisi Revisi, SKS, jalur studi, RPL, CPL, dan profil lulusan.",
      "2. Silabus mata kuliah, PDF RPS, bahan kajian, referensi, dan materi HTML.",
      "3. Panduan akademik, panduan tesis, SUR, SKR, dan Sidang Akhir Magister.",
      "4. Informasi S3 Statistika: visi, misi, tujuan, profil lulusan, CPL, dokumen akademik, dan RPS doktoral.",
      "5. Data tesis lulusan, tracer study, laporan kepuasan pengguna lulusan, dokumen LAMSAMA, beasiswa, PKS-MoA, roadmap penelitian, hibah riset dosen, publikasi dosen/mahasiswa, survei stakeholder, prestasi mahasiswa, sharing session alumni, Special Moment, arsip PDF kurikulum, Evaluasi Pelaksanaan Perkuliahan, dokumen Evaluasi PBM-Dosen, biaya, dan pendaftaran SMUP.",
      "",
      serverApiReady
        ? "Mode API generatif sedang aktif, tetapi jawaban tetap ditambatkan pada knowledge base prodi."
        : "Untuk jawaban bebas di luar knowledge base prodi, API AI generatif perlu diaktifkan pada server."
    ].join("\n");

  return {
    answer,
    sources: [{ title: currentLang === "en" ? "Website knowledge base" : "Knowledge base website" }],
    mode: "Local knowledge base"
  };
}

function buildSyllabusAnswer(question, hits) {
  const text = normalize(question);
  const asksSyllabus = /silabus|sylabus|rps|referensi mata kuliah|topik kuliah|bahan kajian/.test(text);
  if (!asksSyllabus) return null;

  const entry = findSyllabusEntry(question, hits);
  if (!entry) return null;

  const wantsReferences = /referensi|daftar pustaka/.test(text) && !/silabus|rps|bahan kajian|materi|topik/.test(text);
  const sources = [{ title: `Silabus ${entry.title} (Kurikulum OBE 2025 Edisi Revisi, Bagian 2.8)` }];

  if (wantsReferences) {
    return {
      answer: [
        `Referensi mata kuliah ${entry.title} (${entry.code}):`,
        numberedText(entry.references, 10) || "Referensi belum tersedia dalam data silabus."
      ].join("\n\n"),
      sources,
      mode: "Local knowledge base"
    };
  }

  return {
    answer: [
      `Silabus ${entry.title} (${entry.code}, ${entry.credits || "-"} SKS, ${entry.group}).`,
      "",
      `Deskripsi: ${entry.description}`,
      "",
      "Bahan kajian:",
      numberedText(entry.topics),
      "",
      "Referensi:",
      numberedText(entry.references, 10) || "Referensi belum tersedia dalam data silabus."
    ].join("\n"),
    sources,
    mode: "Local knowledge base"
  };
}

function formatFileSize(kb) {
  const value = Number(kb || 0);
  if (!value) return "HTML";
  if (value >= 1024) return `${(value / 1024).toFixed(value >= 10240 ? 0 : 1).replace(/\.0$/, "")} MB`;
  return `${value} KB`;
}

function formatGrantAmount(value, compact = false) {
  return new Intl.NumberFormat(currentLang === "en" ? "en-US" : "id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: compact ? 1 : 0,
    notation: compact ? "compact" : "standard",
    compactDisplay: "short"
  }).format(Number(value) || 0);
}

function renderThesisGuides() {
  if (!thesisGuideRows) return;
  const guides = thesisGuidesData?.guides || [];

  if (thesisGuideCount) thesisGuideCount.textContent = String(guides.length);

  if (!guides.length) {
    thesisGuideRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noThesisGuides"))}</p>`;
    return;
  }

  thesisGuideRows.innerHTML = guides
    .map((guide) => `
      <article class="guide-card">
        <div class="guide-card-head">
          <span class="badge">PDF</span>
          <span>${escapeHTML(guide.pages || "-")} ${escapeHTML(t("pages"))} · ${escapeHTML(formatFileSize(guide.sizeKb))}</span>
        </div>
        <h3>${escapeHTML(guide.title)}</h3>
        <p>${escapeHTML(guide.description)}</p>
        <ul class="guide-topic-list">
          ${(guide.topics || []).map((topic) => `<li>${escapeHTML(topic)}</li>`).join("")}
        </ul>
        <div class="guide-actions">
          <a href="${escapeHTML(guide.href)}" target="_blank" rel="noopener">${escapeHTML(t("openPdf"))}</a>
          <button type="button" data-guide-q="${currentLang === "en" ? `What is in ${escapeHTML(guide.title)}?` : `Apa isi ${escapeHTML(guide.title)}?`}">${escapeHTML(t("askChatbot"))}</button>
        </div>
      </article>
    `)
    .join("");
}

function materialFromHit(hit) {
  const href = hit.sourceUrl || "";
  const title = String(hit.title || hit.sourceTitle || "Materi HTML").replace(/^Materi HTML\s*/i, "").trim();
  const known = materialsData?.materials?.find((item) => item.viewerHref === href || item.href === href || item.title === title);
  return known || {
    title,
    href,
    category: "Materi Kuliah",
    file: href.split("/").pop() || "",
    sizeKb: 0
  };
}

function materialScore(question, material) {
  const queryTokens = tokenize(question).filter((token) => !GENERIC_QUERY_TERMS.has(token));
  const haystack = normalize([
    material.title,
    material.category,
    material.folder,
    material.file,
    material.summaryFile,
    material.contractFile
  ].join(" "));
  let score = 0;
  for (const token of queryTokens) {
    if (hasWholeToken(haystack, token)) score += 1;
  }
  const category = normalize(material.category);
  const title = normalize(material.title);
  const questionText = normalize(question);
  if (category && questionText.includes(category)) score += 8;
  if (title && questionText.includes(title)) score += 12;
  return score;
}

function materialSuggestions(question, hits, limit = 8) {
  const byHref = new Map();
  const fromData = (materialsData?.materials || [])
    .map((material) => ({ ...material, score: materialScore(question, material) }))
    .filter((material) => material.score > 0)
    .sort((a, b) => b.score - a.score);

  for (const material of fromData) byHref.set(material.href, material);

  for (const hit of hits) {
    if (!String(hit.id || "").startsWith("material-")) continue;
    const material = materialFromHit(hit);
    if (material.href && !byHref.has(material.href)) byHref.set(material.href, material);
  }

  if (!byHref.size && materialsData?.materials?.length) {
    for (const material of materialsData.materials.slice(0, limit)) byHref.set(material.href, material);
  }

  return [...byHref.values()].slice(0, limit);
}

function buildMaterialAnswer(question, hits) {
  const text = normalize(question);
  const asksMaterial = /materi|bahan ajar|modul|html|katalog|slide|pertemuan|file kuliah/.test(text)
    && !/silabus|sylabus|rps/.test(text);
  if (!asksMaterial) return null;

  const suggestions = materialSuggestions(question, hits, 8);
  if (!suggestions.length) return null;

  const total = materialsData?.total || materialsData?.materials?.length || suggestions.length;

  if (suggestions.length === 1 || materialScore(question, suggestions[0]) >= 2) {
    const material = suggestions[0];
    return {
      answer: [
        `Paket pembelajaran ${material.title} tersedia di katalog materi kuliah.`,
        `Kategori: ${material.category || "Materi Kuliah"}.`,
        `Materi HTML: ${material.viewerHref || material.href}`,
        `Ringkasan PPTX: ${material.summaryHref || "-"}`,
        `Kontrak perkuliahan DOCX: ${material.contractHref || "-"}`
      ].join("\n"),
      sources: [
        { title: `Materi HTML ${material.title}`, url: material.viewerHref || material.href },
        ...(material.summaryHref ? [{ title: `Ringkasan ${material.title}`, url: material.summaryHref }] : []),
        ...(material.contractHref ? [{ title: `Kontrak ${material.title}`, url: material.contractHref }] : [])
      ],
      mode: "Local knowledge base"
    };
  }

  const sources = suggestions.map((material) => ({
    title: `Materi HTML ${material.title}`,
    url: material.viewerHref || material.href
  }));

  const list = suggestions
    .map((material, index) => `${index + 1}. ${material.title} (${material.category || "Materi Kuliah"}) - ${material.viewerHref || material.href}`)
    .join("\n");

  return {
    answer: `Saat ini tersedia ${total} materi HTML di katalog Materi Kuliah. Beberapa materi yang bisa dibuka:\n\n${list}`,
    sources,
    mode: "Local knowledge base"
  };
}

function findThesisGuide(question) {
  const guides = thesisGuidesData?.guides || [];
  const text = normalize(question);
  if (/penulisan|format|naskah|sitasi|daftar pustaka/.test(text)) {
    return guides.find((guide) => guide.id === "panduan-penulisan-tesis") || null;
  }
  if (/pelaksanaan|sur|skr|sam|sidang|seminar usulan|seminar kemajuan/.test(text)) {
    return guides.find((guide) => guide.id === "panduan-pelaksanaan-tesis") || null;
  }
  return null;
}

function buildThesisGuideAnswer(question) {
  const text = normalize(question);
  const asksThesisContext = /tesis|panduan|penulisan|pelaksanaan|sur|skr|sam|sidang|seminar usulan|seminar kemajuan|format naskah|bimbingan|penguji/.test(text);
  const asksOverview = asksThesisContext && /apa panduan|apa isi|dokumen panduan|daftar panduan|link panduan|buka panduan|download panduan|unduh panduan|panduan penulisan|panduan pelaksanaan/.test(text);
  if (!asksOverview) return null;

  const selected = findThesisGuide(question);
  const guides = selected ? [selected] : (thesisGuidesData?.guides || []);
  if (!guides.length) return null;

  const answer = guides
    .map((guide) => [
      `${guide.title}: ${guide.description}`,
      "Topik utama:",
      numberedText(guide.topics || [], 8),
      `Dokumen: ${guide.href}`
    ].join("\n"))
    .join("\n\n");

  return {
    answer,
    sources: guides.map((guide) => ({ title: guide.title, url: guide.href })),
    mode: "Local knowledge base"
  };
}

function findTracerReport(question) {
  const reports = tracerStudiesData?.reports || [];
  const year = normalize(question).match(/\b(2022|2023|2024|2025|2026)\b/)?.[1];
  return year ? reports.find((report) => String(report.year) === year) || null : null;
}

function findTracerSummary(question, report = null) {
  const year = normalize(question).match(/\b(2022|2023|2024|2025|2026)\b/)?.[1]
    || String(report?.year || "");
  return (tracerSummaryData?.years || []).find((item) => String(item.year) === year) || null;
}

function tracerDistributionLines(items = []) {
  return items
    .filter((item) => Number(item.count) > 0)
    .map((item, index) => `${index + 1}. ${tracerCategoryLabel(item.label)}: ${formatTracerSummaryValue(item.pct)} (${item.count} respons)`)
    .join("\n");
}

function buildTracerStudyAnswer(question, hits = []) {
  const text = normalize(question);
  const asksTracer = /tracer|tacer|waktu tunggu|pekerjaan pertama|serapan lulusan|bekerja sebelum lulus|gaji pertama|gaji sekarang|penghasilan pertama|penghasilan saat ini|pendapatan pertama|pendapatan sekarang/.test(text)
    || hits.some((hit) => String(hit.id || "").startsWith("tracer-study-"));
  if (!asksTracer) return null;

  const selected = findTracerReport(question);
  const reports = selected ? [selected] : (tracerStudiesData?.reports || []);
  if (!reports.length) return null;

  const summary = findTracerSummary(question, selected || reports[reports.length - 1]);
  const sourceReport = selected || reports.find((report) => String(report.year) === String(summary?.year)) || reports[reports.length - 1];
  const sources = sourceReport ? [{ title: sourceReport.title, url: sourceReport.href }] : [];
  const asksFirstIncome = /gaji pertama|penghasilan pertama|pendapatan pertama|first salary|first income/.test(text);
  const asksCurrentIncome = /gaji sekarang|penghasilan sekarang|pendapatan sekarang|penghasilan saat ini|current salary|current income/.test(text);
  const asksWait = /waktu tunggu|pekerjaan pertama|berapa bulan|sebelum lulus|first job|waiting time/.test(text);
  const asksRelevance = /relevansi|sesuai bidang|sesuai tingkat|kompetensi|kepuasan kerja|job satisfaction|alignment/.test(text);

  if (summary && asksFirstIncome) {
    return {
      answer: [
        `Distribusi penghasilan pertama lulusan pada Tracer Studi ${summary.year}:`,
        tracerDistributionLines(summary.distributions?.firstIncome),
        `Jumlah respons: ${summary.responses}.`
      ].join("\n\n"),
      sources,
      mode: "Local knowledge base"
    };
  }

  if (summary && asksCurrentIncome) {
    return {
      answer: [
        `Distribusi penghasilan saat ini pada Tracer Studi ${summary.year}:`,
        tracerDistributionLines(summary.distributions?.currentIncome),
        `Jumlah respons: ${summary.responses}.`
      ].join("\n\n"),
      sources,
      mode: "Local knowledge base"
    };
  }

  if (summary && asksWait) {
    return {
      answer: [
        `Waktu tunggu pekerjaan pertama pada Tracer Studi ${summary.year}:`,
        `Median: ${formatTracerSummaryValue(summary.kpis?.medianWaitMonths, "")} bulan.`,
        `Rata-rata: ${formatTracerSummaryValue(summary.kpis?.meanWaitMonths, "")} bulan.`,
        `Memperoleh pekerjaan dalam <= 3 bulan: ${formatTracerSummaryValue(summary.kpis?.within3MonthsPct)}.`,
        `Sudah bekerja sebelum lulus: ${formatTracerSummaryValue(summary.kpis?.workingBeforeGraduationPct)}.`,
        `Respons waktu tunggu yang valid: ${summary.kpis?.validWait || "-"}.`
      ].join("\n"),
      sources,
      mode: "Local knowledge base"
    };
  }

  if (summary && asksRelevance) {
    return {
      answer: [
        `Relevansi outcome lulusan pada Tracer Studi ${summary.year}:`,
        `Pekerjaan sesuai bidang ilmu: ${formatTracerSummaryValue(summary.kpis?.fieldAlignmentPct)}.`,
        `Pekerjaan sesuai tingkat pendidikan: ${formatTracerSummaryValue(summary.kpis?.educationAlignmentPct)}.`,
        `Kompetensi membantu pekerjaan: ${formatTracerSummaryValue(summary.kpis?.competenceHelpfulPct)}.`,
        `Pekerjaan memuaskan: ${formatTracerSummaryValue(summary.kpis?.jobSatisfactionPct)}.`
      ].join("\n"),
      sources,
      mode: "Local knowledge base"
    };
  }

  const answer = reports
    .map((report) => [
      `${report.title}: ${report.summary}`,
      `Respons dianalisis: ${report.metrics?.responses || "-"}.`,
      `Median waktu tunggu kerja pertama: ${report.metrics?.medianWait || "-"}.`,
      `Pekerjaan pertama <= 3 bulan: ${report.metrics?.firstJobUnder3Months || "-"}.`,
      `Sudah bekerja sebelum lulus: ${report.metrics?.workingBeforeGraduation || "-"}.`,
      `Laporan: ${report.href}`
    ].join("\n"))
    .join("\n\n");

  return {
    answer,
    sources: reports.map((report) => ({ title: report.title, url: report.href })),
    mode: "Local knowledge base"
  };
}

function findGraduateUserReport(question) {
  const docs = graduateUserSatisfactionData?.reports || [];
  const text = normalize(question);
  const requestedYear = text.match(/20\d{2}/)?.[0];
  if (requestedYear) {
    const byYear = docs.find((doc) => String(doc.year) === requestedYear);
    if (byYear) return byYear;
  }

  if (/prodi|program/.test(text)) {
    const byProgram = docs.find((doc) => normalize(doc.level).includes("prodi") || normalize(doc.levelEn).includes("program"));
    if (byProgram) return byProgram;
  }

  if (/fakultas|faculty|fmipa/.test(text)) {
    const byFaculty = docs.find((doc) => normalize(doc.level).includes("fakultas") || normalize(doc.levelEn).includes("faculty"));
    if (byFaculty) return byFaculty;
  }

  return null;
}

function buildGraduateUserSatisfactionAnswer(question, hits = []) {
  const text = normalize(question);
  const asksGraduateUser = /kepuasan pengguna|pengguna lulusan|user satisfaction|graduate user|employer satisfaction|survei pengguna/.test(text)
    || hits.some((hit) => String(hit.id || "").startsWith("graduate-user-satisfaction-"));
  if (!asksGraduateUser) return null;

  const selected = findGraduateUserReport(question);
  const reports = selected ? [selected] : (graduateUserSatisfactionData?.reports || []);
  if (!reports.length) return null;

  const answer = reports
    .map((report) => {
      if (currentLang === "en") {
        return [
          `${graduateUserReportTitle(report)}: ${graduateUserReportDescription(report)}`,
          `Level: ${graduateUserReportLevel(report)}.`,
          `Year: ${report.year}.`,
          `Format: ${report.format || "PDF"}${report.pages ? `, ${report.pages} pages` : ""}.`,
          `Report: ${report.href}`
        ].join("\n");
      }
      return [
        `${graduateUserReportTitle(report)}: ${graduateUserReportDescription(report)}`,
        `Level: ${graduateUserReportLevel(report)}.`,
        `Tahun: ${report.year}.`,
        `Format: ${report.format || "PDF"}${report.pages ? `, ${report.pages} halaman` : ""}.`,
        `Laporan: ${report.href}`
      ].join("\n");
    })
    .join("\n\n");

  return {
    answer,
    sources: reports.map((report) => ({ title: graduateUserReportTitle(report), url: report.href })),
    mode: "Local knowledge base"
  };
}

function curriculumDocTitle(doc) {
  return currentLang === "en" ? doc.titleEn || doc.title : doc.titleId || doc.title;
}

function curriculumDocDescription(doc) {
  return currentLang === "en" ? doc.descriptionEn || doc.description : doc.descriptionId || doc.description;
}

function lamsamaReportTitle(report) {
  return currentLang === "en" ? report.titleEn || report.title : report.titleId || report.title;
}

function lamsamaReportDescription(report) {
  return currentLang === "en"
    ? report.descriptionEn || report.descriptionId
    : report.descriptionId || report.descriptionEn;
}

function lamsamaReportBadge(report) {
  return currentLang === "en"
    ? report.badgeEn || t("lamsamaArchive")
    : report.badgeId || t("lamsamaArchive");
}

function lamsamaReportPeriodLabel(report) {
  return currentLang === "en"
    ? report.periodLabelEn || t("lamsamaYearLabel")
    : report.periodLabelId || t("lamsamaYearLabel");
}

function lamsamaReportSequenceLabel(report) {
  if (report.sequenceLabelId || report.sequenceLabelEn) {
    return currentLang === "en"
      ? report.sequenceLabelEn || report.sequenceLabelId
      : report.sequenceLabelId || report.sequenceLabelEn;
  }
  return `${t("lamsamaSequenceLabel")}${report.sequence || "-"}`;
}

function pkmReportTitle(report) {
  return currentLang === "en" ? report.titleEn || report.titleId : report.titleId || report.titleEn;
}

function pkmReportDescription(report) {
  return currentLang === "en"
    ? report.descriptionEn || report.descriptionId
    : report.descriptionId || report.descriptionEn;
}

function pkmReportPeriod(report) {
  return currentLang === "en" ? report.periodEn || report.period : report.period || report.periodEn;
}

function pkmReportFocus(report) {
  return currentLang === "en" ? report.focusEn || report.focusId : report.focusId || report.focusEn;
}

function graduateUserReportTitle(report) {
  return currentLang === "en" ? report.titleEn || report.title : report.titleId || report.title;
}

function graduateUserReportDescription(report) {
  return currentLang === "en"
    ? report.descriptionEn || report.descriptionId
    : report.descriptionId || report.descriptionEn;
}

function graduateUserReportLevel(report) {
  return currentLang === "en" ? report.levelEn || report.level : report.level || report.levelEn;
}

function scholarshipTitle(item) {
  return currentLang === "en" ? item.titleEn || item.title : item.titleId || item.title;
}

function scholarshipDescription(item) {
  return currentLang === "en" ? item.descriptionEn || item.descriptionId : item.descriptionId || item.descriptionEn;
}

function scholarshipCategory(item) {
  return currentLang === "en" ? item.categoryEn || item.categoryId : item.categoryId || item.categoryEn;
}

function scholarshipAudience(item) {
  return currentLang === "en" ? item.audienceEn || item.audienceId : item.audienceId || item.audienceEn;
}

function pbmEvaluationTitle(doc) {
  const rawTitle = currentLang === "en" ? doc.titleEn || doc.title : doc.titleId || doc.title;
  return currentLang === "en"
    ? String(rawTitle).replace(/^Learning Evaluation/i, "PBM-Lecturer Evaluation")
    : String(rawTitle).replace(/^Evaluasi PBM/i, "Evaluasi PBM-Dosen");
}

function pbmEvaluationDescription(doc) {
  const rawDescription = currentLang === "en" ? doc.descriptionEn || doc.description : doc.descriptionId || doc.description;
  return currentLang === "en"
    ? String(rawDescription).replace(/^Learning evaluation document/i, "PBM-Lecturer Evaluation document")
    : String(rawDescription).replace(/^Dokumen evaluasi pembelajaran/i, "Dokumen Evaluasi PBM-Dosen");
}

function pbmEvaluationResources(doc) {
  if (Array.isArray(doc.resources) && doc.resources.length) return doc.resources;
  return [{
    type: doc.format || "PDF",
    labelId: "Buka PDF",
    labelEn: "Open PDF",
    href: doc.href,
    file: doc.file,
    sizeKb: doc.sizeKb
  }];
}

function pbmEvaluationResourceLabel(resource) {
  return currentLang === "en"
    ? resource.labelEn || resource.labelId || resource.label || resource.type || "Document"
    : resource.labelId || resource.labelEn || resource.label || resource.type || "Dokumen";
}

function pbmEvaluationResourceLines(doc) {
  return pbmEvaluationResources(doc).map((resource) => {
    const size = resource.sizeKb ? ` (${formatFileSize(resource.sizeKb)})` : "";
    return `${pbmEvaluationResourceLabel(resource)}${size}: ${resource.href}`;
  });
}

function lectureEvaluationTitle(doc) {
  return currentLang === "en" ? doc.titleEn || doc.title : doc.titleId || doc.title;
}

function lectureEvaluationDescription(doc) {
  return currentLang === "en" ? doc.descriptionEn || doc.description : doc.descriptionId || doc.description;
}

function rpsDocTitle(doc) {
  return currentLang === "en" ? doc.titleEn || doc.title : doc.titleId || doc.title;
}

function rpsDocDescription(doc) {
  return currentLang === "en" ? doc.descriptionEn || doc.description : doc.descriptionId || doc.description;
}

function findCurriculumDoc(question, hits = []) {
  const docs = curriculumDocsData?.documents || [];
  const text = normalize(question);
  const year = text.match(/\b(2020|2021|2022|2023|2024|2025|2026)\b/)?.[1];
  const asksCurriculumEvaluation = /evaluasi kurikulum|survei kurikulum|survey kurikulum|hasil survei|curriculum evaluation|curriculum survey/.test(text);
  if (asksCurriculumEvaluation) {
    const evaluationDoc = docs.find((doc) => /evaluasi-kurikulum|curriculum evaluation|survey/.test(normalize([doc.id, doc.title, doc.titleId, doc.titleEn, doc.source].join(" "))));
    if (evaluationDoc) return evaluationDoc;
  }
  const revisedDoc = docs.find((doc) => doc.id === "kurikulum-2025-revisi" || /revisi|revised/.test(normalize([doc.period, doc.title, doc.titleId, doc.titleEn].join(" "))));
  if (year) {
    if (["2020", "2021", "2022"].includes(year)) {
      return docs.find((doc) => doc.period === "2020-2022") || null;
    }
    if (["2023", "2024"].includes(year)) {
      return docs.find((doc) => doc.period === "2023-2024") || null;
    }
    if (year === "2026") {
      return revisedDoc || docs.find((doc) => doc.period === "2026") || null;
    }
    if (year === "2025" && /revisi|revised|obe/.test(text)) {
      return revisedDoc || docs.find((doc) => doc.period === "2025") || null;
    }
    return docs.find((doc) => doc.period === year) || null;
  }

  for (const hit of hits) {
    if (!String(hit.id || "").startsWith("curriculum-doc-")) continue;
    const id = String(hit.id).replace(/^curriculum-doc-/, "");
    const doc = docs.find((item) => item.id === id || normalize(item.title) === normalize(hit.title));
    if (doc) return doc;
  }

  return null;
}

function findRpsDoc(question, hits = []) {
  const docs = rpsDocsData?.documents || [];
  const text = normalize(question);

  for (const doc of docs) {
    const titles = [doc.courseTitle, doc.title, doc.courseTitleEn, doc.titleEn].map(normalize).filter(Boolean);
    if (titles.some((title) => title && text.includes(title))) return doc;
  }

  for (const hit of hits) {
    if (!String(hit.id || "").startsWith("rps-doc-")) continue;
    const id = String(hit.id).replace(/^rps-doc-/, "");
    const doc = docs.find((item) => item.id === id || normalize(item.title) === normalize(hit.title));
    if (doc) return doc;
  }

  const queryTokens = tokenize(question).filter((token) => !GENERIC_QUERY_TERMS.has(token));
  if (!queryTokens.length) return null;

  const scored = docs
    .map((doc) => {
      const metadata = normalize([doc.courseTitle, doc.title, doc.courseTitleEn, doc.code, doc.group].join(" "));
      const score = queryTokens.reduce((sum, token) => sum + (hasWholeToken(metadata, token) ? 1 : 0), 0);
      return { doc, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored[0]?.score >= 2 ? scored[0].doc : null;
}

function findLectureEvaluation(question, hits = []) {
  const docs = lectureEvaluationsData?.documents || [];
  const text = normalize(question);
  const yearPair = text.match(/\b(20\d{2})\s*(?:[/:-]|\s)\s*(20\d{2})\b/);
  const academicYear = yearPair ? `${yearPair[1]}/${yearPair[2]}` : "";
  const semester = /ganjil|odd/.test(text) ? "Ganjil" : (/genap|even/.test(text) ? "Genap" : "");

  if (academicYear && semester) {
    return docs.find((doc) => doc.academicYear === academicYear && doc.semester === semester) || null;
  }
  if (academicYear) {
    return docs.find((doc) => doc.academicYear === academicYear) || null;
  }

  for (const hit of hits) {
    if (!String(hit.id || "").startsWith("lecture-evaluation-")) continue;
    const id = String(hit.id).replace(/^lecture-evaluation-/, "");
    const doc = docs.find((item) => item.id === id || normalize(item.title) === normalize(hit.title));
    if (doc) return doc;
  }

  return docs[0] || null;
}

function findPbmEvaluation(question, hits = []) {
  const docs = pbmEvaluationsData?.documents || [];
  const text = normalize(question);
  const yearPair = text.match(/\b(20\d{2})\s*(?:[/:-]|\s)\s*(20\d{2})\b/);
  const academicYear = yearPair ? `${yearPair[1]}/${yearPair[2]}` : "";
  const semester = /ganjil|odd/.test(text) ? "Ganjil" : (/genap|even/.test(text) ? "Genap" : "");

  if (academicYear && semester) {
    return docs.find((doc) => doc.academicYear === academicYear && doc.semester === semester) || null;
  }
  if (academicYear) {
    return docs.find((doc) => doc.academicYear === academicYear) || null;
  }

  const year = text.match(/\b(2023|2024|2025|2026)\b/)?.[1];
  if (year && semester) {
    return docs.find((doc) => doc.academicYear.includes(year) && doc.semester === semester) || null;
  }
  if (year) {
    return docs.find((doc) => doc.academicYear.includes(year)) || null;
  }

  for (const hit of hits) {
    if (!String(hit.id || "").startsWith("pbm-evaluation-")) continue;
    const id = String(hit.id).replace(/^pbm-evaluation-/, "");
    const doc = docs.find((item) => item.id === id || normalize(item.title) === normalize(hit.title));
    if (doc) return doc;
  }

  return null;
}

function buildCurriculumDocAnswer(question, hits = []) {
  const text = normalize(question);
  const asksCurriculumDoc = /dokumen kurikulum|file kurikulum|pdf kurikulum|arsip kurikulum|evaluasi kurikulum|survei kurikulum|survey kurikulum|hasil survei|curriculum document|curriculum pdf|curriculum evaluation|curriculum survey|buka kurikulum|download kurikulum|unduh kurikulum/.test(text);
  if (!asksCurriculumDoc) return null;

  const selected = findCurriculumDoc(question, hits);
  const docs = selected ? [selected] : (curriculumDocsData?.documents || []);
  if (!docs.length) return null;

  const answer = docs
    .map((doc) => {
      if (currentLang === "en") {
        return [
          `${curriculumDocTitle(doc)}: ${curriculumDocDescription(doc)}`,
          `Period: ${doc.period}.`,
          `File size: ${formatFileSize(doc.sizeKb)}.`,
          `PDF: ${doc.href}`,
          doc.htmlHref ? `Web version: ${doc.htmlHref}` : ""
        ].filter(Boolean).join("\n");
      }
      return [
        `${curriculumDocTitle(doc)}: ${curriculumDocDescription(doc)}`,
        `Periode: ${doc.period}.`,
        `Ukuran file: ${formatFileSize(doc.sizeKb)}.`,
        `PDF: ${doc.href}`,
        doc.htmlHref ? `Versi web: ${doc.htmlHref}` : ""
      ].filter(Boolean).join("\n");
    })
    .join("\n\n");

  return {
    answer,
    sources: docs.flatMap((doc) => [
      { title: curriculumDocTitle(doc), url: doc.href },
      ...(doc.htmlHref ? [{ title: `${curriculumDocTitle(doc)} - ${currentLang === "en" ? "web version" : "versi web"}`, url: doc.htmlHref }] : [])
    ]),
    mode: "Local knowledge base"
  };
}

function isS3Question(question) {
  const text = normalize(question);
  return /s3|doktor|doctoral|doctorate|program doktor|statistika doktor|web s3|disertasi|promosi doktor|pnd|und|spd|diseminasi nasional|diseminasi internasional/.test(text);
}

function s3RpsAlias(doc) {
  const title = normalize(doc.courseTitle);
  const aliases = [title, normalize(doc.title), normalize(doc.titleEn), normalize(doc.courseTitleEn)];
  if (/seminar usulan riset/.test(title)) aliases.push("seminar usulan riset", "sur");
  if (/penelaahan naskah disertasi 1/.test(title)) aliases.push("penelaahan naskah disertasi 1", "pnd 1", "pnd1");
  if (/penelaahan naskah disertasi 2/.test(title)) aliases.push("penelaahan naskah disertasi 2", "pnd 2", "pnd2");
  if (/ujian naskah disertasi/.test(title)) aliases.push("ujian naskah disertasi", "und");
  if (/sidang promosi doktor/.test(title)) aliases.push("sidang promosi doktor", "spd");
  if (/diseminasi nasional/.test(title)) aliases.push("diseminasi nasional", "dn");
  if (/diseminasi internasional/.test(title)) aliases.push("diseminasi internasional", "di");
  return aliases.filter(Boolean);
}

function findS3RpsDoc(question, hits = []) {
  const docs = s3SiteData?.rps?.documents || [];
  const text = normalize(question);
  const directMatch = docs.find((doc) => s3RpsAlias(doc).some((alias) => alias && text.includes(alias)));
  if (directMatch) return directMatch;

  const hitDoc = hits.find((hit) => String(hit.id || "").startsWith("s3-rps-doc-"));
  if (hitDoc) {
    const href = hitDoc.sourceUrl || "";
    const title = normalize(hitDoc.title || hitDoc.sourceTitle || "");
    const match = docs.find((doc) => doc.href === href || normalize(doc.title) === title || normalize(doc.courseTitle) === title);
    if (match) return match;
  }
  return null;
}

function s3RpsGroupFromQuestion(question) {
  const text = normalize(question);
  if (/fondasi|metodologi|filsafat|riset dasar|literatur|personal/.test(text)) return "Fondasi & Metodologi";
  if (/disertasi|proposal|sur|pnd|und|spd|promosi/.test(text)) return "Riset & Disertasi";
  if (/diseminasi|rekognisi|publikasi|nasional|internasional|dn|di/.test(text)) return "Diseminasi & Rekognisi";
  return "";
}

function buildS3Answer(question, hits = []) {
  if (!isS3Question(question, hits) || !s3SiteData) return null;
  const text = normalize(question);
  const docs = s3SiteData.documents || [];
  const sources = docs.slice(0, 3).map((doc) => ({ title: doc.title, url: doc.href }));
  const asksRps = /rps|rencana pembelajaran semester|course plan|semester learning plan|buka|download|unduh|sur|pnd|und|spd|diseminasi/.test(text);

  if (asksRps) {
    const selected = findS3RpsDoc(question, hits);
    const group = s3RpsGroupFromQuestion(question);
    const rpsDocs = selected
      ? [selected]
      : (s3SiteData.rps?.documents || []).filter((doc) => !group || doc.group === group);
    if (rpsDocs.length) {
      if (selected) {
        const answer = currentLang === "en"
          ? [
            `${selected.titleEn || selected.title}: ${selected.description}`,
            `Group: ${selected.groupEn || selected.group}.`,
            `Credits: ${selected.credits || "-"}.`,
            `File size: ${formatFileSize(selected.sizeKb)}.`,
            `PDF: ${selected.href}`
          ].join("\n")
          : [
            `${selected.title}: ${selected.description}`,
            `Kelompok: ${selected.group}.`,
            `SKS: ${selected.credits || "-"}.`,
            `Ukuran file: ${formatFileSize(selected.sizeKb)}.`,
            `PDF: ${selected.href}`
          ].join("\n");
        return {
          answer,
          sources: [{ title: selected.title, url: selected.href }],
          mode: "Local knowledge base"
        };
      }

      const list = rpsDocs
        .slice(0, 20)
        .map((doc, index) => `${index + 1}. ${currentLang === "en" ? doc.courseTitleEn || doc.courseTitle : doc.courseTitle} (${doc.group}, ${doc.credits || "-"} SKS) - ${doc.href}`)
        .join("\n");
      return {
        answer: currentLang === "en"
          ? `The S3 Statistics site contains ${rpsDocs.length} doctoral RPS documents${group ? ` in ${group}` : ""}.\n\n${list}`
          : `Web S3 Statistika memuat ${rpsDocs.length} dokumen RPS doktoral${group ? ` pada kelompok ${group}` : ""}.\n\n${list}`,
        sources: rpsDocs.slice(0, 8).map((doc) => ({ title: doc.title, url: doc.href })),
        mode: "Local knowledge base"
      };
    }
  }

  if (/dokumen|kurikulum|akreditasi|urgensi|pdf|docx|file/.test(text)) {
    const list = docs
      .map((doc, index) => `${index + 1}. ${doc.title} - ${doc.href}`)
      .join("\n");
    return {
      answer: currentLang === "en"
        ? `The S3 Statistics academic documents available on the site are:\n\n${list}`
        : `Dokumen akademik S3 Statistika yang tersedia di website:\n\n${list}`,
      sources,
      mode: "Local knowledge base"
    };
  }

  if (/visi/.test(text) && !/misi/.test(text)) {
    return {
      answer: `Visi Program Studi Doktor Statistika:\n\n${s3SiteData.vision}`,
      sources,
      mode: "Local knowledge base"
    };
  }

  if (/misi/.test(text) && !/visi/.test(text)) {
    return {
      answer: `Misi Program Studi Doktor Statistika:\n\n${numberedText(s3SiteData.missions || [], 10)}`,
      sources,
      mode: "Local knowledge base"
    };
  }

  if (/visi/.test(text) && /misi/.test(text)) {
    return {
      answer: [
        "Visi Program Studi Doktor Statistika:",
        s3SiteData.vision,
        "",
        "Misi:",
        numberedText(s3SiteData.missions || [], 10)
      ].join("\n"),
      sources,
      mode: "Local knowledge base"
    };
  }

  if (/tujuan|objective/.test(text)) {
    return {
      answer: `Tujuan Program Studi Doktor Statistika:\n\n${numberedText(s3SiteData.objectives || [], 10)}`,
      sources,
      mode: "Local knowledge base"
    };
  }

  if (/profil|lulusan|karir|karier|pekerjaan|graduate profile/.test(text)) {
    const list = (s3SiteData.graduateProfiles || [])
      .map((profile, index) => `${index + 1}. ${profile.title}: ${profile.description} Kompetensi utama: ${profile.competencies}`)
      .join("\n");
    return {
      answer: `Profil lulusan Program Studi Doktor Statistika:\n\n${list}`,
      sources,
      mode: "Local knowledge base"
    };
  }

  if (/cpl|capaian|learning outcome|outcome/.test(text)) {
    const list = (s3SiteData.cpl || [])
      .map((item) => `${item.code} - ${item.domain}: ${item.text}`)
      .join("\n");
    return {
      answer: `Capaian Pembelajaran Lulusan Program Studi Doktor Statistika:\n\n${list}`,
      sources,
      mode: "Local knowledge base"
    };
  }

  const structure = (s3SiteData.program?.structure || [])
    .map((item) => `${item.label}: ${item.credits} SKS`)
    .join("; ");
  return {
    answer: [
      "Web S3 Statistika memuat informasi Program Doktor Statistika FMIPA Unpad.",
      `Beban studi: ${s3SiteData.program?.studyLoad || "54 SKS"}. Penuh waktu: ${s3SiteData.program?.fullTime || "6 semester"}. Paruh waktu: ${s3SiteData.program?.partTime || "8 semester"}.`,
      `Struktur: ${structure}.`,
      `RPS S3 tersedia: ${s3SiteData.rps?.total || s3SiteData.rps?.documents?.length || 0} dokumen.`
    ].join("\n"),
    sources,
    mode: "Local knowledge base"
  };
}

function buildRpsDocAnswer(question, hits = []) {
  const text = normalize(question);
  const asksRpsDoc = /rps|rencana pembelajaran semester|course plan|semester learning plan|buka rps|download rps|unduh rps/.test(text)
    || hits.some((hit) => String(hit.id || "").startsWith("rps-doc-"));
  if (!asksRpsDoc) return null;

  const selected = findRpsDoc(question, hits);
  const group = /pilihan|elective/.test(text) ? "Pilihan" : (/wajib|required/.test(text) ? "Wajib" : "");
  const docs = selected
    ? [selected]
    : (rpsDocsData?.documents || []).filter((doc) => !group || doc.group === group);
  if (!docs.length) return null;

  if (selected) {
    const answer = currentLang === "en"
      ? [
        `${rpsDocTitle(selected)}: ${rpsDocDescription(selected)}`,
        `Course group: ${selected.groupEn || selected.group}.`,
        `Credits: ${selected.credits || "-"}.`,
        selected.code ? `Course code: ${selected.code}.` : "",
        `File size: ${formatFileSize(selected.sizeKb)}.`,
        `PDF: ${selected.href}`
      ].filter(Boolean).join("\n")
      : [
        `${rpsDocTitle(selected)}: ${rpsDocDescription(selected)}`,
        `Kelompok mata kuliah: ${selected.group}.`,
        `SKS: ${selected.credits || "-"}.`,
        selected.code ? `Kode mata kuliah: ${selected.code}.` : "",
        `Ukuran file: ${formatFileSize(selected.sizeKb)}.`,
        `PDF: ${selected.href}`
      ].filter(Boolean).join("\n");

    return {
      answer,
      sources: [{ title: rpsDocTitle(selected), url: selected.href }],
      mode: "Local knowledge base"
    };
  }

  const label = group || (currentLang === "en" ? "all groups" : "semua kelompok");
  const list = docs
    .slice(0, 28)
    .map((doc, index) => `${index + 1}. ${currentLang === "en" ? doc.courseTitleEn || doc.courseTitle : doc.courseTitle} (${currentLang === "en" ? doc.groupEn || doc.group : doc.group}, ${doc.credits || "-"} SKS) - ${doc.href}`)
    .join("\n");

  return {
    answer: currentLang === "en"
      ? `There are ${docs.length} RPS 2026 documents for ${label}. They are separated into required and elective courses on the website.\n\n${list}`
      : `Tersedia ${docs.length} dokumen RPS 2026 untuk ${label}. Di website, RPS dipisahkan antara mata kuliah wajib dan pilihan.\n\n${list}`,
    sources: docs.slice(0, 12).map((doc) => ({ title: rpsDocTitle(doc), url: doc.href })),
    mode: "Local knowledge base"
  };
}

function buildLectureEvaluationAnswer(question, hits = []) {
  const text = normalize(question);
  const asksLectureEvaluation = /evaluasi pelaksanaan perkuliahan|evaluasi perkuliahan|monitoring perkuliahan|monitoring mahasiswa|pertemuan perkuliahan|sesi perkuliahan|sesi 1|sesi 16|course delivery evaluation|course evaluation|student monitoring/.test(text);
  if (!asksLectureEvaluation) return null;

  const selected = findLectureEvaluation(question, hits);
  const docs = selected ? [selected] : (lectureEvaluationsData?.documents || []);
  if (!docs.length) return null;

  const answer = docs
    .map((doc) => {
      if (currentLang === "en") {
        return [
          `${lectureEvaluationTitle(doc)}: ${lectureEvaluationDescription(doc)}`,
          `Purpose: session-by-session monitoring from session ${doc.sessions || "1-16"}.`,
          `This is different from PBM-Lecturer Evaluation conducted at the end of the semester.`,
          `HTML report: ${doc.href}`,
          `Student monitoring form: ${doc.monitoringUrl || lectureEvaluationsData?.monitoringUrl || ""}`
        ].join("\n");
      }
      return [
        `${lectureEvaluationTitle(doc)}: ${lectureEvaluationDescription(doc)}`,
        `Tujuan: monitoring perkuliahan per sesi/pertemuan, sesi ${doc.sessions || "1-16"}.`,
        `Ini berbeda dari Evaluasi PBM-Dosen yang dilakukan pada akhir semester.`,
        `Laporan HTML: ${doc.href}`,
        `Form monitoring mahasiswa: ${doc.monitoringUrl || lectureEvaluationsData?.monitoringUrl || ""}`
      ].join("\n");
    })
    .join("\n\n");

  return {
    answer,
    sources: docs.map((doc) => ({ title: lectureEvaluationTitle(doc), url: doc.href })),
    mode: "Local knowledge base"
  };
}

function buildPbmEvaluationAnswer(question, hits = []) {
  const text = normalize(question);
  const asksPbmEvaluation = /evaluasi pbm|pbm|pbm dosen|evaluasi dosen|evaluasi pembelajaran|proses belajar mengajar|mutu akademik|learning evaluation|lecturer evaluation|teaching learning evaluation|buka evaluasi|download evaluasi|unduh evaluasi/.test(text);
  if (!asksPbmEvaluation) return null;

  const asksSpecific = /\b20\d{2}\b|ganjil|genap|odd|even/.test(text);
  const selected = asksSpecific ? findPbmEvaluation(question, hits) : null;
  const docs = selected ? [selected] : (pbmEvaluationsData?.documents || []);
  if (!docs.length) return null;

  const answer = docs
    .map((doc) => {
      const resourceLines = pbmEvaluationResourceLines(doc);
      if (currentLang === "en") {
        return [
          `${pbmEvaluationTitle(doc)}: ${pbmEvaluationDescription(doc)}`,
          `Semester: ${doc.semesterEn || doc.semester}.`,
          `Academic year: ${doc.academicYear}.`,
          `Resources:`,
          ...resourceLines
        ].join("\n");
      }
      return [
        `${pbmEvaluationTitle(doc)}: ${pbmEvaluationDescription(doc)}`,
        `Semester: ${doc.semester}.`,
        `Tahun akademik: ${doc.academicYear}.`,
        `Dokumen:`,
        ...resourceLines
      ].join("\n");
    })
    .join("\n\n");

  return {
    answer,
    sources: docs.flatMap((doc) => pbmEvaluationResources(doc).map((resource) => ({
      title: `${pbmEvaluationTitle(doc)} - ${pbmEvaluationResourceLabel(resource)}`,
      url: resource.href
    }))),
    mode: "Local knowledge base"
  };
}

function matchFact(question) {
  const text = normalize(question);
  const asksBiaya = /biaya|bpp|ukt|ipi|bayar|tagihan/.test(text);
  const asksPendaftaran = /pendaftaran|daftar|pmb|admission|finalisasi|verifikasi/.test(text);
  const asksJadwal = /jadwal|tanggal|gelombang|ujian|wawancara|pengumuman|kapan/.test(text);
  const asksSyarat = /persyaratan|syarat|tka|tpa|tkbi|toefl|ielts|statement|purpose/.test(text);
  const asksDayaTampung = /daya tampung|kuota|kapasitas/.test(text);
  const asksSyllabus = /silabus|sylabus|rps|referensi mata kuliah|topik kuliah|bahan kajian/.test(text);
  const asksMaterial = /materi|bahan ajar|modul|html|katalog|slide|pertemuan|file kuliah/.test(text);
  const asksTracer = /tracer|tacer|waktu tunggu|pekerjaan pertama|serapan lulusan|bekerja sebelum lulus|gaji pertama|gaji sekarang|penghasilan pertama|penghasilan saat ini|pendapatan pertama|pendapatan sekarang/.test(text);
  const asksGraduateUser = /kepuasan pengguna|pengguna lulusan|user satisfaction|graduate user|employer satisfaction|survei pengguna/.test(text);
  const asksCurriculumDoc = /dokumen kurikulum|file kurikulum|pdf kurikulum|arsip kurikulum|evaluasi kurikulum|survei kurikulum|survey kurikulum|hasil survei|curriculum document|curriculum pdf|curriculum evaluation|curriculum survey|buka kurikulum|download kurikulum|unduh kurikulum/.test(text);
  const asksLectureEvaluation = /evaluasi pelaksanaan perkuliahan|evaluasi perkuliahan|monitoring perkuliahan|monitoring mahasiswa|pertemuan perkuliahan|sesi perkuliahan|course delivery evaluation|course evaluation|student monitoring/.test(text);
  const asksPbmEvaluation = /evaluasi pbm|pbm|pbm dosen|evaluasi dosen|evaluasi pembelajaran|proses belajar mengajar|mutu akademik|learning evaluation|lecturer evaluation|teaching learning evaluation|buka evaluasi|download evaluasi|unduh evaluasi/.test(text);
  const asksPkm = /pkm|pengabdian|program pengabdian|pengabdian masyarakat|community engagement|community service/.test(text);
  const asksS3 = /s3|doktor|doctoral|doctorate|program doktor|statistika doktor|web s3|disertasi|promosi doktor|pnd|und|spd|diseminasi nasional|diseminasi internasional/.test(text);
  const asksThesisGuide = (
    (/tesis/.test(text) && /panduan|penulisan|format|pelaksanaan|proposal|naskah|bimbingan|penguji|sidang|seminar|sur|skr|sam/.test(text))
    || /panduan tesis|sur|skr|sam|sidang akhir|seminar usulan|seminar kemajuan/.test(text)
  );
  const asksAlumniData = /alumni|judul tesis|tesis lulusan|data lulusan|tahun lulus|pembimbing/.test(text);
  if (asksDayaTampung) return FACTS.dayaTampungSmup;
  if (asksBiaya && asksPendaftaran) return FACTS.smupAdministrasi;
  if (asksBiaya) return FACTS.biayaSmup;
  if (asksJadwal) return FACTS.jadwalSmup;
  if (asksPendaftaran) return FACTS.pendaftaranSmup;
  if (asksSyarat) return FACTS.persyaratanSmup;
  if (asksSyllabus) return null;
  if (asksMaterial) return null;
  if (asksTracer) return null;
  if (asksGraduateUser) return null;
  if (asksCurriculumDoc) return null;
  if (asksLectureEvaluation) return null;
  if (asksPbmEvaluation) return null;
  if (asksPkm) return null;
  if (asksS3) return null;
  if (asksThesisGuide) return null;
  if (asksAlumniData && !/profil lulusan/.test(text)) return null;
  if (/rpl|rekognisi/.test(text)) return FACTS.rpl;
  if (/sks|jumlah kredit|beban studi/.test(text)) return FACTS.sks;
  if (/jalur|coursework|by research|berbasis riset|berbasis kuliah|rekognisi pembelajaran lampau/.test(text)) return FACTS.jalur;
  if (/visi/.test(text) && /misi/.test(text)) return FACTS.visiMisi;
  if (/visi/.test(text)) return FACTS.visi;
  if (/misi/.test(text)) return FACTS.misi;
  if (/profil|lulusan|karir|karier|pekerjaan|akademisi|peneliti|konsultan|praktisi/.test(text)) return FACTS.profil;
  if (/cpl|capaian/.test(text)) return FACTS.cpl;
  if (/bahan kajian|bk1|bk2|bk3|bk4|bk5|bk6|bk7|bk8/.test(text)) return FACTS.bahanKajian;
  if (/mata kuliah|matakuliah|machine|pembelajaran mesin|spasial|survival|sampling|basis data|sains data|data science|ai|artificial|image|teks|regresi|multivariat|epidemiologi|aktuaria|antrian/.test(text)) return FACTS.mataKuliah;
  if (/sejarah|sk dikti|berdiri|dibuka|izin/.test(text)) return FACTS.sejarah;
  return null;
}

function buildLamsamaAnswer(question) {
  const text = normalize(question);
  if (!/lamsama|akreditasi lamsama|laporan tahunan akreditasi|hasil asesmen|asesmen lamsama|annual accreditation report|assessment result/.test(text)) return null;

  const allReports = lamsamaReportsData?.reports || [];
  const requestedYear = Number(text.match(/20\d{2}/)?.[0]);
  const reports = requestedYear
    ? allReports.filter((report) => Number(report.year) === requestedYear)
    : allReports;
  if (!reports.length) return null;

  const answer = currentLang === "en"
    ? [
        "Available LAMSAMA accreditation documents:",
        "",
        ...reports.map((report) => `${report.year} (${lamsamaReportSequenceLabel(report)}): ${lamsamaReportTitle(report)}. ${report.pages || "-"} pages, ${formatFileSize(report.sizeKb)}. PDF: ${report.href}`),
        "",
        `Site assessment date: ${lamsamaReportsData?.assessmentDate || "25-26 November 2022"}.`
      ].join("\n")
    : [
        "Dokumen akreditasi LAMSAMA yang tersedia:",
        "",
        ...reports.map((report) => `${report.year} (${lamsamaReportSequenceLabel(report)}): ${lamsamaReportTitle(report)}. ${report.pages || "-"} halaman, ${formatFileSize(report.sizeKb)}. PDF: ${report.href}`),
        "",
        `Tanggal asesmen lapangan: ${lamsamaReportsData?.assessmentDate || "25-26 November 2022"}.`
      ].join("\n");

  return {
    answer,
    sources: reports.map((report) => ({ title: lamsamaReportTitle(report), url: report.href })),
    mode: "Local knowledge base"
  };
}

function buildPkmAnswer(question) {
  const text = normalize(question);
  if (!/pkm|pengabdian|program pengabdian|pengabdian masyarakat|community engagement|community service/.test(text)) return null;

  const reports = pkmReportsData?.reports || [];
  if (!reports.length) return null;

  const answer = currentLang === "en"
    ? [
        "Available community engagement program reports:",
        "",
        ...reports.map((report) => [
          `${pkmReportTitle(report)}.`,
          `Period: ${pkmReportPeriod(report)}.`,
          `Focus: ${pkmReportFocus(report)}.`,
          `${report.pages || "-"} pages, ${formatFileSize(report.sizeKb)}.`,
          `PDF: ${report.href}`
        ].join(" "))
      ].join("\n")
    : [
        "Laporan Program Pengabdian yang tersedia:",
        "",
        ...reports.map((report) => [
          `${pkmReportTitle(report)}.`,
          `Periode: ${pkmReportPeriod(report)}.`,
          `Fokus: ${pkmReportFocus(report)}.`,
          `${report.pages || "-"} halaman, ${formatFileSize(report.sizeKb)}.`,
          `PDF: ${report.href}`
        ].join(" "))
      ].join("\n");

  return {
    answer,
    sources: reports.map((report) => ({ title: pkmReportTitle(report), url: report.href })),
    mode: "Local knowledge base"
  };
}

function buildScholarshipAnswer(question) {
  const text = normalize(question);
  if (!/beasiswa|scholarship|lpdp|knb|brin|unpad glow|visiting grant|asean scholarship|mobility grant/.test(text)) return null;

  const allScholarships = scholarshipsData?.scholarships || [];
  const selected = allScholarships.find((item) => {
    const candidates = [item.id, item.title, item.titleId, item.titleEn].map(normalize).filter(Boolean);
    return candidates.some((candidate) => candidate.length >= 3 && text.includes(candidate));
  });
  const scholarships = selected ? [selected] : allScholarships;
  if (!scholarships.length) return null;

  const answer = currentLang === "en"
    ? [
        "Scholarship and mobility opportunities:",
        "",
        ...scholarships.map((item) => `${scholarshipTitle(item)} - ${scholarshipCategory(item)}. Audience: ${scholarshipAudience(item)}. ${scholarshipDescription(item)} Official website: ${item.url}`)
      ].join("\n")
    : [
        "Peluang beasiswa dan mobilitas yang tersedia:",
        "",
        ...scholarships.map((item) => `${scholarshipTitle(item)} - ${scholarshipCategory(item)}. Sasaran: ${scholarshipAudience(item)}. ${scholarshipDescription(item)} Situs resmi: ${item.url}`)
      ].join("\n");

  return {
    answer,
    sources: scholarships.map((item) => ({ title: scholarshipTitle(item), url: item.url })),
    mode: "Local knowledge base"
  };
}

function buildAcademicGuideAnswer(question) {
  const text = normalize(question);
  if (!/pedoman pendidikan|panduan akademik|dokumen akademik|pedoman akademik|sop akademik|education guide|academic guide|academic document|academic sop/.test(text)) return null;

  const academicHref = "%40SOP/DOKUMEN%20AKADEMIK%20S2.pdf";
  const educationHtmlHref = "%40Pedoman%20Pendidikan/Buku%20Pedoman%20Akademik%20S2%20Statistika%20Terapan.html";
  const educationPdfHref = "%40Pedoman%20Pendidikan/Buku%20Pedoman%20Akademik%20S2%20Statistika%20Terapan%202026.pdf";
  const answer = currentLang === "en"
    ? [
        "The Education Guide block contains the main S2 academic guide documents.",
        `Academic Guide 2022-2025 (PDF): ${academicHref}`,
        `Education Guide 2026-2030 (HTML): ${educationHtmlHref}`,
        `Education Guide 2026-2030 (PDF): ${educationPdfHref}`
      ].join("\n")
    : [
        "Blok Pedoman Pendidikan memuat dokumen pedoman akademik utama S2.",
        `Pedoman Akademik 2022-2025 (PDF): ${academicHref}`,
        `Pedoman Pendidikan 2026-2030 (HTML): ${educationHtmlHref}`,
        `Pedoman Pendidikan 2026-2030 (PDF): ${educationPdfHref}`
      ].join("\n");

  return {
    answer,
    sources: [
      { title: currentLang === "en" ? "Academic Guide 2022-2025" : "Pedoman Akademik 2022-2025", url: academicHref },
      { title: currentLang === "en" ? "Education Guide 2026-2030" : "Pedoman Pendidikan 2026-2030", url: educationHtmlHref },
      { title: currentLang === "en" ? "Education Guide 2026-2030 PDF" : "Pedoman Pendidikan 2026-2030 PDF", url: educationPdfHref }
    ],
    mode: "Local knowledge base"
  };
}

function buildThesisOnlineAnswer(question) {
  const text = normalize(question);
  if (!/tesis online|online thesis|thesis online/.test(text)) return null;

  const title = currentLang === "en" ? "Online Thesis" : "Tesis Online";
  const answer = currentLang === "en"
    ? [
        "Online Thesis is available through the official application link.",
        `Application: ${THESIS_ONLINE_URL}`,
        `Guide: ${THESIS_ONLINE_GUIDE_URL}`
      ].join("\n")
    : [
        "Tesis Online tersedia melalui link aplikasi berikut.",
        `Aplikasi: ${THESIS_ONLINE_URL}`,
        `Pedoman: ${THESIS_ONLINE_GUIDE_URL}`
      ].join("\n");

  return {
    answer,
    sources: [
      { title, url: THESIS_ONLINE_URL },
      { title: currentLang === "en" ? "Online Thesis Guide" : "Pedoman Tesis Online", url: THESIS_ONLINE_GUIDE_URL }
    ],
    mode: "Local knowledge base"
  };
}

function buildLocalAnswer(question) {
  const directThesisOnline = buildThesisOnlineAnswer(question);
  if (directThesisOnline) return directThesisOnline;
  const directScholarship = buildScholarshipAnswer(question);
  if (directScholarship) return directScholarship;
  const directLamsama = buildLamsamaAnswer(question);
  if (directLamsama) return directLamsama;
  const directPkm = buildPkmAnswer(question);
  if (directPkm) return directPkm;
  const directAcademicGuide = buildAcademicGuideAnswer(question);
  if (directAcademicGuide) return directAcademicGuide;

  const capabilityAnswer = buildCapabilityAnswer(question);
  if (capabilityAnswer) return capabilityAnswer;

  const fact = matchFact(question);
  const hits = retrieve(question, 4);
  const structuredLectureEvaluation = buildLectureEvaluationAnswer(question, hits);
  const structuredPbmEvaluation = buildPbmEvaluationAnswer(question, hits);
  const structuredS3 = buildS3Answer(question, hits);
  const structuredRpsDoc = buildRpsDocAnswer(question, hits);
  const structuredSyllabus = buildSyllabusAnswer(question, hits);
  const structuredMaterial = buildMaterialAnswer(question, hits);
  const structuredGraduateUser = buildGraduateUserSatisfactionAnswer(question, hits);
  const structuredTracerStudy = buildTracerStudyAnswer(question, hits);
  const structuredCurriculumDoc = buildCurriculumDocAnswer(question, hits);
  const structuredThesisGuide = buildThesisGuideAnswer(question);

  if (structuredLectureEvaluation) return structuredLectureEvaluation;
  if (structuredPbmEvaluation) return structuredPbmEvaluation;
  if (structuredGraduateUser) return structuredGraduateUser;
  if (structuredS3) return structuredS3;
  if (structuredRpsDoc) return structuredRpsDoc;
  if (structuredSyllabus) return structuredSyllabus;
  if (structuredMaterial) return structuredMaterial;
  if (structuredTracerStudy) return structuredTracerStudy;
  if (structuredCurriculumDoc) return structuredCurriculumDoc;
  if (structuredThesisGuide) return structuredThesisGuide;

  if (fact) {
    const sources = fact.sources.length || fact === FACTS.administrasi
      ? fact.sources
      : hits.map(sourceFromHit);
    return { answer: fact.answer, sources, mode: "Local knowledge base" };
  }

  if (!hits.length) {
    return {
      answer: currentLang === "en"
        ? "I have not found that information in the program knowledge base. I can answer indexed website information such as curriculum, syllabi, RPS PDFs, learning materials, academic and thesis guides, graduate data, tracer studies, graduate user reports, LAMSAMA, scholarships, partnerships, research, publications, stakeholder survey, student achievements, alumni sessions, evaluations, fees, and admissions. Free-form answers outside this knowledge base require enabling a generative AI API on the server."
        : "Saya belum menemukan informasi tersebut dalam knowledge base prodi. Saat ini saya bisa menjawab informasi website yang sudah terindeks, seperti kurikulum, silabus, PDF RPS, materi, pedoman pendidikan, panduan tesis, data lulusan, tracer study, pengguna lulusan, LAMSAMA, beasiswa, kerja sama, penelitian, publikasi, survei stakeholder, prestasi mahasiswa, sharing alumni, evaluasi, biaya, dan pendaftaran. Jawaban bebas di luar knowledge base memerlukan API AI generatif yang aktif di server.",
      sources: [],
      mode: "Local knowledge base"
    };
  }

  const excerpts = hits
    .slice(0, 3)
    .map((hit) => hitExcerpt(hit))
    .join("\n\n");

  const intro = hits[0]?.id?.startsWith("alumni-")
    ? (currentLang === "en" ? "I found relevant graduate data:" : "Saya menemukan data lulusan yang relevan:")
    : hits[0]?.id?.startsWith("material-")
      ? (currentLang === "en" ? "I found relevant HTML learning materials:" : "Saya menemukan materi HTML yang relevan:")
      : hits[0]?.id?.startsWith("thesis-guide-")
        ? (currentLang === "en" ? "I found relevant thesis guides:" : "Saya menemukan panduan tesis yang relevan:")
        : hits[0]?.id?.startsWith("s3-")
          ? (currentLang === "en" ? "I found relevant Doctoral Statistics site information:" : "Saya menemukan informasi Web S3 Statistika yang relevan:")
        : hits[0]?.id?.startsWith("tracer-study-")
          ? (currentLang === "en" ? "I found relevant tracer study reports:" : "Saya menemukan laporan tracer study yang relevan:")
          : hits[0]?.id?.startsWith("graduate-user-satisfaction-")
            ? (currentLang === "en" ? "I found relevant graduate user satisfaction reports:" : "Saya menemukan laporan kepuasan pengguna lulusan yang relevan:")
            : hits[0]?.id?.startsWith("special-moment-")
              ? (currentLang === "en" ? "I found relevant Special Moment gallery entries:" : "Saya menemukan galeri Special Moment yang relevan:")
              : hits[0]?.id?.startsWith("curriculum-doc-")
                ? (currentLang === "en" ? "I found relevant curriculum documents:" : "Saya menemukan dokumen kurikulum yang relevan:")
                : hits[0]?.id?.startsWith("lecture-evaluation-")
                  ? (currentLang === "en" ? "I found relevant course delivery evaluation reports:" : "Saya menemukan laporan Evaluasi Pelaksanaan Perkuliahan yang relevan:")
                  : hits[0]?.id?.startsWith("pbm-evaluation-")
                    ? (currentLang === "en" ? "I found relevant PBM-Lecturer Evaluation documents:" : "Saya menemukan dokumen Evaluasi PBM-Dosen yang relevan:")
                    : hits[0]?.id?.startsWith("rps-doc-")
                      ? (currentLang === "en" ? "I found relevant RPS documents:" : "Saya menemukan dokumen RPS yang relevan:")
                      : currentLang === "en"
                        ? "I found relevant knowledge base excerpts:"
                        : "Saya menemukan potongan knowledge base yang relevan:";

  return {
    answer: `${intro}\n\n${excerpts}`,
    sources: hits.map(sourceFromHit),
    mode: "Local knowledge base"
  };
}

function sourceHTML(sources = []) {
  if (!sources.length) return "";
  const unique = [];
  const seen = new Set();
  for (const source of sources) {
    const key = `${source.page ?? source.url ?? ""}-${source.title || source.source || ""}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(source);
    }
  }
  return `<div class="source-list">${unique
    .slice(0, 5)
    .map((source) => {
      const label = source.page
        ? `${escapeHTML(t("pageShort"))} ${escapeHTML(source.page)}${source.title ? ` · ${escapeHTML(source.title)}` : ""}`
        : `${escapeHTML(source.title || source.source || t("source"))}${source.updated ? ` · ${escapeHTML(source.updated)}` : ""}`;
      if (source.url) {
        return `<a href="${escapeHTML(source.url)}" target="_blank" rel="noopener">${label}</a>`;
      }
      return `<span>${label}</span>`;
    })
    .join("")}</div>`;
}

function addMessage(role, text, sources = [], meta = "") {
  const message = document.createElement("div");
  message.className = `message ${role}`;
  const label = role === "user" ? t("you") : t("assistantName");
  message.innerHTML = `
    <strong>${label}</strong>
    <p>${escapeHTML(text).replace(/\n/g, "<br>")}</p>
    ${sourceHTML(sources)}
    ${meta ? `<small>${escapeHTML(meta)}</small>` : ""}
  `;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return message;
}

async function ask(question) {
  addMessage("user", question);
  const pending = addMessage("bot", t("searchingKnowledge"));

  try {
    await loadKnowledge();
    mergeVisiblePageKnowledge();
  } catch (error) {
    mergeVisiblePageKnowledge();
  }

  if (serverChatAvailable) {
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, language: currentLang })
      });
      if (response.ok) {
        const data = await response.json();
        const modeKey = data.mode?.includes("API") ? "modeServerApi" : "modeServer";
        pending.innerHTML = `
          <strong>${escapeHTML(t("assistantName"))}</strong>
          <p>${escapeHTML(data.answer).replace(/\n/g, "<br>")}</p>
          ${sourceHTML(data.sources || [])}
          <small>${escapeHTML(t("modePrefix"))}: ${escapeHTML(t(modeKey))}</small>
        `;
        setMode(modeKey);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return;
      }
    } catch (error) {
      setMode("modeFallbackLocal");
    }
  }

  let local;
  try {
    local = buildLocalAnswer(question);
    if (window.PascaSearch) {
      await window.PascaSearch.load();
      const found = window.PascaSearch.search(question, 4);
      if (found.length) {
        const sources = found.map(hit => ({title: hit.title, url: hit.url}));
        if ((/belum menemukan|not found/i.test(local.answer) || /buka|dimana|di mana|carikan|link|tautan/i.test(question))) {
          local.answer = (currentLang === "en" ? "Relevant website information:\n\n" : "Berikut informasi yang saya temukan di website:\n\n") + found.slice(0,3).map(hit => hit.title + "\n" + hit.snippet).join("\n\n");
          local.sources = sources;
        } else {
          local.sources = [...(local.sources || []), ...sources];
        }
      }
    }
  } catch (error) {
    console.error("Chatbot local gagal memproses pertanyaan:", error);
    local = {
      answer: currentLang === "en"
        ? "The chatbot could not process that question. Please try a shorter question that mentions the topic and year, for example: 'Tracer Study 2026 first salary'."
        : "Chatbot belum dapat memproses pertanyaan tersebut. Coba tuliskan pertanyaan yang lebih singkat dengan topik dan tahun, misalnya: 'Berapa gaji pertama pada Tracer Studi 2026?'.",
      sources: []
    };
  }
  pending.innerHTML = `
    <strong>${escapeHTML(t("assistantName"))}</strong>
    <p>${escapeHTML(local.answer).replace(/\n/g, "<br>")}</p>
    ${sourceHTML(local.sources)}
    <small>${escapeHTML(t("modePrefix"))}: ${escapeHTML(t("modeLocal"))}</small>
  `;
  setMode("modeLocal");
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function renderCourses() {
  const query = normalize(courseSearch.value);
  const rows = COURSES.filter((course) => {
    const matchesFilter = activeFilter === "Semua" || course[3] === activeFilter;
    const matchesQuery = !query || normalize([...course, groupLabel(course[3])].join(" ")).includes(query);
    return matchesFilter && matchesQuery;
  });

  if (!rows.length) {
    courseRows.innerHTML = `<tr class="empty-row"><td colspan="4">${escapeHTML(t("noCourses"))}</td></tr>`;
    return;
  }

  courseRows.innerHTML = rows
    .map((course) => {
      const mainTitle = currentLang === "en" ? course[1] : course[0];
      const secondaryTitle = currentLang === "en" ? course[0] : course[1];
      return `
        <tr>
          <td><strong>${escapeHTML(mainTitle)}</strong></td>
          <td>${escapeHTML(secondaryTitle)}</td>
          <td><strong>${escapeHTML(course[2])}</strong></td>
          <td><span class="badge">${escapeHTML(groupLabel(course[3]))}</span></td>
        </tr>
      `;
    })
    .join("");
}

function renderList(items, emptyText) {
  if (!items?.length) return `<p class="empty-note">${escapeHTML(emptyText)}</p>`;
  return `<ol>${items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ol>`;
}

function renderSyllabus() {
  if (!syllabusRows) return;
  const query = normalize(syllabusSearch?.value || "");
  const rows = syllabus.filter((entry) => {
    const haystack = [
      entry.code,
      entry.title,
      entry.group,
      entry.description,
      ...(entry.topics || []),
      ...(entry.references || [])
    ].join(" ");
    return !query || normalize(haystack).includes(query);
  });

  if (syllabusCount) syllabusCount.textContent = String(rows.length);

  if (!rows.length) {
    syllabusRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noSyllabus"))}</p>`;
    return;
  }

  syllabusRows.innerHTML = rows
    .map((entry) => {
      const course = COURSES.find((item) => normalize(item[0]) === normalize(entry.title));
      const title = currentLang === "en" && course ? course[1] : entry.title;
      const subtitle = currentLang === "en" && course ? `${entry.code} · ${entry.title}` : entry.code;
      return `
        <article class="syllabus-card">
          <div class="syllabus-card-head">
            <span class="badge">${escapeHTML(groupLabel(entry.group || "Mata Kuliah"))}</span>
            <span>${escapeHTML(entry.credits || "-")} ${escapeHTML(currentLang === "en" ? "credits" : "SKS")}</span>
          </div>
          <h3>${escapeHTML(title)}</h3>
          <p class="syllabus-code">${escapeHTML(subtitle)}</p>
          <p>${escapeHTML(entry.description)}</p>
          <details>
            <summary>${escapeHTML(t("studyMaterials"))}</summary>
            <div class="syllabus-detail">
              <h4>${escapeHTML(t("topics"))}</h4>
              ${renderList(entry.topics, t("noTopics"))}
              <h4>${escapeHTML(t("references"))}</h4>
              ${renderList(entry.references, t("noReferences"))}
            </div>
          </details>
        </article>
      `;
    })
    .join("");
}

function rpsGroupLabel(doc) {
  return currentLang === "en" ? doc.groupEn || groupLabel(doc.group) : groupLabel(doc.group);
}

function renderRpsDocs() {
  if (!rpsRows) return;
  const docs = rpsDocsData?.documents || [];
  const query = normalize(rpsSearch?.value || "");
  const filtered = docs.filter((doc) => {
    const matchesFilter = activeRpsFilter === "Semua" || doc.group === activeRpsFilter;
    const haystack = [
      doc.title,
      doc.titleEn,
      doc.courseTitle,
      doc.courseTitleEn,
      doc.code,
      doc.group,
      doc.file,
      doc.folder
    ].join(" ");
    return matchesFilter && (!query || normalize(haystack).includes(query));
  });

  if (rpsCount) rpsCount.textContent = String(filtered.length);

  const groups = rpsDocsData?.groups || [];
  if (rpsSummary) {
    rpsSummary.innerHTML = groups
      .map((group) => {
        const label = currentLang === "en" ? group.labelEn || group.label : group.labelId || group.label;
        const groupName = group.id === "pilihan" ? "Pilihan" : "Wajib";
        return `
          <button class="rps-summary-card${activeRpsFilter === groupName ? " active" : ""}" type="button" data-rps-filter="${escapeHTML(groupName)}">
            <span>${escapeHTML(label)}</span>
            <strong>${escapeHTML(group.total || 0)}</strong>
            <small>${escapeHTML(t("rpsDocument"))}</small>
          </button>
        `;
      })
      .join("");
  }

  document.querySelectorAll("[data-rps-filter]").forEach((button) => {
    const filter = button.dataset.rpsFilter;
    button.classList.toggle("active", filter === activeRpsFilter);
  });

  if (!filtered.length) {
    rpsRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noRpsDocs"))}</p>`;
    return;
  }

  rpsRows.innerHTML = filtered
    .map((doc) => {
      const title = currentLang === "en" ? doc.courseTitleEn || doc.courseTitle : doc.courseTitle;
      const subtitle = currentLang === "en" && doc.courseTitleEn ? doc.courseTitle : doc.courseTitleEn || "";
      const code = doc.code || "-";
      return `
        <article class="rps-card">
          <div class="rps-card-head">
            <span class="badge">${escapeHTML(rpsGroupLabel(doc))}</span>
            <span>${escapeHTML(t("rpsDocument"))}</span>
          </div>
          <h3>${escapeHTML(title)}</h3>
          ${subtitle && subtitle !== title ? `<p class="rps-subtitle">${escapeHTML(subtitle)}</p>` : ""}
          <p>${escapeHTML(rpsDocDescription(doc))}</p>
          <div class="rps-meta">
            <span>${escapeHTML(t("rpsCourseCode"))}: ${escapeHTML(code)}</span>
            <span>${escapeHTML(t("rpsCredits"))}: ${escapeHTML(doc.credits || "-")}</span>
            <span>${escapeHTML(formatFileSize(doc.sizeKb))}</span>
          </div>
          <div class="rps-actions">
            <a href="${escapeHTML(doc.href)}" target="_blank" rel="noopener">${escapeHTML(t("openPdf"))}</a>
            <button type="button" data-rps-q="${currentLang === "en" ? `Open ${escapeHTML(doc.titleEn || doc.title)}` : `Buka ${escapeHTML(doc.titleId || doc.title)}`}">${escapeHTML(t("askChatbot"))}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderS3Site() {
  if (!s3VisionText && !s3RpsRows) return;
  const data = s3SiteData;

  if (!data) {
    if (s3MissionRows) s3MissionRows.innerHTML = "";
    if (s3ObjectiveRows) s3ObjectiveRows.innerHTML = `<p class="empty-note">${escapeHTML(t("s3NoData"))}</p>`;
    if (s3DocumentRows) s3DocumentRows.innerHTML = "";
    if (s3ProfileRows) s3ProfileRows.innerHTML = "";
    if (s3CplRows) s3CplRows.innerHTML = "";
    if (s3SurveyRows) s3SurveyRows.innerHTML = "";
    if (s3RpsRows) s3RpsRows.innerHTML = `<p class="empty-note">${escapeHTML(t("s3NoRps"))}</p>`;
    return;
  }

  if (s3StudyLoad) s3StudyLoad.textContent = data.program?.studyLoad || "54 SKS";
  if (s3RpsTotal) s3RpsTotal.textContent = String(data.rps?.total || data.rps?.documents?.length || 0);
  if (s3CplTotal) s3CplTotal.textContent = String(data.cpl?.length || 0);
  if (s3VisionText) s3VisionText.textContent = data.vision || "";

  if (s3MissionRows) {
    s3MissionRows.innerHTML = (data.missions || [])
      .map((mission) => `<li>${escapeHTML(mission)}</li>`)
      .join("");
  }

  if (s3ObjectiveCount) s3ObjectiveCount.textContent = String(data.objectives?.length || 0);
  if (s3ObjectiveRows) {
    s3ObjectiveRows.innerHTML = (data.objectives || [])
      .map((objective, index) => `
        <article class="s3-mini-row">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <p>${escapeHTML(objective)}</p>
        </article>
      `)
      .join("");
  }

  if (s3DocumentCount) s3DocumentCount.textContent = String(data.documents?.length || 0);
  if (s3DocumentRows) {
    s3DocumentRows.innerHTML = (data.documents || [])
      .map((doc) => `
        <article class="s3-document-card">
          <div>
            <strong>${escapeHTML(doc.title)}</strong>
            <p>${escapeHTML(doc.description)}</p>
            <small>${escapeHTML(doc.format || "PDF")} · ${escapeHTML(formatFileSize(doc.sizeKb))}</small>
          </div>
          <a href="${escapeHTML(doc.href)}" target="_blank" rel="noopener">${escapeHTML(t("s3OpenDocx"))}</a>
        </article>
      `)
      .join("");
  }

  if (s3ProfileRows) {
    s3ProfileRows.innerHTML = (data.graduateProfiles || [])
      .map((profile) => {
        const title = currentLang === "en" ? profile.titleEn || profile.title : profile.title;
        return `
          <article class="s3-profile-card">
            <span>${escapeHTML(profile.code)}</span>
            <h4>${escapeHTML(title)}</h4>
            <p>${escapeHTML(profile.description)}</p>
            <small>${escapeHTML(profile.competencies)}</small>
          </article>
        `;
      })
      .join("");
  }

  if (s3CplRows) {
    s3CplRows.innerHTML = (data.cpl || [])
      .map((item) => `
        <article class="s3-cpl-card">
          <div>
            <span>${escapeHTML(item.code)}</span>
            <strong>${escapeHTML(item.domain)}</strong>
          </div>
          <p>${escapeHTML(item.text)}</p>
        </article>
      `)
      .join("");
  }

  if (s3SurveyRows) {
    s3SurveyRows.innerHTML = (data.surveys || [])
      .map((survey) => {
        const title = currentLang === "en" ? survey.titleEn || survey.title : survey.title;
        const description = currentLang === "en" ? survey.descriptionEn || survey.description : survey.description;
        return `
          <article class="s3-survey-card">
            <div class="s3-survey-content">
              <span>${escapeHTML(survey.format || "HTML")} · ${escapeHTML(formatFileSize(survey.sizeKb))}</span>
              <h4>${escapeHTML(title)}</h4>
              <p>${escapeHTML(description)}</p>
              <small>${escapeHTML(survey.shortUrl || "")}</small>
            </div>
            <div class="s3-survey-actions">
              <a class="primary" href="${escapeHTML(survey.shortUrl || survey.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("s3SurveyFill"))}</a>
              <a href="${escapeHTML(survey.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("s3SurveyArchive"))}</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  renderS3RpsDocs();
}

function renderS3RpsDocs() {
  if (!s3RpsRows) return;
  const docs = s3SiteData?.rps?.documents || [];
  const query = normalize(s3RpsSearch?.value || "");
  const filtered = docs.filter((doc) => {
    const matchesFilter = activeS3RpsFilter === "Semua" || doc.group === activeS3RpsFilter;
    const haystack = [
      doc.title,
      doc.titleEn,
      doc.courseTitle,
      doc.courseTitleEn,
      doc.group,
      doc.groupEn,
      doc.description,
      doc.file
    ].join(" ");
    return matchesFilter && (!query || normalize(haystack).includes(query));
  });

  if (s3RpsCount) s3RpsCount.textContent = String(filtered.length);

  if (s3RpsSummary) {
    const allSummary = {
      label: t("s3GroupAll"),
      filter: "Semua",
      total: docs.length,
      credits: s3SiteData?.rps?.totalCredits || docs.reduce((sum, doc) => sum + Number(doc.credits || 0), 0)
    };
    const groupSummaries = (s3SiteData?.rps?.groups || []).map((group) => ({
      label: currentLang === "en" ? group.labelEn || group.label : group.label,
      filter: group.label,
      total: group.total,
      credits: group.credits
    }));
    s3RpsSummary.innerHTML = [allSummary, ...groupSummaries]
      .map((group) => `
        <button class="s3-rps-summary-card${activeS3RpsFilter === group.filter ? " active" : ""}" type="button" data-s3-rps-filter="${escapeHTML(group.filter)}">
          <span>${escapeHTML(group.label)}</span>
          <strong>${escapeHTML(group.total || 0)}</strong>
          <small>${escapeHTML(group.credits || 0)} ${escapeHTML(t("s3Credits"))}</small>
        </button>
      `)
      .join("");
  }

  if (!filtered.length) {
    s3RpsRows.innerHTML = `<p class="empty-note">${escapeHTML(t("s3NoRps"))}</p>`;
    return;
  }

  s3RpsRows.innerHTML = filtered
    .map((doc) => {
      const title = currentLang === "en" ? doc.courseTitleEn || doc.courseTitle : doc.courseTitle;
      const subtitle = currentLang === "en" && doc.courseTitleEn ? doc.courseTitle : doc.courseTitleEn || "";
      const group = currentLang === "en" ? doc.groupEn || doc.group : doc.group;
      const question = currentLang === "en"
        ? `Open doctoral RPS ${doc.courseTitleEn || doc.courseTitle}`
        : `Buka RPS S3 ${doc.courseTitle}`;
      return `
        <article class="s3-rps-card">
          <div class="s3-rps-card-head">
            <span class="badge">${escapeHTML(group)}</span>
            <span>${escapeHTML(doc.format || "PDF")}</span>
          </div>
          <h4>${escapeHTML(title)}</h4>
          ${subtitle && subtitle !== title ? `<p class="s3-rps-subtitle">${escapeHTML(subtitle)}</p>` : ""}
          <p>${escapeHTML(doc.description)}</p>
          <div class="s3-rps-meta">
            <span>${escapeHTML(doc.credits || "-")} ${escapeHTML(t("s3Credits"))}</span>
            <span>${escapeHTML(formatFileSize(doc.sizeKb))}</span>
          </div>
          <div class="rps-actions">
            <a href="${escapeHTML(doc.href)}" target="_blank" rel="noopener">${escapeHTML(t("s3OpenDocx"))}</a>
            <button type="button" data-s3-q="${escapeHTML(question)}">${escapeHTML(t("s3AskChatbot"))}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderMaterials() {
  if (!materialRows) return;
  const rows = materialsData?.materials || [];
  const query = normalize(materialSearch?.value || "");
  const filtered = rows.filter((material) => {
    const isRegressionQuiz = normalize(material.title || "").includes("analisis regresi tingkat lanjut");
    const haystack = [
      material.title,
      material.category,
      material.folder,
      material.file,
      material.summaryFile,
      material.contractFile,
      material.quizHref,
      isRegressionQuiz ? "rpubs section konsep teori regresi lanjut" : "",
      isRegressionQuiz ? "kuis quiz analisis regresi tingkat lanjut" : "",
      material.source
    ].join(" ");
    return !query || normalize(haystack).includes(query);
  });

  if (materialCount) materialCount.textContent = String(filtered.length);

  if (!filtered.length) {
    materialRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noMaterials"))}</p>`;
    return;
  }

  materialRows.innerHTML = filtered
    .map((material) => {
      const isRegressionQuiz = normalize(material.title || "").includes("analisis regresi tingkat lanjut");
      const quizHref = material.quizHref || (isRegressionQuiz
        ? "https://script.google.com/a/macros/unpad.ac.id/s/AKfycbwZ_LVa4DNCuDUEqbgiX2atREpG92OeHOZJvlFQse1boCrK0L6tVWurINa_ws1JyWhY/exec"
        : "");
      const regressionLinks = isRegressionQuiz
        ? [
            {
              className: "material-action--rpubs",
              href: "https://rpubs.com/mindra/RegresiLanjutan",
              label: t("openRpubs")
            },
            {
              className: "material-action--section",
              href: "%40Materi%20Kuliah/Materi_Analisis_Regresi_Tingkat_Lanjut/Section1_Konsep_dan_Teori_Regresi_Lanjut_Unpad.html",
              label: t("openRegressionSection")
            }
          ]
        : [];
      return `
      <article class="material-card">
        <div class="material-card-head">
          <span class="badge">${escapeHTML(groupLabel(material.category || "Materi Kuliah"))}</span>
          <span>${escapeHTML(formatFileSize(material.sizeKb))}</span>
        </div>
        <h3>${escapeHTML(material.title)}</h3>
        ${material.aiAdoption ? `<p class="material-ai-status">${escapeHTML(currentLang === "en" ? "AI-aligned · Program learning outcomes unchanged" : "Selaras AI · CPL tetap")}</p>` : ""}
        <p class="syllabus-code">${escapeHTML(material.file || t("fileHtml"))}</p>
        <p>${escapeHTML(t("folder"))}: ${escapeHTML(material.folder || material.source || "@Materi Kuliah")}</p>
        <div class="material-actions${quizHref || regressionLinks.length ? " material-actions--with-quiz" : ""}">
          <a class="material-action material-action--content" href="${escapeHTML(material.viewerHref || material.href)}" target="_blank" rel="noopener">${escapeHTML(t("openMaterial"))}</a>
          <a class="material-action material-action--summary" href="${escapeHTML(material.summaryHref)}" target="_blank" rel="noopener">${escapeHTML(t("openSummary"))}</a>
          <a class="material-action material-action--contract" href="${escapeHTML(material.contractHref)}" target="_blank" rel="noopener">${escapeHTML(t("openContract"))}</a>
          ${quizHref ? `<a class="material-action material-action--quiz" href="${escapeHTML(quizHref)}" target="_blank" rel="noopener">${escapeHTML(t("openQuiz"))}</a>` : ""}
          ${regressionLinks.map((link) => `<a class="material-action ${escapeHTML(link.className)}" href="${escapeHTML(link.href)}" target="_blank" rel="noopener">${escapeHTML(link.label)}</a>`).join("")}
        </div>
      </article>
    `;
    })
    .join("");
}

function formatTracerSummaryValue(value, suffix = "%") {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "-";
  const formatted = new Intl.NumberFormat(currentLang === "en" ? "en-US" : "id-ID", {
    maximumFractionDigits: 1
  }).format(Number(value));
  return `${formatted}${suffix}`;
}

function tracerCategoryLabel(label) {
  if (currentLang !== "en") return label;
  const translations = {
    "0 bulan": "0 months",
    ">0-3 bulan": ">0-3 months",
    ">3-6 bulan": ">3-6 months",
    ">6-12 bulan": ">6-12 months",
    ">12 bulan": ">12 months",
    "Tidak diketahui": "Unknown",
    "< Rp. 1,5 juta": "< IDR 1.5m",
    "Rp. 1,5 juta - < 2,5 juta": "IDR 1.5m - < 2.5m",
    "Rp. 2,5 juta - < 3,5 juta": "IDR 2.5m - < 3.5m",
    "Rp. 3,5 juta - < 4,5 juta": "IDR 3.5m - < 4.5m",
    ">= 4,5 juta": ">= IDR 4.5m",
    "< Rp. 3 jt": "< IDR 3m",
    "Rp. 3 jt - < 6 jt": "IDR 3m - < 6m",
    "Rp. 6 jt - < 9 jt": "IDR 6m - < 9m",
    "Rp. 9 jt - < 12 jt": "IDR 9m - < 12m",
    ">=12 jt": ">= IDR 12m"
  };
  return translations[label] || label;
}

function tracerDistributionBars(items = []) {
  if (!items.length) return `<p class="empty-note">${escapeHTML(t("tracerSummaryNoData"))}</p>`;
  return `
    <div class="tracer-summary-bars">
      ${items.map((item) => {
        const width = Math.max(0, Math.min(100, Number(item.pct) || 0));
        return `
          <div class="tracer-summary-bar-row">
            <span>${escapeHTML(tracerCategoryLabel(item.label))}</span>
            <div class="tracer-summary-bar-track" aria-hidden="true"><i style="width:${width}%"></i></div>
            <strong>${escapeHTML(formatTracerSummaryValue(item.pct))} <small>n=${escapeHTML(item.count)}</small></strong>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function tracerIncomeStack(title, items = []) {
  if (!items.length) return "";
  const segments = items.map((item, index) => {
    const width = Math.max(0, Math.min(100, Number(item.pct) || 0));
    const label = tracerCategoryLabel(item.label);
    return `<span class="tracer-income-segment tone-${(index % 5) + 1}" style="width:${width}%" title="${escapeHTML(label)}: ${escapeHTML(formatTracerSummaryValue(item.pct))}"></span>`;
  }).join("");
  const legend = items.map((item, index) => `
    <li>
      <span class="tracer-income-swatch tone-${(index % 5) + 1}" aria-hidden="true"></span>
      <span>${escapeHTML(tracerCategoryLabel(item.label))}</span>
      <strong>${escapeHTML(formatTracerSummaryValue(item.pct))}</strong>
    </li>
  `).join("");
  return `
    <div class="tracer-income-group">
      <h5>${escapeHTML(title)}</h5>
      <div class="tracer-income-stack" role="img" aria-label="${escapeHTML(title)}">${segments}</div>
      <ul class="tracer-income-legend">${legend}</ul>
    </div>
  `;
}

function renderTracerSummary() {
  if (!tracerSummaryDashboard) return;
  const rows = tracerSummaryData?.years || [];
  const primaryYears = tracerSummaryData?.primaryYears || [2024, 2025, 2026];
  const historicalYears = tracerSummaryData?.historicalYears || [2022, 2023];
  const orderedRows = [...rows].sort((a, b) => Number(a.year) - Number(b.year));
  const primary = orderedRows
    .filter((row) => primaryYears.includes(Number(row.year)))
  const historical = orderedRows
    .filter((row) => historicalYears.includes(Number(row.year)))
  const selectableYears = orderedRows;

  if (!selectableYears.length || !primary.length) {
    tracerSummaryDashboard.innerHTML = `<p class="empty-note">${escapeHTML(t("tracerSummaryNoData"))}</p>`;
    return;
  }

  if (!selectableYears.some((row) => String(row.year) === String(activeTracerSummaryYear))) {
    activeTracerSummaryYear = String(selectableYears[selectableYears.length - 1].year);
  }
  const selected = selectableYears.find((row) => String(row.year) === String(activeTracerSummaryYear)) || selectableYears[selectableYears.length - 1];
  const selectedReport = (tracerStudiesData?.reports || []).find((report) => String(report.year) === String(selected.year));
  const kpis = selected.kpis || {};
  const graduationRange = selected.graduationRange || [2022, selected.year];

  const tabs = selectableYears.map((row) => {
    const active = String(row.year) === String(selected.year);
    return `<button type="button" data-tracer-summary-year="${escapeHTML(row.year)}" class="${active ? "active" : ""}" aria-pressed="${active}">${escapeHTML(row.year)}</button>`;
  }).join("");

  const kpiCards = [
    [t("tracerSummaryResponses"), selected.responses, `${graduationRange[0]}-${graduationRange[1]}`],
    [t("tracerSummaryMeanWait"), formatTracerSummaryValue(kpis.meanWaitMonths, ""), t("tracerSummaryMonths")],
    [t("tracerSummaryUnder3"), formatTracerSummaryValue(kpis.within3MonthsPct), `n=${kpis.validWait || "-"}`],
    [t("tracerSummaryBeforeGraduate"), formatTracerSummaryValue(kpis.workingBeforeGraduationPct), `${selected.responses} ${currentLang === "en" ? "responses" : "respons"}`],
    [t("tracerSummaryIncomeUmr"), formatTracerSummaryValue(kpis.incomeAtLeastUmrPct), `${selected.responses} ${currentLang === "en" ? "responses" : "respons"}`],
    [t("tracerSummaryApplied"), formatTracerSummaryValue(kpis.appliedStatisticsPct), `${selected.responses} ${currentLang === "en" ? "responses" : "respons"}`]
  ].map(([label, value, note]) => `
    <article class="tracer-summary-kpi">
      <span>${escapeHTML(label)}</span>
      <strong>${escapeHTML(value)}</strong>
      <small>${escapeHTML(note)}</small>
    </article>
  `).join("");

  const trendIndicators = [
    [t("tracerSummaryUnder3"), "within3MonthsPct"],
    [t("tracerSummaryBeforeGraduate"), "workingBeforeGraduationPct"],
    [t("tracerSummaryIncomeUmr"), "incomeAtLeastUmrPct"],
    [t("tracerSummaryApplied"), "appliedStatisticsPct"],
    [t("tracerSummarySatisfaction"), "jobSatisfactionPct"]
  ];
  const trendRows = trendIndicators.map(([label, key]) => `
    <div class="tracer-trend-row">
      <span>${escapeHTML(label)}</span>
      <div class="tracer-trend-values">
        ${primary.map((row) => {
          const value = row.kpis?.[key];
          const width = Math.max(0, Math.min(100, Number(value) || 0));
          const active = String(row.year) === String(selected.year);
          return `
            <div class="tracer-trend-point ${active ? "is-selected" : ""}">
              <small>${escapeHTML(row.year)}</small>
              <div class="tracer-trend-track"><i style="width:${width}%"></i></div>
              <strong>${escapeHTML(formatTracerSummaryValue(value))}</strong>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `).join("");

  const qualityItems = [
    [t("tracerSummaryFieldAlignment"), kpis.fieldAlignmentPct, kpis.fieldAlignmentValid],
    [t("tracerSummaryEducationAlignment"), kpis.educationAlignmentPct, kpis.educationAlignmentValid],
    [t("tracerSummaryHelpful"), kpis.competenceHelpfulPct, kpis.competenceHelpfulValid],
    [t("tracerSummarySatisfaction"), kpis.jobSatisfactionPct, selected.responses]
  ];
  const qualityRows = qualityItems.map(([label, value, valid]) => {
    const width = Math.max(0, Math.min(100, Number(value) || 0));
    return `
      <div class="tracer-quality-row">
        <div><span>${escapeHTML(label)}</span><small>${escapeHTML(valid || 0)} ${escapeHTML(t("tracerSummaryValid"))}</small></div>
        <div class="tracer-quality-track"><i style="width:${width}%"></i></div>
        <strong>${escapeHTML(formatTracerSummaryValue(value))}</strong>
      </div>
    `;
  }).join("");

  const historicalCards = historical.map((row) => `
    <article class="tracer-history-card">
      <strong>${escapeHTML(row.year)}</strong>
      <span>${escapeHTML(row.responses)} ${currentLang === "en" ? "responses" : "respons"}</span>
      <dl>
        <div><dt>${escapeHTML(t("tracerSummaryUnder3"))}</dt><dd>${escapeHTML(formatTracerSummaryValue(row.kpis?.within3MonthsPct))}</dd></div>
        <div><dt>${escapeHTML(t("tracerSummaryBeforeGraduate"))}</dt><dd>${escapeHTML(formatTracerSummaryValue(row.kpis?.workingBeforeGraduationPct))}</dd></div>
      </dl>
    </article>
  `).join("");

  const methodology = tracerSummaryData?.methodology || {};
  const references = (methodology.references || []).map((reference) => `
    <a href="${escapeHTML(reference.url)}" target="_blank" rel="noopener">${escapeHTML(reference.title)}</a>
  `).join("");

  tracerSummaryDashboard.innerHTML = `
    <div class="tracer-summary-head">
      <div>
        <span class="tracer-summary-badge">${escapeHTML(t("tracerSummaryBadge"))}</span>
        <h4>${escapeHTML(t("tracerSummaryTitle"))}</h4>
        <p>${escapeHTML(t("tracerSummaryText"))}</p>
      </div>
      <div class="tracer-summary-year-tabs" role="group" aria-label="${escapeHTML(t("tracerSummaryCumulative"))}">${tabs}</div>
    </div>
    <div class="tracer-summary-context">
      <span>${escapeHTML(t("tracerSummaryCumulative"))}: <strong>${escapeHTML(graduationRange[0])}-${escapeHTML(graduationRange[1])}</strong></span>
      ${selectedReport ? `<a href="${escapeHTML(selectedReport.href)}" target="_blank" rel="noopener">${escapeHTML(t("tracerSummaryOpenReport"))}</a>` : ""}
    </div>
    <div class="tracer-summary-kpis">${kpiCards}</div>
    <div class="tracer-summary-grid">
      <article class="tracer-summary-panel tracer-summary-panel-wide">
        <header><h5>${escapeHTML(t("tracerSummaryTrendTitle"))}</h5><p>${escapeHTML(t("tracerSummaryTrendText"))}</p></header>
        <div class="tracer-trend-chart">${trendRows}</div>
      </article>
      <article class="tracer-summary-panel">
        <header><h5>${escapeHTML(t("tracerSummaryWaitTitle"))}</h5><p>${escapeHTML(t("tracerSummaryWaitText"))}</p></header>
        ${tracerDistributionBars(selected.distributions?.wait || [])}
      </article>
      <article class="tracer-summary-panel tracer-summary-panel-wide">
        <header><h5>${escapeHTML(t("tracerSummaryIncomeTitle"))}</h5><p>${escapeHTML(t("tracerSummaryIncomeText"))}</p></header>
        <div class="tracer-income-comparison">
          ${tracerIncomeStack(t("tracerSummaryFirstIncome"), selected.distributions?.firstIncome || [])}
          ${tracerIncomeStack(t("tracerSummaryCurrentIncome"), selected.distributions?.currentIncome || [])}
        </div>
      </article>
      <article class="tracer-summary-panel">
        <header><h5>${escapeHTML(t("tracerSummaryQualityTitle"))}</h5></header>
        <div class="tracer-quality-list">${qualityRows}</div>
      </article>
    </div>
    <div class="tracer-history-block">
      <div><h5>${escapeHTML(t("tracerSummaryHistoricalTitle"))}</h5><p>${escapeHTML(t("tracerSummaryHistoricalText"))}</p></div>
      <div class="tracer-history-cards">${historicalCards}</div>
    </div>
    <div class="tracer-summary-sources">
      <p>${escapeHTML(currentLang === "en" ? methodology.primaryNoteEn : methodology.primaryNoteId)}</p>
      <span>${escapeHTML(t("tracerSummaryReference"))}: ${references}</span>
    </div>
  `;
}

function renderTracerStudies() {
  if (!tracerStudyRows) return;
  const reports = [...(tracerStudiesData?.reports || [])]
    .sort((a, b) => Number(a.year) - Number(b.year));

  if (tracerStudyCount) tracerStudyCount.textContent = String(reports.length);

  if (!reports.length) {
    tracerStudyRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noTracer"))}</p>`;
    return;
  }

  tracerStudyRows.innerHTML = reports
    .map((report) => {
      const title = currentLang === "en" ? `Tracer Study ${report.year}` : report.title;
      return `
        <article class="tracer-card">
          <span class="badge">${escapeHTML(currentLang === "en" ? "Tracer Study Report" : (report.reportTitle || report.title))}</span>
          <div class="tracer-year">${escapeHTML(report.year)}</div>
          <h3>${escapeHTML(title)}</h3>
          <p>${escapeHTML(report.summary)}</p>
          <dl class="tracer-metrics">
            <div>
              <dt>${escapeHTML(t("responses"))}</dt>
              <dd>${escapeHTML(report.metrics?.responses || "-")}</dd>
            </div>
            <div>
              <dt>${escapeHTML(t("medianWait"))}</dt>
              <dd>${escapeHTML(report.metrics?.medianWait || "-")}</dd>
            </div>
            <div>
              <dt>${escapeHTML(t("under3Months"))}</dt>
              <dd>${escapeHTML(report.metrics?.firstJobUnder3Months || "-")}</dd>
            </div>
            <div>
              <dt>${escapeHTML(t("beforeGraduation"))}</dt>
              <dd>${escapeHTML(report.metrics?.workingBeforeGraduation || "-")}</dd>
            </div>
          </dl>
          <div class="tracer-actions">
            <a href="${escapeHTML(report.href)}" target="_blank" rel="noopener">${escapeHTML(t("openReport"))}</a>
            <button type="button" data-tracer-q="${currentLang === "en" ? `What is in the ${escapeHTML(title)}?` : `Apa isi ${escapeHTML(report.title)}?`}">${escapeHTML(t("askChatbot"))}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderGraduateUserSatisfaction() {
  if (!graduateUserRows) return;
  const reports = graduateUserSatisfactionData?.reports || [];

  if (graduateUserCount) graduateUserCount.textContent = String(reports.length);

  if (!reports.length) {
    graduateUserRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noGraduateUserReports"))}</p>`;
    return;
  }

  graduateUserRows.innerHTML = reports
    .map((report) => {
      const title = graduateUserReportTitle(report);
      const question = currentLang === "en"
        ? `What is in ${title}?`
        : `Apa isi ${title}?`;
      return `
        <article class="tracer-card user-satisfaction-card">
          <span class="badge">${escapeHTML(graduateUserReportLevel(report))}</span>
          <div class="tracer-year">${escapeHTML(report.year)}</div>
          <h3>${escapeHTML(title)}</h3>
          <p>${escapeHTML(graduateUserReportDescription(report))}</p>
          <dl class="tracer-metrics">
            <div>
              <dt>${escapeHTML(t("graduateUserLevel"))}</dt>
              <dd>${escapeHTML(graduateUserReportLevel(report))}</dd>
            </div>
            <div>
              <dt>${escapeHTML(t("graduateUserFormat"))}</dt>
              <dd>${escapeHTML(report.format || "PDF")}</dd>
            </div>
            <div>
              <dt>${escapeHTML(t("graduateUserPages"))}</dt>
              <dd>${escapeHTML(report.pages || "-")}</dd>
            </div>
          </dl>
          <div class="tracer-actions">
            <a href="${escapeHTML(report.href)}" target="_blank" rel="noopener">${escapeHTML(t("graduateUserOpen"))}</a>
            <button type="button" data-user-satisfaction-q="${escapeHTML(question)}">${escapeHTML(t("graduateUserAskDocument"))}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function specialMomentCohortTitle(cohort) {
  return currentLang === "en" ? cohort.titleEn || cohort.title : cohort.titleId || cohort.title;
}

function specialMomentPhotoTitle(photo) {
  return currentLang === "en" ? photo.titleEn || photo.title : photo.titleId || photo.title;
}

function renderSpecialMoments() {
  if (!specialMomentRows) return;
  const cohorts = specialMomentsData?.cohorts || [];

  if (specialMomentTotal) specialMomentTotal.textContent = String(specialMomentsData?.totalPhotos || 0);

  if (!cohorts.length) {
    if (specialMomentSummary) specialMomentSummary.innerHTML = "";
    if (specialMomentTabs) specialMomentTabs.innerHTML = "";
    if (specialMomentCount) specialMomentCount.textContent = "0";
    specialMomentRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noSpecialMoments"))}</p>`;
    return;
  }

  if (!activeSpecialMomentYear || !cohorts.some((cohort) => cohort.year === activeSpecialMomentYear)) {
    activeSpecialMomentYear = cohorts[cohorts.length - 1]?.year || cohorts[0].year;
  }

  if (specialMomentSummary) {
    specialMomentSummary.innerHTML = cohorts
      .map((cohort) => `
        <button class="special-moment-cohort${cohort.year === activeSpecialMomentYear ? " active" : ""}" type="button" data-special-year="${escapeHTML(cohort.year)}">
          ${cohort.cover ? `<img src="${escapeHTML(cohort.cover)}" alt="" loading="lazy" />` : ""}
          <span class="special-moment-cohort-copy">
            <span>${escapeHTML(t("specialMomentCohort"))}</span>
            <strong>${escapeHTML(cohort.year)}</strong>
            <small>${escapeHTML(cohort.total)} ${escapeHTML(t("specialMomentPhotos"))}</small>
          </span>
        </button>
      `)
      .join("");
  }

  if (specialMomentTabs) {
    specialMomentTabs.innerHTML = cohorts
      .map((cohort) => `
        <button class="${cohort.year === activeSpecialMomentYear ? "active" : ""}" type="button" data-special-year="${escapeHTML(cohort.year)}" role="tab" aria-selected="${cohort.year === activeSpecialMomentYear ? "true" : "false"}">
          ${escapeHTML(currentLang === "en" ? `Cohort ${cohort.year}` : `Angkatan ${cohort.year}`)}
        </button>
      `)
      .join("");
  }

  const activeCohort = cohorts.find((cohort) => cohort.year === activeSpecialMomentYear) || cohorts[0];
  const photos = activeCohort?.photos || [];
  if (specialMomentCount) specialMomentCount.textContent = String(photos.length);

  specialMomentRows.innerHTML = photos
    .map((photo, index) => `
      <article class="special-moment-card">
        <a href="${escapeHTML(photo.href)}" target="_blank" rel="noopener" aria-label="${escapeHTML(t("specialMomentOpen"))}: ${escapeHTML(specialMomentPhotoTitle(photo))}">
          <img src="${escapeHTML(photo.href)}" alt="${escapeHTML(specialMomentPhotoTitle(photo))}" loading="lazy" decoding="async" />
          <span class="special-moment-caption">
            <span>${escapeHTML(currentLang === "en" ? activeCohort.cohortEn || `Cohort ${activeCohort.year}` : activeCohort.titleId || activeCohort.title)}</span>
            <strong>${escapeHTML(index + 1)}</strong>
          </span>
        </a>
      </article>
    `)
    .join("");
}

function formatVideoDuration(seconds) {
  const totalSeconds = Math.max(0, Math.round(Number(seconds || 0)));
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function renderTestimonials() {
  if (!testimonialRows) return;
  const videos = testimonialsData?.videos || [];

  if (testimonialTotal) testimonialTotal.textContent = String(videos.length);

  if (!videos.length) {
    testimonialRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noTestimonials"))}</p>`;
    return;
  }

  testimonialRows.innerHTML = videos
    .map((video) => {
      const title = currentLang === "en" ? video.titleEn || video.titleId : video.titleId || video.titleEn;
      const description = currentLang === "en"
        ? video.descriptionEn || video.descriptionId
        : video.descriptionId || video.descriptionEn;
      const resolution = video.width && video.height ? `${video.width} × ${video.height}` : video.format || "MP4";
      return `
        <article class="testimonial-card ${escapeHTML(video.orientation || "landscape")}">
          <div class="testimonial-media">
            <video controls playsinline preload="none" poster="${escapeHTML(video.poster || "")}" aria-label="${escapeHTML(t("testimonialPlay"))}: ${escapeHTML(title)}">
              <source src="${escapeHTML(video.href)}" type="${escapeHTML(video.mimeType || "video/mp4")}" />
              ${escapeHTML(t("testimonialUnsupported"))}
            </video>
          </div>
          <div class="testimonial-copy">
            <div class="testimonial-meta">
              <span>${escapeHTML(t("testimonialBadge"))}</span>
              <small>${escapeHTML(formatVideoDuration(video.durationSeconds))} · ${escapeHTML(resolution)} · ${escapeHTML(formatFileSize(video.sizeKb))}</small>
            </div>
            <h3>${escapeHTML(title)}</h3>
            <p>${escapeHTML(description)}</p>
          </div>
        </article>
      `;
    })
    .join("");

  const players = [...testimonialRows.querySelectorAll("video")];
  players.forEach((player) => {
    player.addEventListener("play", () => {
      players.forEach((otherPlayer) => {
        if (otherPlayer !== player && !otherPlayer.paused) otherPlayer.pause();
      });
    });
  });
}

function renderCurriculumDocs() {
  if (!curriculumDocRows) return;
  const docs = (curriculumDocsData?.documents || []).filter((doc) => !doc.hideFromArchive);

  if (curriculumDocCount) curriculumDocCount.textContent = String(docs.length);

  if (!docs.length) {
    curriculumDocRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noCurriculumDocs"))}</p>`;
    return;
  }

  curriculumDocRows.innerHTML = docs
    .map((doc) => {
      const title = curriculumDocTitle(doc);
      return `
        <article class="curriculum-doc-card">
          <span class="badge">${escapeHTML(t("curriculumDocArchive"))}</span>
          <div class="curriculum-doc-period">${escapeHTML(doc.period)}</div>
          <h3>${escapeHTML(title)}</h3>
          <p>${escapeHTML(curriculumDocDescription(doc))}</p>
          <div class="curriculum-doc-meta">
            <span>${escapeHTML(t("curriculumDocPeriod"))}: ${escapeHTML(doc.period)}</span>
            <span>${escapeHTML(formatFileSize(doc.sizeKb))}</span>
          </div>
          <div class="curriculum-doc-actions">
            <a href="${escapeHTML(doc.href)}" target="_blank" rel="noopener">${escapeHTML(t("openPdf"))}</a>
            ${doc.htmlHref ? `<a class="secondary-link" href="${escapeHTML(doc.htmlHref)}" target="_blank" rel="noopener">${escapeHTML(t("openWebVersion"))}</a>` : ""}
            <button type="button" data-curriculum-doc-q="${currentLang === "en" ? `Open ${escapeHTML(title)}` : `Buka dokumen ${escapeHTML(title)}`}">${escapeHTML(t("askChatbot"))}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderLamsamaReports() {
  if (!lamsamaRows) return;
  const reports = lamsamaReportsData?.reports || [];

  if (lamsamaCount) lamsamaCount.textContent = String(reports.length);

  if (!reports.length) {
    lamsamaRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noLamsamaReports"))}</p>`;
    return;
  }

  lamsamaRows.innerHTML = reports
    .map((report) => {
      const title = lamsamaReportTitle(report);
      const question = currentLang === "en"
        ? `Explain ${title}`
        : `Jelaskan ${title}`;
      return `
        <article class="lamsama-card ${escapeHTML(report.type || "")}">
          <div class="lamsama-card-head">
            <span class="badge">${escapeHTML(lamsamaReportBadge(report))}</span>
            <small>${escapeHTML(report.pages || "-")} ${escapeHTML(t("pages"))}</small>
          </div>
          <div class="lamsama-year">
            <span>${escapeHTML(lamsamaReportPeriodLabel(report))}</span>
            <strong>${escapeHTML(report.year)}</strong>
          </div>
          <h3>${escapeHTML(title)}</h3>
          <p>${escapeHTML(lamsamaReportDescription(report))}</p>
          <div class="lamsama-card-meta">
            <span>${escapeHTML(lamsamaReportSequenceLabel(report))}</span>
            <span>${escapeHTML(report.format || "PDF")} · ${escapeHTML(formatFileSize(report.sizeKb))}</span>
          </div>
          <div class="lamsama-card-actions">
            <a href="${escapeHTML(report.href)}" target="_blank" rel="noopener">${escapeHTML(t("lamsamaOpen"))}</a>
            <button type="button" data-lamsama-q="${escapeHTML(question)}">${escapeHTML(t("lamsamaAskDocument"))}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPkmReports() {
  if (!pkmRows) return;
  const reports = pkmReportsData?.reports || [];

  if (pkmReportCount) pkmReportCount.textContent = String(reports.length);

  if (!reports.length) {
    pkmRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noPkmReports"))}</p>`;
    return;
  }

  pkmRows.innerHTML = reports
    .map((report) => {
      const title = pkmReportTitle(report);
      const question = currentLang === "en"
        ? `Explain ${title}`
        : `Jelaskan ${title}`;
      return `
        <article class="pkm-card">
          <div class="pkm-card-head">
            <span class="badge">${escapeHTML(t("pkmArchive"))}</span>
            <small>${escapeHTML(report.pages || "-")} ${escapeHTML(t("pages"))}</small>
          </div>
          <div class="pkm-period">
            <span>${escapeHTML(t("pkmPeriodLabel"))}</span>
            <strong>${escapeHTML(pkmReportPeriod(report))}</strong>
          </div>
          <h3>${escapeHTML(title)}</h3>
          <p>${escapeHTML(pkmReportDescription(report))}</p>
          <div class="pkm-focus">
            <span>${escapeHTML(t("pkmFocusCardLabel"))}</span>
            <strong>${escapeHTML(pkmReportFocus(report))}</strong>
          </div>
          <div class="pkm-card-meta">
            <span>${escapeHTML(report.format || "PDF")}</span>
            <span>${escapeHTML(formatFileSize(report.sizeKb))}</span>
          </div>
          <div class="pkm-card-actions">
            <a href="${escapeHTML(report.href)}" target="_blank" rel="noopener">${escapeHTML(t("pkmOpen"))}</a>
            <button type="button" data-pkm-q="${escapeHTML(question)}">${escapeHTML(t("pkmAskDocument"))}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderResearchGrants() {
  if (!grantRows) return;
  const grants = researchGrantsData?.grants || [];
  const query = normalize(grantSearch?.value || "");
  const visible = grants.filter((grant) => {
    const matchesYear = activeGrantYear === "all" || String(grant.year) === activeGrantYear;
    const searchable = normalize([
      grant.id,
      grant.year,
      grant.researcher,
      grant.title,
      grant.scheme,
      grant.contractNumber,
      grant.fundingSource
    ].join(" "));
    return matchesYear && (!query || searchable.includes(query));
  });
  const visibleFunding = visible.reduce((total, grant) => total + (Number(grant.amount) || 0), 0);

  if (grantTotalCount) grantTotalCount.textContent = String(researchGrantsData?.total || grants.length);
  if (grantTotalAmount) grantTotalAmount.textContent = formatGrantAmount(researchGrantsData?.totalAmount || 0, true);
  if (grantLinkedCount) grantLinkedCount.textContent = String(researchGrantsData?.linkedDocuments || 0);
  if (grantVisibleCount) grantVisibleCount.textContent = String(visible.length);
  if (grantVisibleAmount) grantVisibleAmount.textContent = formatGrantAmount(visibleFunding);

  if (grantYearTabs) {
    const years = Object.entries(researchGrantsData?.years || {})
      .sort((left, right) => Number(right[0]) - Number(left[0]));
    grantYearTabs.innerHTML = [
      `<button class="${activeGrantYear === "all" ? "active" : ""}" type="button" data-grant-year="all" aria-pressed="${String(activeGrantYear === "all")}">
        <span>${escapeHTML(t("grantAllYears"))}</span>
        <small>${escapeHTML(researchGrantsData?.total || grants.length)}</small>
      </button>`,
      ...years.map(([year, summary]) => `
        <button class="${activeGrantYear === year ? "active" : ""}" type="button" data-grant-year="${escapeHTML(year)}" aria-pressed="${String(activeGrantYear === year)}">
          <span>${escapeHTML(year)}</span>
          <small>${escapeHTML(summary.count)}</small>
        </button>
      `)
    ].join("");
  }

  if (!visible.length) {
    grantRows.innerHTML = `<p class="empty-note">${escapeHTML(t("grantNoResults"))}</p>`;
    return;
  }

  grantRows.innerHTML = visible.map((grant) => {
    const scheme = grant.scheme || t("grantNotListed");
    const fundingSource = grant.fundingSource || t("grantNotListed");
    const contractNumber = grant.contractNumber || t("grantNotListed");
    const documentAction = grant.documentAvailable
      ? `<button class="restricted-document-button" type="button" data-admin-document data-admin-document-type="grant" data-admin-document-name="${escapeHTML(`${grant.id} - ${grant.title}`)}"><span>${escapeHTML(t("grantOpenDocument"))}</span><span aria-hidden="true">&#128274;</span></button>`
      : `<span class="research-grant-unavailable">${escapeHTML(t("grantDocumentUnavailable"))}</span>`;
    return `
      <article class="research-grant-card">
        <div class="research-grant-card-head">
          <span>${escapeHTML(grant.id)}</span>
          <strong>${escapeHTML(grant.year)}</strong>
        </div>
        <div class="research-grant-researcher">
          <span>${escapeHTML(t("grantResearcherLabel"))}</span>
          <h3>${escapeHTML(grant.researcher)}</h3>
        </div>
        <p class="research-grant-card-title">${escapeHTML(grant.title)}</p>
        <div class="research-grant-scheme">
          <span>${escapeHTML(t("grantSchemeLabel"))}</span>
          <strong>${escapeHTML(scheme)}</strong>
        </div>
        <dl class="research-grant-meta">
          <div>
            <dt>${escapeHTML(t("grantFundingSourceLabel"))}</dt>
            <dd>${escapeHTML(fundingSource)}</dd>
          </div>
          <div>
            <dt>${escapeHTML(t("grantContractLabel"))}</dt>
            <dd>${escapeHTML(contractNumber)}</dd>
          </div>
        </dl>
        <div class="research-grant-card-foot">
          <div>
            <span>${escapeHTML(t("grantAmountLabel"))}</span>
            <strong>${escapeHTML(grant.amount > 0 ? formatGrantAmount(grant.amount) : t("grantNotListed"))}</strong>
          </div>
          ${documentAction}
        </div>
      </article>
    `;
  }).join("");
}

function renderFacultyPublications() {
  if (window.renderPublicationDashboard) return window.renderPublicationDashboard(facultyPublicationsData, {year: activePublicationYear, view: activePublicationView, lang: currentLang});
  if (!publicationRows) return;
  const data = facultyPublicationsData || {};
  const publications = [...(data.publications || [])]
    .sort((left, right) => right.year - left.year || left.id - right.id);
  const faculty = data.faculty || [];
  const query = normalize(publicationSearch?.value || "");

  if (publicationTotalCount) publicationTotalCount.textContent = String(data.totals?.publications || publications.length);
  if (publicationFacultyCount) publicationFacultyCount.textContent = String(data.totals?.lecturers || faculty.length);
  if (publicationPeriod) publicationPeriod.textContent = data.period?.length ? `${data.period[0]}–${data.period[1]}` : "-";

  if (publicationSheetSummary) {
    publicationSheetSummary.innerHTML = (data.sheetSummaries || []).map((summary) => `
      <article class="faculty-publication-sheet-card ${escapeHTML(summary.id)}">
        <span>${escapeHTML(t("publicationSheetLabel"))} · ${escapeHTML(summary.sheet)}</span>
        <div>
          <strong>${escapeHTML(summary.value)}</strong>
          <small>${escapeHTML(currentLang === "en" ? summary.unitEn : summary.unitId)}</small>
        </div>
        <h4>${escapeHTML(currentLang === "en" ? summary.titleEn : summary.titleId)}</h4>
        <p>${escapeHTML(currentLang === "en" ? summary.descriptionEn : summary.descriptionId)}</p>
      </article>
    `).join("");
  }

  if (publicationYearSummary) {
    const years = data.years || [];
    const maxYearCount = Math.max(...years.map((item) => item.count), 1);
    publicationYearSummary.innerHTML = years.map((item) => `
      <div class="faculty-publication-year-row">
        <span>${escapeHTML(item.year)}</span>
        <div><i style="width:${escapeHTML(Math.round((item.count / maxYearCount) * 100))}%"></i></div>
        <strong>${escapeHTML(item.count)}</strong>
      </div>
    `).join("");
  }

  if (publicationIndexSummary) {
    const indexSources = data.indexSources || [];
    const total = indexSources.reduce((sum, item) => sum + item.count, 0) || 1;
    publicationIndexSummary.innerHTML = `
      <div class="faculty-publication-index-track" aria-hidden="true">
        ${indexSources.map((item, index) => `<i class="source-${index + 1}" style="width:${escapeHTML((item.count / total) * 100)}%"></i>`).join("")}
      </div>
      <div class="faculty-publication-index-legend">
        ${indexSources.map((item, index) => `
          <div><i class="source-${index + 1}"></i><span>${escapeHTML(item.name)}</span><strong>${escapeHTML(item.count)}</strong></div>
        `).join("")}
      </div>
    `;
  }

  if (publicationCategorySummary) {
    publicationCategorySummary.innerHTML = (data.categories || []).map((item) => `
      <span><b>${escapeHTML(item.count)}</b>${escapeHTML(item.name)}</span>
    `).join("");
  }

  document.querySelectorAll("[data-publication-view]").forEach((button) => {
    const isActive = button.dataset.publicationView === activePublicationView;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (publicationYearTabs) {
    const years = [...(data.years || [])].sort((left, right) => right.year - left.year);
    publicationYearTabs.innerHTML = [
      `<button class="${activePublicationYear === "all" ? "active" : ""}" type="button" data-publication-year="all" aria-pressed="${String(activePublicationYear === "all")}">${escapeHTML(t("publicationAllYears"))}</button>`,
      ...years.map((item) => `<button class="${activePublicationYear === String(item.year) ? "active" : ""}" type="button" data-publication-year="${escapeHTML(item.year)}" aria-pressed="${String(activePublicationYear === String(item.year))}">${escapeHTML(item.year)} <small>${escapeHTML(item.count)}</small></button>`)
    ].join("");
  }

  if (activePublicationView === "faculty") {
    const visibleFaculty = faculty.filter((person) => {
      const matchesYear = activePublicationYear === "all" || Number(person.byYear?.[activePublicationYear] || 0) > 0;
      const searchable = normalize([
        person.name,
        person.sintaId,
        person.scopusId,
        person.googleScholarId,
        person.wosId
      ].join(" "));
      return matchesYear && (!query || searchable.includes(query));
    });
    if (publicationVisibleCount) publicationVisibleCount.textContent = String(visibleFaculty.length);
    if (publicationVisibleLabel) {
      publicationVisibleLabel.dataset.i18n = "publicationFacultyShown";
      publicationVisibleLabel.textContent = t("publicationFacultyShown");
    }
    if (!visibleFaculty.length) {
      publicationRows.innerHTML = `<p class="empty-note">${escapeHTML(t("publicationNoFaculty"))}</p>`;
      return;
    }
    publicationRows.innerHTML = visibleFaculty.map((person) => {
      const maxYear = Math.max(...Object.values(person.byYear || {}).map(Number), 1);
      return `
        <article class="faculty-profile-card">
          <div class="faculty-profile-head">
            <span>${escapeHTML(t("publicationSintaIdLabel"))} ${escapeHTML(person.sintaId)}</span>
            <strong>${escapeHTML(person.education)}</strong>
          </div>
          <h3>${escapeHTML(person.name)}</h3>
          <div class="faculty-profile-metrics">
            <div><span>${escapeHTML(t("publicationCapturedLabel"))}</span><strong>${escapeHTML(person.publicationsCaptured)}</strong></div>
            <div><span>${escapeHTML(t("publicationSintaScoreLabel"))}</span><strong>${escapeHTML(person.sintaScore3Yr)}</strong></div>
            <div><span>${escapeHTML(t("publicationHIndexLabel"))}</span><strong>${escapeHTML(person.hIndexScopus)}</strong></div>
          </div>
          <div class="faculty-profile-years">
            ${Object.entries(person.byYear || {}).map(([year, count]) => `
              <div><span>${escapeHTML(year)}</span><i><b style="width:${escapeHTML(Math.round((Number(count) / maxYear) * 100))}%"></b></i><strong>${escapeHTML(count)}</strong></div>
            `).join("")}
          </div>
          <div class="faculty-profile-ids">
            <span>${escapeHTML(t("publicationScopusIdLabel"))}</span>
            <strong>${escapeHTML(person.scopusId)}</strong>
          </div>
          <a href="${escapeHTML(person.sintaProfile)}" target="_blank" rel="noopener"><span>${escapeHTML(t("publicationOpenSinta"))}</span><span aria-hidden="true">&#8599;</span></a>
        </article>
      `;
    }).join("");
    return;
  }

  const visiblePublications = publications.filter((publication) => {
    const matchesYear = activePublicationYear === "all" || String(publication.year) === activePublicationYear;
    const searchable = normalize([
      publication.title,
      publication.lecturer,
      publication.venue,
      publication.category,
      publication.indexSource,
      publication.sintaId,
      publication.scopusId
    ].join(" "));
    return matchesYear && (!query || searchable.includes(query));
  });
  if (publicationVisibleCount) publicationVisibleCount.textContent = String(visiblePublications.length);
  if (publicationVisibleLabel) {
    publicationVisibleLabel.dataset.i18n = "publicationRecordsShown";
    publicationVisibleLabel.textContent = t("publicationRecordsShown");
  }
  if (!visiblePublications.length) {
    publicationRows.innerHTML = `<p class="empty-note">${escapeHTML(t("publicationNoRecords"))}</p>`;
    return;
  }
  publicationRows.innerHTML = visiblePublications.map((publication) => {
    const categoryClass = publication.category.startsWith("Scopus")
      ? "scopus"
      : publication.category.startsWith("Sinta") ? "sinta" : "other";
    return `
      <article class="faculty-publication-card ${categoryClass}">
        <div class="faculty-publication-card-head">
          <span>${escapeHTML(publication.category)}</span>
          <strong>${escapeHTML(publication.year)}</strong>
        </div>
        <div class="faculty-publication-author">
          <span>${escapeHTML(t("publicationLecturerLabel"))}</span>
          <strong>${escapeHTML(publication.lecturer)}</strong>
        </div>
        <h3>${escapeHTML(publication.title)}</h3>
        <div class="faculty-publication-venue">
          <span>${escapeHTML(t("publicationVenueLabel"))}</span>
          <strong>${escapeHTML(publication.venue)}</strong>
        </div>
        <div class="faculty-publication-card-metrics">
          <div><span>${escapeHTML(t("publicationIndexSourceLabel"))}</span><strong>${escapeHTML(publication.indexSource)}</strong></div>
          <div><span>${escapeHTML(t("publicationSintaScoreLabel"))}</span><strong>${escapeHTML(publication.sintaScore3Yr)}</strong></div>
          <div><span>${escapeHTML(t("publicationHIndexLabel"))}</span><strong>${escapeHTML(publication.hIndexScopus)}</strong></div>
        </div>
        <a href="${escapeHTML(publication.href)}" target="_blank" rel="noopener"><span>${escapeHTML(t("publicationOpenSinta"))}</span><span aria-hidden="true">&#8599;</span></a>
      </article>
    `;
  }).join("");
}

function renderPksMoa() {
  if (!pksMoaRows) return;
  const agreements = pksMoaData?.agreements || [];
  const query = normalize(pksMoaSearch?.value || "");
  const visible = agreements.filter((agreement) => {
    const matchesType = activePksMoaFilter === "Semua" || agreement.type === activePksMoaFilter;
    const searchable = normalize([
      agreement.type,
      agreement.year,
      agreement.scope,
      agreement.number,
      agreement.titleId,
      agreement.titleEn,
      agreement.collaborator,
      agreement.documentLabel,
      ...(agreement.summaryId || []),
      ...(agreement.summaryEn || [])
    ].join(" "));
    return matchesType && (!query || searchable.includes(query));
  });

  if (pksMoaTotalCount) pksMoaTotalCount.textContent = String(pksMoaData?.total || agreements.length);
  if (pksMoaNationalCount) pksMoaNationalCount.textContent = String(pksMoaData?.national || 0);
  if (pksMoaInternationalCount) pksMoaInternationalCount.textContent = String(pksMoaData?.international || 0);
  if (pksMoaVisibleCount) pksMoaVisibleCount.textContent = String(visible.length);

  document.querySelectorAll("[data-pks-moa-filter]").forEach((button) => {
    const isActive = button.dataset.pksMoaFilter === activePksMoaFilter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (!visible.length) {
    pksMoaRows.innerHTML = `<p class="empty-note">${escapeHTML(t("pksMoaNoResults"))}</p>`;
    return;
  }

  pksMoaRows.innerHTML = visible.map((agreement) => {
    const title = currentLang === "en" ? agreement.titleEn : agreement.titleId;
    const scope = currentLang === "en"
      ? (agreement.scope === "Internasional" ? t("pksMoaInternational") : t("pksMoaNational"))
      : agreement.scope;
    const typeClass = String(agreement.type || "").toLowerCase();
    return `
      <article class="pks-moa-card ${escapeHTML(typeClass)}" data-agreement-id="${escapeHTML(agreement.id)}">
        <div class="pks-moa-card-head">
          <span class="pks-moa-type">${escapeHTML(agreement.type)}</span>
          <span class="pks-moa-scope">${escapeHTML(scope)}</span>
          <strong>${escapeHTML(agreement.year)}</strong>
        </div>
        <div class="pks-moa-partner">
          <span data-i18n="pksMoaPartner">${escapeHTML(t("pksMoaPartner"))}</span>
          <h3>${escapeHTML(agreement.collaborator)}</h3>
        </div>
        <p class="pks-moa-title">${escapeHTML(title)}</p>
        <div class="pks-moa-number">${escapeHTML(agreement.number)}</div>
        ${(agreement.summaryId || []).length ? `<div class="pks-public-summary"><h4>${currentLang === "en" ? "Partnership summary" : "Ringkasan kerja sama"}</h4>${(currentLang === "en" ? agreement.summaryEn || agreement.summaryId : agreement.summaryId).map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("")}</div>` : ""}
        <div class="pks-moa-document">
          <span data-i18n="pksMoaDocument">${escapeHTML(t("pksMoaDocument"))}</span>
          <strong>${escapeHTML(agreement.documentLabel)}</strong>
        </div>
        ${agreement.accessRole === "kaprodi" ? `<p class="pks-kaprodi-notice"><strong>${currentLang === "en" ? "Full document: program head only" : "Dokumen lengkap khusus kaprodi"}</strong><span>${currentLang === "en" ? "Only this summary is published. The original file is not available for public download." : "Website hanya menampilkan ringkasan. Berkas asli tidak tersedia untuk unduhan publik."}</span></p>` : `<button class="pks-moa-open restricted-document-button" type="button" data-admin-document data-admin-document-type="pks" data-admin-document-name="${escapeHTML(agreement.documentLabel)}">
          <span>${escapeHTML(t("pksMoaOpen"))}</span>
          <span aria-hidden="true">&#128274;</span>
        </button>`}
      </article>
    `;
  }).join("");
}

function openAdminAccessDialog(documentName = "-") {
  if (!adminAccessDialog) return;
  const requestedDocument = String(documentName || "-").trim() || "-";
  if (adminAccessDocumentName) adminAccessDocumentName.textContent = requestedDocument;
  if (adminAccessEmail) {
    const subject = currentLang === "en"
      ? `Document access request: ${requestedDocument}`
      : `Permohonan akses dokumen: ${requestedDocument}`;
    adminAccessEmail.href = `mailto:mindra@unpad.ac.id?subject=${encodeURIComponent(subject)}`;
  }
  if (typeof adminAccessDialog.showModal === "function") {
    adminAccessDialog.showModal();
  } else {
    adminAccessDialog.setAttribute("open", "");
  }
}

function closeAdminAccessDialog() {
  if (!adminAccessDialog) return;
  if (typeof adminAccessDialog.close === "function") {
    adminAccessDialog.close();
  } else {
    adminAccessDialog.removeAttribute("open");
  }
}

function renderScholarships() {
  if (!scholarshipRows) return;
  const scholarships = scholarshipsData?.scholarships || [];

  if (scholarshipCount) scholarshipCount.textContent = String(scholarships.length);

  if (!scholarships.length) {
    scholarshipRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noScholarships"))}</p>`;
    return;
  }

  scholarshipRows.innerHTML = scholarships
    .map((item) => {
      const title = scholarshipTitle(item);
      const question = currentLang === "en"
        ? `Explain the ${title} opportunity and provide its official link`
        : `Jelaskan peluang ${title} dan berikan tautan resminya`;
      return `
        <article class="scholarship-card">
          <a class="scholarship-media" href="${escapeHTML(item.url)}" target="_blank" rel="noopener" aria-label="${escapeHTML(t("scholarshipOfficial"))}: ${escapeHTML(title)}">
            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(title)}" loading="lazy" decoding="async" />
            <span>${escapeHTML(t("scholarshipOfficialSite"))}</span>
          </a>
          <div class="scholarship-card-copy">
            <span class="badge">${escapeHTML(scholarshipCategory(item))}</span>
            <h3>${escapeHTML(title)}</h3>
            <p>${escapeHTML(scholarshipDescription(item))}</p>
            <div class="scholarship-audience">
              <span>${escapeHTML(t("scholarshipAudience"))}</span>
              <strong>${escapeHTML(scholarshipAudience(item))}</strong>
            </div>
            <div class="scholarship-actions">
              <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener">${escapeHTML(t("scholarshipOfficial"))}</a>
              <button type="button" data-scholarship-q="${escapeHTML(question)}">${escapeHTML(t("scholarshipAskProgram"))}</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderLectureEvaluations() {
  if (!lectureEvaluationRows) return;
  const docs = lectureEvaluationsData?.documents || [];

  if (lectureEvaluationCount) lectureEvaluationCount.textContent = String(docs.length);

  if (!docs.length) {
    lectureEvaluationRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noLectureEvaluations"))}</p>`;
    return;
  }

  lectureEvaluationRows.innerHTML = docs
    .map((doc) => {
      const title = lectureEvaluationTitle(doc);
      const monitoringUrl = doc.monitoringUrl || lectureEvaluationsData?.monitoringUrl || "https://bit.ly/EvaluasiGanjilMStat";
      return `
        <article class="lecture-evaluation-card">
          <span class="badge">${escapeHTML(t("lectureEvalArchive"))}</span>
          <div class="lecture-evaluation-period">
            <span>${escapeHTML(currentLang === "en" ? doc.semesterEn || doc.semester : doc.semester)}</span>
            <strong>${escapeHTML(doc.academicYear)}</strong>
          </div>
          <h3>${escapeHTML(title)}</h3>
          <p>${escapeHTML(lectureEvaluationDescription(doc))}</p>
          <div class="lecture-evaluation-meta">
            <span>${escapeHTML(t("lectureEvalSessions"))}: ${escapeHTML(doc.sessions || "1-16")}</span>
            <span>${escapeHTML(doc.format || "HTML")}</span>
            <span>${escapeHTML(formatFileSize(doc.sizeKb))}</span>
          </div>
          <div class="lecture-evaluation-actions">
            <a href="${escapeHTML(doc.href)}" target="_blank" rel="noopener">${escapeHTML(t("lectureEvalOpenHtml"))}</a>
            <a href="${escapeHTML(monitoringUrl)}" target="_blank" rel="noopener">${escapeHTML(t("lectureEvalMonitoring"))}</a>
            <button type="button" data-lecture-evaluation-q="${currentLang === "en" ? `What is ${escapeHTML(title)}?` : `Apa itu ${escapeHTML(title)}?`}">${escapeHTML(t("askChatbot"))}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPbmEvaluations() {
  if (!pbmEvaluationRows) return;
  const docs = pbmEvaluationsData?.documents || [];

  if (pbmEvaluationCount) pbmEvaluationCount.textContent = String(docs.length);

  if (!docs.length) {
    pbmEvaluationRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noPbmEvaluations"))}</p>`;
    return;
  }

  pbmEvaluationRows.innerHTML = docs
    .map((doc) => {
      const title = pbmEvaluationTitle(doc);
      const resources = pbmEvaluationResources(doc);
      const resourceLinks = resources
        .map((resource) => `<a href="${escapeHTML(resource.href)}" target="_blank" rel="noopener">${escapeHTML(pbmEvaluationResourceLabel(resource))}</a>`)
        .join("");
      return `
        <article class="pbm-evaluation-card">
          <span class="badge">${escapeHTML(t("pbmEvalArchive"))}</span>
          <div class="pbm-evaluation-period">
            <span>${escapeHTML(currentLang === "en" ? doc.semesterEn || doc.semester : doc.semester)}</span>
            <strong>${escapeHTML(doc.academicYear)}</strong>
          </div>
          <h3>${escapeHTML(title)}</h3>
          <p>${escapeHTML(pbmEvaluationDescription(doc))}</p>
          <div class="pbm-evaluation-meta">
            <span>${escapeHTML(t("pbmEvalSemester"))}: ${escapeHTML(currentLang === "en" ? doc.semesterEn || doc.semester : doc.semester)}</span>
            <span>${escapeHTML(t("pbmEvalAcademicYear"))}: ${escapeHTML(doc.academicYear)}</span>
            <span>${escapeHTML(formatFileSize(doc.sizeKb))}</span>
          </div>
          <div class="pbm-evaluation-actions">
            ${resourceLinks}
            <button type="button" data-pbm-evaluation-q="${currentLang === "en" ? `Open ${escapeHTML(title)}` : `Buka dokumen ${escapeHTML(title)}`}">${escapeHTML(t("askChatbot"))}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAlumni() {
  if (!alumniRows || !alumniData) return;
  const records = alumniData.records || [];
  const summary = alumniData.summary || {};
  const query = normalize(alumniSearch?.value || "");
  const filtered = records.filter((record) => {
    const haystack = [
      record.nama,
      record.npm,
      record.judul,
      record.pembimbing1,
      record.pembimbing2,
      record.tahun_masuk,
      record.tahun_lulus,
      record.tema,
      record.abstrak,
      record.kata_kunci
    ].join(" ");
    return !query || normalize(haystack).includes(query);
  });

  if (alumniCount) alumniCount.textContent = String(filtered.length);

  if (alumniYearBars && summary.byYear) {
    const maxCount = Math.max(...Object.values(summary.byYear), 1);
    alumniYearBars.innerHTML = Object.entries(summary.byYear)
      .map(([year, count]) => `
        <div class="year-bar">
          <span>${escapeHTML(year)}</span>
          <div><i style="width: ${Math.max(8, (Number(count) / maxCount) * 100)}%"></i></div>
          <strong>${escapeHTML(count)}</strong>
        </div>
      `)
      .join("");
  }

  if (alumniThemeList && summary.themes) {
    alumniThemeList.innerHTML = summary.themes
      .slice(0, 6)
      .map((theme) => `
        <li>
          <span>${escapeHTML(theme.name)}</span>
          <strong>${escapeHTML(theme.count)}</strong>
        </li>
      `)
      .join("");
  }

  if (!filtered.length) {
    alumniRows.innerHTML = `<p class="empty-note">${escapeHTML(t("noAlumni"))}</p>`;
    return;
  }

  alumniRows.innerHTML = filtered
    .map((record) => `
      <article class="alumni-card">
        <div class="alumni-card-head">
          <span class="badge">${escapeHTML(record.tahun_lulus || t("graduationYear"))}</span>
          <span>${escapeHTML(record.tema || t("appliedStatistics"))}</span>
        </div>
        <h3>${escapeHTML(record.nama)}</h3>
        <p class="syllabus-code">${escapeHTML(record.npm || t("npmUnavailable"))}</p>
        <p>${escapeHTML(record.judul)}</p>
        ${record.abstrak ? `<div class="thesis-abstract"><p class="thesis-abstract-preview"><strong>Cuplikan abstrak:</strong> ${escapeHTML(record.abstrak.length > 280 ? record.abstrak.slice(0, 280).replace(/\s+\S*$/, '') + '…' : record.abstrak)}</p><details><summary>Baca abstrak lengkap</summary><p class="thesis-abstract-body">${escapeHTML(record.abstrak)}</p><p><strong>Kata kunci:</strong> ${escapeHTML(record.kata_kunci || '')}</p><small>Sumber: ${escapeHTML(record.sumber_abstrak)}. Teks mengikuti dokumen asli; tata letak dirapikan untuk web.</small></details></div>` : `<p class="thesis-abstract-pending">Abstrak belum tersedia pada arsip yang diterima prodi.</p>`}

        <small>${escapeHTML(t("advisors"))}: ${escapeHTML([record.pembimbing1, record.pembimbing2].filter(Boolean).join(` ${t("and")} `) || t("notAvailable"))}</small>
        ${record.thesisArchive ? `<div class="thesis-access-actions"><p><strong>Akses tesis melalui persetujuan Kaprodi</strong> · ${Number(record.thesisArchive.fileCount)} berkas terindeks</p><a class="button button-primary" href="akses-tesis.html?npm=${encodeURIComponent(record.npm)}">Minta akses melalui email ↗</a></div>` : ''}

      </article>
    `)
    .join("");
}

function isStaticGitHubHost() {
  return location.protocol === "file:" || /(^|\.)github\.io$/i.test(location.hostname);
}

function mergeVisiblePageKnowledge() {
  if (!document?.querySelectorAll) return;
  const pageChunks = [...document.querySelectorAll("section[id]")]
    .map((section) => {
      const id = section.id;
      if (!id) return null;
      const title = section.querySelector("h1,h2,h3")?.textContent?.replace(/\s+/g, " ").trim() || id.replace(/-/g, " ");
      const text = section.textContent.replace(/\s+/g, " ").trim();
      if (text.length < 80) return null;
      return {
        id: `page-section-${id}`,
        title,
        sourceTitle: title,
        sourceUrl: `#${id}`,
        text: `${title}. ${text}`.slice(0, 1800)
      };
    })
    .filter(Boolean);

  if (!pageChunks.length) return;
  const baseChunks = knowledge.filter((chunk) => !String(chunk.id || "").startsWith("page-section-"));
  knowledge = [...baseChunks, ...pageChunks];
  if (knowledgeCount) knowledgeCount.textContent = String(knowledge.length);
}

async function loadAlumni() {
  try {
    const response = await fetch("data/alumni.json?v=20261103-abstracts", { cache: "default" });
    if (!response.ok) throw new Error("Data alumni tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.records?.length) throw new Error("Data alumni kosong.");
    alumniData = data;
  } catch (error) {
    alumniData = { records: [], summary: { total: 0, byYear: {}, themes: [] } };
  }
  renderAlumni();
}

async function loadSyllabus() {
  try {
    const response = await fetch("data/syllabus.json", { cache: "default" });
    if (!response.ok) throw new Error("Silabus tidak dapat dimuat.");
    const entries = await response.json();
    if (!Array.isArray(entries) || !entries.length) throw new Error("Silabus kosong.");
    syllabus = entries;
  } catch (error) {
    syllabus = [];
  }
  renderSyllabus();
}

async function loadRpsDocs() {
  try {
    const response = await fetch("data/rps_docs.json", { cache: "default" });
    if (!response.ok) throw new Error("Dokumen RPS tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.documents?.length) throw new Error("Dokumen RPS kosong.");
    rpsDocsData = data;
  } catch (error) {
    rpsDocsData = { total: 0, groups: [], documents: [] };
  }
  renderRpsDocs();
}

async function loadS3Site() {
  try {
    const response = await fetch("data/s3_statistika.json?v=20261107-disertasi", { cache: "no-cache" });
    if (!response.ok) throw new Error("Data Web S3 tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.rps?.documents?.length) throw new Error("Data Web S3 kosong.");
    s3SiteData = data;
  } catch (error) {
    s3SiteData = null;
  }
  renderS3Site();
}

async function loadMaterials() {
  try {
    const response = await fetch("data/materials.json", { cache: "default" });
    if (!response.ok) throw new Error("Katalog materi tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.materials?.length) throw new Error("Katalog materi kosong.");
    materialsData = data;
  } catch (error) {
    materialsData = { total: 0, materials: [], categories: [] };
  }
  renderMaterials();
}

async function loadThesisGuides() {
  try {
    const response = await fetch("data/thesis_guides.json", { cache: "default" });
    if (!response.ok) throw new Error("Panduan tesis tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.guides?.length) throw new Error("Panduan tesis kosong.");
    thesisGuidesData = data;
  } catch (error) {
    thesisGuidesData = { total: 0, guides: [] };
  }
  renderThesisGuides();
}

async function loadTracerStudies() {
  try {
    const response = await fetch("data/tracer_studies.json", { cache: "default" });
    if (!response.ok) throw new Error("Tracer study tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.reports?.length) throw new Error("Tracer study kosong.");
    tracerStudiesData = data;
  } catch (error) {
    tracerStudiesData = { total: 0, reports: [], years: [] };
  }
  try {
    const summaryResponse = await fetch("data/tracer_summary.json", { cache: "default" });
    if (!summaryResponse.ok) throw new Error("Ringkasan tracer study tidak dapat dimuat.");
    tracerSummaryData = await summaryResponse.json();
  } catch (error) {
    tracerSummaryData = { primaryYears: [], historicalYears: [], years: [] };
  }
  renderTracerSummary();
  renderTracerStudies();
}

async function loadGraduateUserSatisfaction() {
  try {
    const response = await fetch("data/graduate_user_satisfaction.json", { cache: "default" });
    if (!response.ok) throw new Error("Laporan kepuasan pengguna lulusan tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.reports?.length) throw new Error("Laporan kepuasan pengguna lulusan kosong.");
    graduateUserSatisfactionData = data;
  } catch (error) {
    graduateUserSatisfactionData = { total: 0, reports: [], years: [] };
  }
  renderGraduateUserSatisfaction();
}

async function loadSpecialMoments() {
  try {
    const response = await fetch("data/special_moments.json", { cache: "default" });
    if (!response.ok) throw new Error("Galeri Special Moment tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.cohorts?.length) throw new Error("Galeri Special Moment kosong.");
    specialMomentsData = data;
  } catch (error) {
    specialMomentsData = { totalCohorts: 0, totalPhotos: 0, cohorts: [] };
  }
  renderSpecialMoments();
}

async function loadTestimonials() {
  try {
    const response = await fetch("data/testimonials.json", { cache: "default" });
    if (!response.ok) throw new Error("Video testimoni tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.videos?.length) throw new Error("Video testimoni kosong.");
    testimonialsData = data;
  } catch (error) {
    testimonialsData = { total: 0, totalDurationSeconds: 0, videos: [] };
  }
  renderTestimonials();
}

async function loadCurriculumDocs() {
  try {
    const response = await fetch("data/curriculum_docs.json", { cache: "default" });
    if (!response.ok) throw new Error("Dokumen kurikulum tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.documents?.length) throw new Error("Dokumen kurikulum kosong.");
    curriculumDocsData = data;
  } catch (error) {
    curriculumDocsData = { total: 0, documents: [] };
  }
  renderCurriculumDocs();
}

async function loadLamsamaReports() {
  try {
    const response = await fetch("data/lamsama_reports.json?v=20260829", { cache: "default" });
    if (!response.ok) throw new Error("Laporan tahunan LAMSAMA tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.reports?.length) throw new Error("Laporan tahunan LAMSAMA kosong.");
    lamsamaReportsData = data;
  } catch (error) {
    lamsamaReportsData = { total: 0, reports: [] };
  }
  renderLamsamaReports();
}

async function loadPkmReports() {
  try {
    const response = await fetch("data/pkm_reports.json", { cache: "default" });
    if (!response.ok) throw new Error("Laporan Program Pengabdian tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.reports?.length) throw new Error("Laporan Program Pengabdian kosong.");
    pkmReportsData = data;
  } catch (error) {
    pkmReportsData = { total: 0, reports: [] };
  }
  renderPkmReports();
}

async function loadResearchGrants() {
  try {
    const response = await fetch("data/research_grants.json", { cache: "default" });
    if (!response.ok) throw new Error("Data Hibah Riset Dosen tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.grants?.length) throw new Error("Data Hibah Riset Dosen kosong.");
    researchGrantsData = data;
  } catch (error) {
    researchGrantsData = {
      total: 0,
      totalAmount: 0,
      linkedDocuments: 0,
      period: [],
      years: {},
      grants: []
    };
  }
  renderResearchGrants();
}

async function loadFacultyPublications() {
  try {
    const response = await fetch("data/faculty_publications.json?v=20261014-collab", { cache: "no-cache" });
    if (!response.ok) throw new Error("Data Publikasi Dosen tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.publications?.length || !data?.faculty?.length) throw new Error("Data Publikasi Dosen kosong.");
    facultyPublicationsData = data;
  } catch (error) {
    facultyPublicationsData = {
      totals: { publications: 0, lecturers: 0 },
      period: [],
      sheetSummaries: [],
      years: [],
      categories: [],
      indexSources: [],
      publications: [],
      faculty: [],
      notes: []
    };
  }
  renderFacultyPublications();
}

async function loadPksMoa() {
  try {
    const response = await fetch("data/pks_moa.json?v=20261117-pks", { cache: "default" });
    if (!response.ok) throw new Error("Data PKS-MoA tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.agreements?.length) throw new Error("Data PKS-MoA kosong.");
    pksMoaData = data;
  } catch (error) {
    pksMoaData = { total: 0, national: 0, international: 0, agreements: [] };
  }
  renderPksMoa();
}

async function loadScholarships() {
  try {
    const response = await fetch("data/scholarships.json", { cache: "default" });
    if (!response.ok) throw new Error("Informasi beasiswa tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.scholarships?.length) throw new Error("Informasi beasiswa kosong.");
    scholarshipsData = data;
  } catch (error) {
    scholarshipsData = { total: 0, scholarships: [] };
  }
  renderScholarships();
}

async function loadLectureEvaluations() {
  try {
    const response = await fetch("data/lecture_evaluations.json", { cache: "default" });
    if (!response.ok) throw new Error("Laporan Evaluasi Pelaksanaan Perkuliahan tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.documents?.length) throw new Error("Laporan Evaluasi Pelaksanaan Perkuliahan kosong.");
    lectureEvaluationsData = data;
  } catch (error) {
    lectureEvaluationsData = { total: 0, documents: [], monitoringUrl: "https://bit.ly/EvaluasiGanjilMStat" };
  }
  renderLectureEvaluations();
}

async function loadPbmEvaluations() {
  try {
    const response = await fetch("data/pbm_evaluations.json", { cache: "default" });
    if (!response.ok) throw new Error("Dokumen Evaluasi PBM-Dosen tidak dapat dimuat.");
    const data = await response.json();
    if (!data?.documents?.length) throw new Error("Dokumen Evaluasi PBM-Dosen kosong.");
    pbmEvaluationsData = data;
  } catch (error) {
    pbmEvaluationsData = { total: 0, documents: [] };
  }
  renderPbmEvaluations();
}

const lazyDataPromises = new Map();

function runLazyDataLoader(key, loader) {
  if (!key || typeof loader !== "function") return Promise.resolve();
  if (lazyDataPromises.has(key)) return lazyDataPromises.get(key);
  const promise = Promise.resolve()
    .then(loader)
    .catch((error) => {
      console.warn(`Gagal memuat data ${key}:`, error);
    });
  lazyDataPromises.set(key, promise);
  return promise;
}

function loadScriptOnce(key, src) {
  if (lazyDataPromises.has(key)) return lazyDataPromises.get(key);
  const existing = document.querySelector(`script[data-lazy-script="${key}"]`);
  if (existing) {
    const resolved = Promise.resolve();
    lazyDataPromises.set(key, resolved);
    return resolved;
  }
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.defer = true;
    script.dataset.lazyScript = key;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Skrip ${src} tidak dapat dimuat.`));
    document.body.appendChild(script);
  }).catch((error) => {
    console.warn(error.message || error);
  });
  lazyDataPromises.set(key, promise);
  return promise;
}

function scheduleIdleTask(task, timeout = 1800) {
  if (typeof task !== "function") return;
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(task, { timeout });
  } else {
    window.setTimeout(task, Math.min(timeout, 900));
  }
}

const WORKSPACE_DATA_LOADERS = {
  beasiswa: [["scholarships", loadScholarships]],
  lamsama: [["lamsama-reports", loadLamsamaReports]],
  "pks-moa": [["pks-moa", loadPksMoa]],
  "dokumen-kurikulum": [["curriculum-docs", loadCurriculumDocs]],
  silabus: [["syllabus", loadSyllabus]],
  rps: [["rps-docs", loadRpsDocs]],
  materi: [["materials", loadMaterials]],
  "panduan-tesis": [["thesis-guides", loadThesisGuides]],
  "evaluasi-perkuliahan": [["lecture-evaluations", loadLectureEvaluations]],
  "evaluasi-pbm": [["pbm-evaluations", loadPbmEvaluations]],
  lulusan: [["alumni", loadAlumni]],
  "tracer-studi": [
    ["tracer-studies", loadTracerStudies],
    ["graduate-user-satisfaction", loadGraduateUserSatisfaction]
  ],
  "pkm": [["pkm-reports", loadPkmReports]],
  "hibah-riset": [["research-grants", loadResearchGrants]],
  "publikasi-dosen": [["faculty-publications", loadFacultyPublications]],
  "special-moment": [["special-moments", loadSpecialMoments]],
  "video-testimoni": [["testimonials", loadTestimonials]],
  "web-s3": [["s3-site", loadS3Site]],
  komentar: [["comment-integration", mountCommentIntegration]],
  mahasiswa: [
    [
      "student-cohort-script",
      () => loadScriptOnce("student-cohort-script", "assets/student-cohort.js?v=student-stats-20260815")
    ]
  ],
  chatbot: [["knowledge-base", loadKnowledge]]
};

function loadWorkspacePanelData(panelId) {
  const loaders = WORKSPACE_DATA_LOADERS[panelId];
  if (!loaders?.length) return Promise.resolve([]);
  return Promise.allSettled(loaders.map(([key, loader]) => runLazyDataLoader(key, loader)));
}

async function loadKnowledge() {
  if (knowledgeLoadPromise) return knowledgeLoadPromise;
  knowledgeLoadPromise = (async () => {
    try {
      const response = await fetch("data/knowledge_chunks.json?v=20261116-history", { cache: "no-cache" });
      if (!response.ok) throw new Error("Knowledge base tidak dapat dimuat.");
      const chunks = await response.json();
      if (!Array.isArray(chunks) || !chunks.length) throw new Error("Knowledge base kosong.");
      knowledge = chunks;
      if (knowledgeCount) knowledgeCount.textContent = String(chunks.length);
      mergeVisiblePageKnowledge();
      if (location.protocol.startsWith("http") && !isStaticGitHubHost()) {
        try {
          const healthResponse = await fetch("/api/health", { cache: "default" });
          if (healthResponse.ok) {
            const health = await healthResponse.json();
            serverChatAvailable = true;
            serverApiReady = Boolean(health.apiReady);
          } else {
            serverChatAvailable = false;
            serverApiReady = false;
          }
        } catch (error) {
          serverChatAvailable = false;
          serverApiReady = false;
        }
      } else {
        serverChatAvailable = false;
        serverApiReady = false;
      }
      setMode(serverChatAvailable ? (serverApiReady ? "modeServerApi" : "modeServer") : "modeLocalStatic");
    } catch (error) {
      knowledge = FALLBACK_KNOWLEDGE;
      serverChatAvailable = false;
      serverApiReady = false;
      mergeVisiblePageKnowledge();
      if (knowledgeCount) knowledgeCount.textContent = String(knowledge.length || FALLBACK_KNOWLEDGE.length);
      setMode("modeLocalFallback");
    }
  })();
  return knowledgeLoadPromise;
}

document.querySelectorAll(".filter-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-tabs button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderCourses();
  });
});

document.querySelectorAll("[data-workspace-target]").forEach((link) => {
  link.addEventListener("click", () => {
    const target = link.dataset.workspaceTarget;
    if (!target) return;
    const program = link.dataset.programSelect || workspaceProgramForPanel(target);
    const panelScrollTarget = link.dataset.panelScroll || "";
    pendingWorkspaceSelection = { target, program, panelScrollTarget };
    if (location.hash === `#${target}`) {
      setActiveWorkspacePanel(target, true, program, panelScrollTarget);
      pendingWorkspaceSelection = null;
    }
  });
});

document.querySelectorAll("[data-project-output-target]").forEach((button) => {
  button.dataset.projectOutputBound = "true";
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.projectOutputTarget || "");
    if (!target) return;
    document.querySelectorAll("[data-project-output-target]").forEach((item) => {
      item.classList.toggle("active", item === button);
    });
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

window.addEventListener("hashchange", () => {
  const id = normalizeWorkspacePanelId(decodeURIComponent(location.hash.replace(/^#/, "")));
  if (workspacePanelIds.includes(id)) {
    const pending = pendingWorkspaceSelection?.target === id ? pendingWorkspaceSelection : null;
    const rawHashId = decodeURIComponent(location.hash.replace(/^#/, ""));
    pendingWorkspaceSelection = null;
    setActiveWorkspacePanel(
      id,
      true,
      pending?.program || workspaceProgramForPanel(id),
      pending?.panelScrollTarget || workspacePanelScrollTargetFromHash(rawHashId)
    );
  } else if (id === "home" || !id) {
    pendingWorkspaceSelection = null;
    setActiveWorkspacePanel("kalender-akademik", false, "none");
  }
});

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    currentLang = button.dataset.lang === "en" ? "en" : "id";
    try {
      localStorage.setItem(LANGUAGE_KEY, currentLang);
    } catch (error) {
      // Ignore storage errors; the current page still updates.
    }
    applyLanguage();
  });
});

document.querySelectorAll("[data-q-id], [data-q]").forEach((button) => {
  button.addEventListener("click", () => ask(promptQuestion(button)));
});

courseSearch.addEventListener("input", renderCourses);
syllabusSearch?.addEventListener("input", renderSyllabus);
rpsSearch?.addEventListener("input", renderRpsDocs);
s3RpsSearch?.addEventListener("input", renderS3RpsDocs);
alumniSearch?.addEventListener("input", renderAlumni);
materialSearch?.addEventListener("input", renderMaterials);
rpsRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-rps-q]");
  if (!button) return;
  ask(button.dataset.rpsQ);
});
function handleRpsFilterClick(event) {
  const button = event.target.closest("[data-rps-filter]");
  if (!button) return;
  activeRpsFilter = button.dataset.rpsFilter || "Semua";
  renderRpsDocs();
}
document.querySelector(".rps-filter-tabs")?.addEventListener("click", handleRpsFilterClick);
rpsSummary?.addEventListener("click", handleRpsFilterClick);
s3RpsSummary?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-s3-rps-filter]");
  if (!button) return;
  activeS3RpsFilter = button.dataset.s3RpsFilter || "Semua";
  renderS3RpsDocs();
});
s3RpsRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-s3-q]");
  if (!button) return;
  ask(button.dataset.s3Q);
});
materialRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-material-q]");
  if (!button) return;
  ask(button.dataset.materialQ);
});
thesisGuideRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-guide-q]");
  if (!button) return;
  ask(button.dataset.guideQ);
});
document.querySelectorAll("[data-academic-guide-q]").forEach((button) => {
  button.addEventListener("click", () => ask(button.dataset.academicGuideQ));
});
tracerStudyRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tracer-q]");
  if (!button) return;
  ask(button.dataset.tracerQ);
});
tracerSummaryDashboard?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tracer-summary-year]");
  if (!button) return;
  activeTracerSummaryYear = button.dataset.tracerSummaryYear || activeTracerSummaryYear;
  renderTracerSummary();
});
graduateUserRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-user-satisfaction-q]");
  if (!button) return;
  ask(button.dataset.userSatisfactionQ);
});
function handleSpecialMomentYearClick(event) {
  const button = event.target.closest("[data-special-year]");
  if (!button) return;
  activeSpecialMomentYear = button.dataset.specialYear || activeSpecialMomentYear;
  renderSpecialMoments();
}
specialMomentSummary?.addEventListener("click", handleSpecialMomentYearClick);
specialMomentTabs?.addEventListener("click", handleSpecialMomentYearClick);
curriculumDocRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-curriculum-doc-q]");
  if (!button) return;
  ask(button.dataset.curriculumDocQ);
});
lamsamaRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lamsama-q]");
  if (!button) return;
  ask(button.dataset.lamsamaQ);
});
pkmRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pkm-q]");
  if (!button) return;
  ask(button.dataset.pkmQ);
});
grantYearTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-grant-year]");
  if (!button) return;
  activeGrantYear = button.dataset.grantYear || "all";
  renderResearchGrants();
});
grantSearch?.addEventListener("input", renderResearchGrants);
document.querySelector(".faculty-publication-view-tabs")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-publication-view]");
  if (!button) return;
  activePublicationView = button.dataset.publicationView || "publications";
  renderFacultyPublications();
});
publicationYearTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-publication-year]");
  if (!button) return;
  activePublicationYear = button.dataset.publicationYear || "all";
  renderFacultyPublications();
});
publicationSearch?.addEventListener("input", renderFacultyPublications);
document.querySelector(".pks-moa-filter-tabs")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pks-moa-filter]");
  if (!button) return;
  activePksMoaFilter = button.dataset.pksMoaFilter || "Semua";
  renderPksMoa();
});
pksMoaSearch?.addEventListener("input", renderPksMoa);
document.addEventListener("click", (event) => {
  const accessButton = event.target.closest("[data-admin-document]");
  if (accessButton) {
    const localizedDocumentName = currentLang === "en"
      ? accessButton.dataset.adminDocumentNameEn || accessButton.dataset.adminDocumentName
      : accessButton.dataset.adminDocumentNameId || accessButton.dataset.adminDocumentName;
    openAdminAccessDialog(localizedDocumentName);
    return;
  }
  if (event.target.closest("[data-admin-access-close]")) closeAdminAccessDialog();
});
adminAccessDialog?.addEventListener("click", (event) => {
  if (event.target === adminAccessDialog) closeAdminAccessDialog();
});
scholarshipRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-scholarship-q]");
  if (!button) return;
  ask(button.dataset.scholarshipQ);
});
lectureEvaluationRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lecture-evaluation-q]");
  if (!button) return;
  ask(button.dataset.lectureEvaluationQ);
});
pbmEvaluationRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pbm-evaluation-q]");
  if (!button) return;
  ask(button.dataset.pbmEvaluationQ);
});

document.getElementById("dataConsultationForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  const identity = String(formData.get("identity") || "").trim();
  const domain = String(formData.get("domain") || "").trim();
  const stage = String(formData.get("stage") || "").trim();
  const summary = String(formData.get("summary") || "").trim();
  const subject = `Permohonan Konsultasi Data Analysis — ${domain}`;
  const body = [
    "Yth. Program Studi S2 Statistika Terapan FMIPA Universitas Padjadjaran,",
    "",
    "Saya ingin mengajukan konsultasi awal dengan ringkasan berikut:",
    "",
    `Nama/Institusi: ${identity}`,
    `Bidang kebutuhan: ${domain}`,
    `Tahap pekerjaan: ${stage}`,
    "",
    "Ringkasan kebutuhan:",
    summary,
    "",
    "Saya memahami bahwa penjadwalan dan bentuk pendampingan akan disesuaikan dengan ruang lingkup serta ketersediaan bidang keahlian.",
    "",
    "Terima kasih."
  ].join("\n");
  window.location.href = `mailto:mindra@unpad.ac.id?cc=kaprodi.statistikaterapan.s2%40unpad.ac.id&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = questionInput.value.trim();
  if (!question) return;
  questionInput.value = "";
  ask(question);
});

const initialWorkspaceHash = decodeURIComponent(location.hash.replace(/^#/, ""));
const initialWorkspaceId = activeWorkspaceIdFromHash();
placeStudentAchievementsInsideStudentPanel();

const initialWorkspaceProgram = workspacePanelIds.includes(initialWorkspaceId)
  ? workspaceProgramForPanel(initialWorkspaceId, "s2")
  : "none";
setActiveWorkspacePanel(
  initialWorkspaceId,
  Boolean(initialWorkspaceHash && initialWorkspaceHash !== 'home' && workspacePanelIds.includes(initialWorkspaceId)),
  initialWorkspaceProgram,
  workspacePanelScrollTargetFromHash(initialWorkspaceHash)
);
setupInspirationVoices();
applyLanguage();
scheduleIdleTask(() => runLazyDataLoader("analytics-integration", mountAnalyticsIntegration), 2400);
