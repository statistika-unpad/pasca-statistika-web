# Audit & rancangan Portal 2.0 — 31 Desember 2026

Status: preview untuk persetujuan; **tidak ada perubahan pada main atau deployment produksi**.

## Baseline dan cakupan
- Commit: `a5fec975854e00b0d8538a4c1161ae45de041782`.
- Backup ref: `backup/pre-portal-v2-20261231`; branch kerja: `preview/portal-v2-20261231`.
- Git tree recursive tidak terpotong: 1610 berkas dan 248 direktori.
- Audit struktur navigasi: 31 tautan menu S2 dan 16 S3, seluruhnya terpetakan.
- Katalog preview: 93 entri berdasarkan halaman, layanan, dan tiga indeks dokumen resmi. Tidak berarti seluruh file repositori sudah diindeks isi.
- `index.html`, `assets/app.js`, `assets/navigation.js`, `assets/site-search.js`, `assets/home-refresh.js`, data dan workflow publikasi dipertahankan. Portal baru merupakan lapisan akses ke sumber lama, bukan salinan dokumen dan tidak mengambil isi sistem terautentikasi.

## Prinsip pengelompokan
Profil dan strategi di Tentang; pendaftaran/pendanaan di Penerimaan; proses kuliah di Akademik; perjalanan mahasiswa, tesis dan alumni di Mahasiswa & Alumni; riset, kemitraan dan pengabdian di Riset; evaluasi, laporan dan akreditasi di Mutu & Dokumen; dokumentasi kegiatan di Berita. Dokumen juga dapat ditemukan melalui pusat dokumen lintas kategori. Formulir PBM dipisahkan dari hasil evaluasi. Kaprodi One dipisahkan pada footer sebagai akses internal; autentikasi tetap tanggung jawab aplikasi sumber.

| Kelompok | Entri |
|---|---:|
| Tentang Program | 10 |
| Penerimaan | 9 |
| Akademik | 22 |
| Mahasiswa & Alumni | 17 |
| Riset & Kemitraan | 9 |
| Mutu & Dokumen | 19 |
| Berita & Kegiatan | 7 |

## Pemetaan menu lama (seluruh 47 tautan)
| Program | Menu lama | Target asli | Kelompok baru |
|---|---|---|---|
| S2 | Sejarah S2 Statistika Terapan | `sejarah-s2-statistika-terapan.html` | Tentang Program |
| S2 | Program Profile | `#program-profile` | Tentang Program |
| S2 | Profil Dosen | `profil-dosen-statistika-unpad/` | Tentang Program |
| S2 | Renstra Program Studi | `#renstra-program-studi` | Tentang Program |
| S2 | Fasilitas Pembelajaran | `#fasilitas-pembelajaran` | Tentang Program |
| S2 | PMB | `#pmb` | Penerimaan |
| S2 | Beasiswa | `#beasiswa` | Penerimaan |
| S2 | Proses Belajar Mengajar | `#kurikulum` | Akademik |
| S2 | Kolaborasi Pengajaran | `#kolaborasi-pengajaran` | Akademik |
| S2 | Buku Pedoman & Panduan | `#buku-pedoman` | Akademik |
| S2 | Panduan AI | `#panduan-ai` | Akademik |
| S2 | Etika Akademik Dosen | `#etika-akademik-dosen` | Akademik |
| S2 | Mahasiswa | `#mahasiswa` | Mahasiswa & Alumni |
| S2 | Jadwal Kuliah | `jadwal-kuliah/` | Akademik |
| S2 | Portofolio Mahasiswa | `portofolio-mahasiswa/` | Mahasiswa & Alumni |
| S2 | Judul Tesis Mahasiswa | `#lulusan-tesis` | Mahasiswa & Alumni |
| S2 | Tracer Studi | `#tracer-studi` | Mahasiswa & Alumni |
| S2 | Pusat Survei · Kepuasan & Tracer | `#pusat-survei` | Mutu & Dokumen |
| S2 | Report · Laporan Hasil Survei | `#laporan-survei` | Mutu & Dokumen |
| S2 | Penjaminan Mutu | `#penjaminan-mutu` | Mutu & Dokumen |
| S2 | LAMSAMA | `#lamsama` | Mutu & Dokumen |
| S2 | IKK Prodi | `#ikk-prodi` | Mutu & Dokumen |
| S2 | Stakeholder Survey | `#stakeholder-survey` | Mutu & Dokumen |
| S2 | Dokumen SK | `#dokumen-sk` | Mutu & Dokumen |
| S2 | Pusat Riset & Publikasi | `#pusat-riset` | Riset & Kemitraan |
| S2 | PKS-MoA | `#pks-moa` | Riset & Kemitraan |
| S2 | PKM | `#pkm` | Riset & Kemitraan |
| S2 | Konsultasi Data Analysis | `#konsultasi-data-analysis` | Riset & Kemitraan |
| S2 | Tanya Asisten Prodi | `#chatbot` | Mahasiswa & Alumni |
| S2 | Special Moment | `#special-moment` | Berita & Kegiatan |
| S2 | Komentar & Jejak | `#komentar` | Berita & Kegiatan |
| S3 | Ringkasan S3 | `#web-s3` | Tentang Program |
| S3 | Visi dan Misi | `#s3-vision-mission` | Tentang Program |
| S3 | Tujuan | `#s3-tujuan` | Tentang Program |
| S3 | Profil Lulusan S3 | `#s3-profil` | Tentang Program |
| S3 | Capaian Pembelajaran Lulusan | `#s3-cpl` | Tentang Program |
| S3 | Informasi Akademik & Beasiswa | `s3-akademik-beasiswa.html` | Penerimaan |
| S3 | Program Doktor & Jalur Disertasi | `s3-akademik-beasiswa.html#program-doktor` | Penerimaan |
| S3 | Biaya Studi & Pendanaan Mandiri | `s3-akademik-beasiswa.html#biaya-mandiri` | Penerimaan |
| S3 | Beasiswa & Pendanaan | `s3-akademik-beasiswa.html#beasiswa` | Penerimaan |
| S3 | Cek Peluang Beasiswa | `s3-akademik-beasiswa.html#cek-peluang` | Penerimaan |
| S3 | Panduan Disertasi | `#s3-panduan-disertasi` | Mahasiswa & Alumni |
| S3 | Dokumen Akademik | `#s3-dokumen` | Akademik |
| S3 | RPS S3 Statistika | `#s3-rps` | Akademik |
| S3 | Dokumen dan Regulasi | `s3-akademik-beasiswa.html#dokumen-regulasi` | Mutu & Dokumen |
| S3 | Survei S3 | `#s3-survei` | Mutu & Dokumen |
| S3 | Chatbot Prodi | `#chatbot` | Mahasiswa & Alumni |

## Inventarisasi struktur repositori
| Kelompok folder | Berkas |
|---|---:|
| assets | 429 |
| portofolio-mahasiswa | 209 |
| dokumen-sk | 193 |
| @Materi Kuliah | 183 |
| @OBE 2026 | 98 |
| (root) | 71 |
| profil-dosen-statistika-unpad | 63 |
| scripts | 41 |
| data | 39 |
| dokumen-kurikulum | 34 |
| @RPS 2026 | 28 |
| @Dokumen S3 | 23 |
| pmb | 17 |
| pengabdian | 16 |
| penjaminan-mutu | 16 |
| sk-akademik | 15 |
| @Tracer Study | 11 |
| @Video Testimoni | 11 |
| .upload | 10 |
| .github | 7 |
| @Evaluasi PBM | 7 |
| berita-perwalian | 7 |
| kurikulum_obe_2025_edisi_revisi_web | 7 |
| @Beasiswa | 6 |
| dokumen-vmts | 6 |
| dokumen | 6 |
| @PKM | 5 |
| @LAMSAMA | 4 |
| @Laporan Tahunan Lamsama | 4 |
| hki | 4 |
| @Laporan Kepuasan Pengguna | 3 |
| @Panduan Penggunaan AI | 3 |
| _backup_renstra_vmts_20260726-215731 | 3 |
| _backup_renstra_vmts_20260726-215931 | 3 |
| @Pedoman Pendidikan | 2 |
| dashboards | 2 |
| dokumen-peo | 2 |
| evaluasi-kurikulum | 2 |
| kegiatan-workshop | 2 |
| publikasi-mahasiswa-dosen | 2 |
| roadmap-penelitian | 2 |
| @Evaluasi Pelksanaan Perkuliahan | 1 |
| @Laporan Monev | 1 |
| @Monev Kurikulum OBE | 1 |
| @SOP | 1 |
| docs | 1 |
| ikk-prodi | 1 |
| jadwal-kuliah | 1 |
| kalender-akademik | 1 |
| kolaborasi-pengajaran | 1 |
| outputs | 1 |
| pbm | 1 |
| s2 | 1 |
| tests | 1 |
| verifikasi-portofolio | 1 |

## Pengujian dan batasan
- Semua target relatif berbentuk file/folder pada katalog ditemukan di tree baseline. Dua anchor dinamis (`renstra-program-studi`, `lulusan-tesis`) dipertahankan sesuai tautan asli dan logika aplikasi lama. Tidak mengklaim hasil HTTP atau akses berhasil dari seluruh sumber.
- Validasi JavaScript: node --check lulus. Uji logic DOM simulasi lulus untuk tujuh menu, enam peran, shortcut, pencarian jadwal/tesis/SK/PBM/beasiswa, kondisi kosong, S3, pergantian ID/EN, filter dokumen dan tahun.
- CSS memakai grid adaptif, breakpoint 760/380 px dan navigasi horizontal pada layar kecil. Uji browser headless gagal dijalankan karena binary Chromium tidak tersedia; visual dan responsivitas nyata wajib diuji sebelum produksi.
- Pencarian mengindeks judul, kategori, alias, metadata pilihan; belum indeks seluruh isi PDF. Indeks SK/kontrak individual tidak disalin ulang untuk menghindari memperluas keterpaparan data; tautan ke katalog SK dipertahankan.
- Tautan menuju URL produksi yang sudah ada dengan target tab baru; tidak menjalankan login, pengisian formulir/submit, transaksi, ataupun perubahan layanan eksternal. Terjemahan katalog ID/EN tersedia; bahasa sumber mengikuti dukungan sistem asli.
- Tidak mengubah build pipeline atau aset lama. Tidak mengubah root index atau link lama sampai review selesai. Saat disetujui, integrasikan landing sebagai entry point menggunakan routing hash lama dan katalog dinamis, masukkan pengujian browser E2E, audit izin akses dokumen, verifikasi link HTTP, serta uji paket Pages dan semua workflow sebelum rilis. Jangan hapus sumber lama.

## Cara melihat preview
Buka `portal-v2.html` di browser (unduh HTML dari branch). Dibutuhkan koneksi internet untuk logo, foto kampus, dan membuka halaman sumber. Preview memiliki `noindex` dan tidak dipublikasikan ke GitHub Pages.

## Penyempurnaan setelah persetujuan pemilik (31 Desember 2026)
- Katalog diperluas menjadi 100 entri statis dari tujuh layanan/halaman tambahan yang sudah ada di sumber utama; tiga indeks dokumen publik diperiksa otomatis pada runtime tanpa menduplikasi URL.
- `index.html` hanya menerima satu redirect awal untuk URL tanpa hash dan tanpa query serta perubahan target tautan logo ke portal. Semua konten, ID, skrip, dan URL hash/query lama dipertahankan; `/#home` tetap membuka tampilan lama. Perubahan di branch pengembangan telah diverifikasi ulang byte-for-byte dengan versi yang diunggah.
- Tautan internal pada portal baru memakai base relatif dan terbuka pada tab yang sama; sistem eksternal tetap terbuka di tab baru. Akses situs akademik lengkap diarahkan ke `/#home` untuk menghindari redirect berulang.
- Uji simulasi DOM dan pemeriksaan sintaks JavaScript lulus untuk 7 menu, 6 peran, pencarian, filter tahun/jenis/program, tampilan ID/EN, dan hasil kosong. Browser cloud memverifikasi halaman lama `/#kurikulum` sebelum rilis. Pengujian visual portal baru dan pengecekan seluruh sistem luar belum selesai pada saat catatan ini ditulis.
- Status pengujian paket Pages dan publikasi harus diperiksa terpisah dari status merge; jangan mengklaim website produksi telah berubah sebelum URL publik terverifikasi.
