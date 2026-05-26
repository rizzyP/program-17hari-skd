// ============================================================
// DATA LAYER — Program 17 Hari Lulus SKD CPNS
// Semua konten dalam TypeScript untuk type safety & bundling
// ============================================================

export type DayType = 'belajar' | 'praktik' | 'evaluasi' | 'aps' | 'tryout' | 'strategi';
export type PhaseId = 1 | 2 | 3 | 4 | 5;
export type PhaseColor = 'blue' | 'green' | 'purple' | 'red' | 'orange';

export interface DayData {
  id: number;
  title: string;
  subtitle: string;
  type: DayType;
  phase: PhaseId;
  icon: string;
  color: PhaseColor;
  content: string;          // Konten markdown sebagai string TypeScript
  pdfSource?: string;       // Nama PDF asal (untuk referensi)
  highlight?: string;       // Satu kalimat ringkasan untuk card
}

export interface PhaseData {
  id: PhaseId;
  name: string;
  fullName: string;
  icon: string;
  color: PhaseColor;
  days: number[];
  description: string;
  gradient: string;         // Tailwind gradient classes
  accentColor: string;      // CSS hex
}

// ============================================================
// PHASES
// ============================================================

export const PHASES: PhaseData[] = [
  {
    id: 1,
    name: 'TWK',
    fullName: 'Tes Wawasan Kebangsaan',
    icon: '📘',
    color: 'blue',
    days: [1, 2, 3, 4],
    description: 'Kuasai Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika',
    gradient: 'from-blue-600/20 to-blue-900/5',
    accentColor: '#3b82f6',
  },
  {
    id: 2,
    name: 'TIU',
    fullName: 'Tes Inteligensia Umum',
    icon: '📗',
    color: 'green',
    days: [5, 6, 7, 8],
    description: 'Latih kemampuan verbal, numerik, dan figural',
    gradient: 'from-emerald-600/20 to-emerald-900/5',
    accentColor: '#10b981',
  },
  {
    id: 3,
    name: 'TKP',
    fullName: 'Tes Karakteristik Pribadi',
    icon: '📙',
    color: 'purple',
    days: [9, 10, 11, 12],
    description: 'Pahami pola ASN ideal dan raih skor TKP tertinggi',
    gradient: 'from-violet-600/20 to-violet-900/5',
    accentColor: '#8b5cf6',
  },
  {
    id: 4,
    name: 'Tryout',
    fullName: 'Simulasi SKD Penuh',
    icon: '🎯',
    color: 'red',
    days: [13, 14, 15, 16],
    description: 'Ukur kesiapan dengan simulasi tryout + evaluasi mendalam',
    gradient: 'from-rose-600/20 to-rose-900/5',
    accentColor: '#f43f5e',
  },
  {
    id: 5,
    name: 'Final',
    fullName: 'Strategi Hari-H',
    icon: '🔥',
    color: 'orange',
    days: [17],
    description: 'Mental prep, manajemen waktu, dan checklist terakhir',
    gradient: 'from-orange-600/20 to-orange-900/5',
    accentColor: '#ff5c1a',
  },
];

// ============================================================
// CONTENT HELPERS
// ============================================================

const TWK_MATERI_CONTENT = `
# TES WAWASAN KEBANGSAAN (TWK)

Tes Wawasan Kebangsaan diujikan pada Tes Seleksi Calon Pegawai Negeri Sipil (CPNS) baik menggunakan sistem CAT maupun PBT. Tes ini digunakan untuk mengukur seberapa jauh peserta tes CPNS dalam pemahaman wawasan Negara Kesatuan Republik Indonesia. Pemahaman tersebut dapat digunakan dalam dunia pelayanan publik di berbagai kementerian, lembaga nasional, maupun pemerintah daerah tingkat I dan II.

---

# Ringkas 1: Pancasila

## A. Arti dan Pengertian Ideologi

1. **Arti Kata Ideologi:** Ideologi berasal dari kata *idea* dan *logos*. *Idea* artinya pemikiran, konsep atau gagasan. *Logos* artinya pengetahuan.


2. **Pengertian Ideologi:**
* **Secara Sederhana:** Pengetahuan tentang ide, keyakinan, atau gagasan.


* **Secara Luas:** Seperangkat prinsip-prinsip yang dijadikan dasar untuk memberikan arah dan tujuan yang ingin dicapai dalam melangsungkan dan mengembangkan kehidupan nasional suatu bangsa dan negara.





## B. Dasar dan Ideologi Negara Republik Indonesia

1. **Pancasila sebagai Dasar Negara:** Tercantum dalam Pembukaan UUD 1945 alinea ke-4.


2. **Pancasila sebagai Ideologi Bangsa Indonesia:** Konsep tentang sistem nilai yang secara individu maupun kebersamaan dipandang sebagai prinsip hidup ideal yang dicita-citakan dan diinginkan untuk diwujudkan dalam kehidupan masyarakat dan negara.


3. **Pancasila sebagai Pandangan Hidup Bangsa Indonesia:** Dipergunakan sebagai petunjuk atau pedoman kehidupan berbangsa dan bernegara yang meliputi berbagai bidang kehidupan, serta memberikan arah dan tujuan menuju masyarakat yang adil dan makmur.



## C. Sejarah Perumusan Pancasila

Tokoh-tokoh yang mengusulkan konsep dasar negara dalam sidang pertama BPUPKI:

1. Muh. Yamin (29 Mei 1945):


* (i) Peri kebangsaan.


* (ii) Peri kemanusiaan.


* (iii) Peri ketuhanan.


* (iv) Peri kerakyatan.


* (v) Kesejahteraan rakyat.




2. **Soepomo (31 Mei 1945)**:


* (i) Persatuan.


* (ii) Kekeluargaan.


* (iii) Keseimbangan lahir batin.


* (iv) Musyawarah.


* (v) Keadilan rakyat.




3. Ir. Soekarno (1 Jun 1945):


* (i) Kebangsaan Indonesia.


* (ii) Internasionalisme atau perikemanusiaan.


* (iii) Mufakat atau demokrasi.


* (iv) Kesejahteraan sosial.


* (v) Ketuhanan Yang Maha Esa.





> 
> **Catatan Sejarah:** Usulan rumusan Pancasila dibahas lebih lanjut oleh Panitia Sembilan BPUPKI. Mereka berhasil menyusun **Piagam Jakarta (Jakarta Charter)** pada 22 Juni 1945 yang memuat rumusan Pancasila awal:
> 1. Ketuhanan, dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya.
> 2. Kemanusiaan yang adil dan beradab.
> 3. Persatuan Indonesia.
> 4. Kerakyatan yang dipimpin oleh hikmah kebijaksanaan dalam permusyawaratan perwakilan.
> 5. Keadilan sosial bagi seluruh rakyat Indonesia.
> 
> 
> Sebelum pengesahan UUD 1945, kalimat sila pertama diganti menjadi **"Ketuhanan Yang Maha Esa"**.
> 
> 

## D. Nilai-Nilai Pancasila

1. **Nilai-nilai Ketuhanan Yang Maha Esa:** Mengakui adanya Tuhan YME dan negara melindungi warga negara untuk beribadah sesuai dengan agama dan kepercayaannya.


2. **Nilai-nilai Kemanusiaan yang Adil dan Beradab:** Mengakui persamaan derajat, hak, dan kewajiban sesama manusia serta mengembangkan sikap saling mencintai.


3. **Nilai-nilai Persatuan Indonesia:** Mengutamakan persatuan, kesatuan, kepentingan dan keselamatan bangsa di atas kepentingan pribadi/golongan, serta rela berkorban.


4. **Nilai-nilai Kerakyatan yang Dipimpin oleh Hikmah Kebijaksanaan dalam Permusyawaratan/Perwakilan:** Mengutamakan musyawarah mufakat dan menjunjung tinggi setiap keputusan hasil musyawarah.


5. **Nilai-nilai Keadilan Sosial bagi Seluruh Rakyat Indonesia:** Bersama-sama menciptakan keadilan sosial dan memupuk sikap saling menghormati serta bersikap adil.



## E. Perbandingan Ideologi

Berikut adalah tabel perbandingan antara ideologi komunisme, liberalisme, dan Pancasila:

| No | Aspek / Karakteristik | Komunisme | Liberalisme | Pancasila |
| --- | --- | --- | --- | --- |
| **1** | Hak Asasi Manusia (HAM) | HAM diabaikan  | HAM dijunjung secara mutlak  | HAM dilindungi tanpa melupakan kewajiban asasi  |
| **2** | Nasionalisme | Nasionalisme ditolak  | Nasionalisme diabaikan  | Nasionalisme dijunjung tinggi  |
| **3** | Pengambilan Keputusan | Keputusan di tangan pimpinan partai  | Keputusan melalui suara terbanyak (voting)  | Keputusan melalui musyawarah mufakat. Apabila tidak tercapai mufakat maka diadakan pemungutan suara. |
| **4** | Dominasi Politik | Dominasi partai  | Dominasi mayoritas  | Tidak ada dominasi  |
| **5** | Sistem Oposisi | Tidak ada oposisi  | Ada oposisi  | Ada oposisi dengan alasan (sebagai penyeimbang)  |
| **6** | Perbedaan Pendapat | Tidak ada perbedaan pendapat  | Ada perbedaan pendapat  | Ada perbedaan pendapat, dan dihargai  |
| **7** | Kepentingan Utama | Kepentingan negara  | Kepentingan mayoritas  | Kepentingan seluruh rakyat  |

## F. Sikap Positif terhadap Pancasila

* **Kehidupan Politik:** Mengemukakan pendapat secara bebas dan bertanggung jawab, menjalankan pemerintahan secara jujur dan konsekuen.


* **Kehidupan Ekonomi:** Memanfaatkan sumber daya alam secara baik, menjalankan kegiatan perekonomian secara jujur.


* **Kehidupan Lokal:** Menghormati dan menghargai sesama manusia tanpa melihat latar belakang, bersikap adil dan tidak mengambil hak orang lain.



---

# Ringkas 2: Undang-Undang Dasar 1945

## A. Hakikat Konstitusi

* **Arti Sempit:** Hukum dasar yang memuat aturan pokok atau aturan-aturan dasar negara.


* **Arti Luas:** Keseluruhan sistem aturan yang menetapkan dan mengatur kehidupan kenegaraan melalui sistem pemerintahan negara dan tata hubungan secara timbal balik antarlembaga negara serta antara negara dengan warga negara.



## B. Macam-Macam dan Sifat Konstitusi

1. **Macam Konstitusi:** Konstitusi tertulis (Undang-Undang Dasar) dan konstitusi tidak tertulis (konvensi).


2. **Sifat Konstitusi (berdasarkan jumlah pasal):**
* **Fleksibel (luwes):** Jumlah pasal sedikit sehingga mudah diubah dan disesuaikan dengan perkembangan zaman.


* **Rigid (kaku):** Jumlah pasal banyak dan sulit diubah-ubah.





## C. Konstitusi yang Pernah Berlaku di Indonesia

1. **UUD 1945 (18 Agustus 1945 - 27 Desember 1949):** Disahkan oleh PPKI. Sistematika terdiri dari Pembukaan (4 alinea), Batang Tubuh (16 bab, 37 pasal, 4 ayat aturan peralihan, 2 ayat aturan tambahan), dan Penjelasan. Bentuk negara kesatuan, bentuk pemerintahan republik, sistem presidensial.


2. **Konstitusi RIS 1949 (27 Desember 1949 - 17 Agustus 1950):** Sistematika terdiri dari Mukadimah (4 alinea) dan Batang Tubuh (6 bab, 197 pasal). Bentuk negara serikat (federasi), bentuk pemerintahan republik, sistem kabinet parlementer (Presiden sebagai kepala negara, Perdana Menteri sebagai kepala pemerintahan).


3. **UUDS 1950 (17 Agustus 1950 - 5 Juli 1959):** Sistematika terdiri dari Mukadimah (4 alinea) dan 6 Bab. Bentuk negara kesatuan, bentuk pemerintahan republik, sistem kabinet parlementer dengan demokrasi liberal semu. DPR dapat membubarkan kabinet, presiden dapat membubarkan DPR.


4. **UUD 1945 Hasil Dekret Presiden (5 Juli 1959 - Tahun 2000):** Diberlakukan kembali karena kegagalan Badan Konstituante menyusun UUD baru. Ketentuan mengenai bentuk negara dan pemerintahan sama dengan UUD 1945 awal.


5. **UUD 1945 Hasil Amandemen (Tahun 2000 - Sekarang):** Sistematika terdiri dari Pembukaan (4 alinea) dan Batang Tubuh (16 bab, 37 pasal). Perubahan mendasar meliputi kedudukan sejajar Presiden dan DPR, pembatasan masa jabatan presiden maksimal 2 periode, otonomi daerah, dan pemilu oleh lembaga independen.



## D. Berbagai Penyimpangan terhadap Konstitusi

1. **Periode 1945-1949:** Kekuasaan presiden tidak terbatas pada masa awal proklamasi (merangkap kekuasaan MPR dan DPR dibantu KNIP); perubahan sistem kabinet presidensial menjadi parlementer.


2. **Periode UUD RIS 1949:** Bentuk negara serikat bertentangan dengan konsep NKRI; sistem parlementer tidak sesuai semangat UUD 1945.


3. **Periode UUDS 1950:** Timbulnya persaingan tidak sehat akibat demokrasi liberal; instabilitas nasional karena sering bergantinya kabinet.


4. **Periode 1959-1965 (Orde Lama):** Presiden membubarkan DPR; penetapan Manipol menjadi GBHN tetap oleh MPRS; pengangkatan presiden seumur hidup (Tap MPRS No. III/MPRS/1963); pimpinan lembaga negara merangkap menteri; hak bujet DPR tidak berjalan.


5. **Periode Orde Baru - 1998:** Demokrasi bersifat feodalisme; pembungkaman kebebasan berbicara; ekonomi kerakyatan berubah menjadi kapitalisme dan monopoli keluarga; supremasi kekuasaan presiden di atas hukum; legislatif tidak inspiratif (hasil rekayasa politik); maraknya KKN.



## E. Amandemen UUD 1945

* **Kesepakatan Dasar:** Tidak mengubah Pembukaan UUD 1945, tetap mempertahankan NKRI, tetap mempertahankan sistem presidensial, memasukkan penjelasan normatif ke dalam pasal-pasal, dan perubahan dilakukan secara *addendum*.


* **Tahap-Tahap Amandemen:**
* **Tahap I (19 Oktober 1999):** Membatasi kekuasaan presiden, perubahan masa jabatan presiden, hak prerogatif, fungsi menteri. Mengubah 9 pasal (Pasal 5, 7, 9, 13, 14, 15, 17, 20, 21).


* **Tahap II (18 Agustus 2000):** Mengatur wilayah negara, HAM, DPR, Pemda, pertahanan, lambang negara, lagu kebangsaan. Mengubah 5 bab dan 25 pasal.


* **Tahap III (9 November 2001):** Mengatur kedaulatan rakyat, tugas MPR, syarat & pemilu Presiden/Wapres langsung, pemakzulan, MK, KY, Pemilu, Keuangan. Mengubah 3 bab dan 22 pasal.


* **Tahap IV (10 Agustus 2002):** Komposisi MPR, pemilu presiden putaran kedua, lembaga pertimbangan presiden, mata uang, bank sentral, pendidikan, kebudayaan. Mengubah 2 bab dan 13 pasal.





---

# Ringkas 3: Bhinneka Tunggal Ika

## A. Sejarah dan Landasan Hukum

* **Sejarah:** Diungkapkan pertama kali oleh Mpu Tantular dalam Kakawin Sutasoma (pupuh 139, bait 5) pada abad XIV masa Majapahit. Bunyi asli: *"Bhinna ika tunggal ika, tan hana dharma mangrwa"* (Berbeda-beda, tak ada pengabdian yang mendua). Digunakan untuk mengantisipasi keanekaragaman agama pada masa itu.


* **Landasan Hukum:** Ditetapkan sebagai semboyan resmi melalui PP No. 66 Tahun 1951. Setelah amandemen UUD 1945, dikukuhkan dalam Pasal 36A UUD 1945 sebagai semboyan yang terdapat pada Lambang Negara Garuda Pancasila.



## B. Prinsip-Prinsip Bhinneka Tunggal Ika

1. **Toleransi:** Mengakui perbedaan apa adanya dan mencari *common denominator* (prinsip kesamaan yang ditemui di setiap komponen/agama) sebagai acuan bernegara.


2. **Inklusif (Tidak Sektarian & Eksklusif):** Tidak membenarkan sikap merasa paling benar sendiri. Golongan mayoritas tidak memaksakan kehendak kepada minoritas. Peraturan daerah dibuat untuk mengakomodasi masyarakat plural modern.


3. **Bukan Formalitas Belaka:** Harus dilandasi sikap saling percaya, menghormati, mencintai, dan rukun.


4. **Konvergen (Bukan Divergen):** Perbedaan yang terjadi tidak dibesar-besarkan, melainkan dicari titik temu atau kesepakatan bersama.



---

# Ringkas 4: Sistem Tata Negara di Indonesia

## A. Hakikat Demokrasi

* **Asal Kata:** Berasal dari bahasa Yunani, *demos* (rakyat) dan *kratos* (pemerintahan).


* **Pengertian:** Sistem pemerintahan yang berasal dari rakyat, di mana rakyat memiliki proporsi penting dan terlibat dalam pemerintahan negara.


* **Tokoh Pendukung:** John Locke (Hak atas hidup, kebebasan, kepemilikan) dan Montesquieu (Konsep Trias Politika: Pemisahan kekuasaan Legislatif, Eksekutif, Yudikatif untuk mencegah penyalahgunaan wewenang).



## B. Pelaksanaan Demokrasi di Indonesia

1. **Demokrasi Liberal/Parlementer (3 November 1945 - 5 Juli 1959):** Menteri bertanggung jawab kepada parlemen, sistem multipartai, *overpower* legislatif, keterbatasan eksekutif.


2. **Demokrasi Terpimpin (1959 - 1965):** *Overpower* presiden/eksekutif, keterbatasan hak rakyat, berkembangnya pengaruh komunis, meluasnya peran militer (TNI) dalam sosial politik.


3. **Demokrasi Pancasila (1965 - Sekarang):** Bersumber dari nilai-nilai Pancasila. Ciri-cirinya: keseimbangan tuntutan masyarakat, stabilitas, partisipasi rakyat, dan persamaan hak warga negara di hadapan hukum.



## C. Pemilihan Umum (Pemilu)

* **Asas Pemilu:** L-U-BE-R-JUR-DIL (Langsung, Umum, Bebas, Rahasia, Jujur, Adil).


* **Peserta Pemilu:** Partai politik (untuk memilih anggota DPR/DPRD), perseorangan (untuk memilih anggota DPD), dan pasangan calon yang diusung parpol/gabungan parpol (untuk memilih Presiden & Wapres).


* **Sistem Pemilu:** Sistem Distrik (berdasarkan wilayah/distrik) dan Sistem Proporsional (berdasarkan perbandingan perolehan suara).



## D. Hakikat Kedaulatan

* **Sifat Kedaulatan (Menurut Jean Bodin):** Asli (tidak berasal dari kekuasaan yang lebih tinggi), Abadi (tetap ada selama negara berdiri), Tunggal (satu-satunya kekuasaan tertinggi), dan Tidak Terbatas.


* **Macam Kedaulatan:** Kedaulatan ke dalam (*Interne Souvereiniteit*) dan Kedaulatan ke luar (*Externe Souvereiniteit*).



## E. Struktur Ketatanegaraan (Sebelum vs Sesudah Amandemen)

* **Sebelum Amandemen:** Pancasila → UUD 1945 → MPR (Lembaga Tertinggi) → Membawahi lembaga tinggi: DPA, Presiden, DPR, BPK, MA.


* **Sesudah Amandemen:** UUD 1945 setara membawahi lembaga negara: MPR (DPR & DPD), Presiden, BPK, KPU, Kekuasaan Kehakiman (MA, MK, KY).



### Tugas dan Wewenang Lembaga Negara (Pasca-Amandemen)

* **MPR:** Mengubah & menetapkan UUD, melantik Presiden/Wapres, memberhentikan Presiden/Wapres menurut UUD.


* **Presiden:** Menjalankan UU, mengangkat/memberhentikan menteri, mengajukan RUU, membentuk Perppu, memegang kekuasaan tertinggi angkatan perang, memberikan grasi, amnesti, abolisi, rehabilitasi.


* **DPR:** Menetapkan RAPBN bersama presiden, menetapkan RUU, mengawasi jalannya pemerintahan. Memiliki **Hak Angket** (penyelidikan) , **Hak Interpelasi** (meminta keterangan) , dan **Hak Imunitas**.


* **BPK:** Memeriksa tanggung jawab keuangan negara dan melaporkannya kepada DPR, DPD, dan DPRD.


* **MA:** Mengawasi jalannya UU, mengadili pada tingkat kasasi.


* **MK:** Menguji kekuatan UU terhadap UUD, memutus sengketa kewenangan lembaga negara, memutus pembubaran parpol, memutus perselisihan hasil pemilu.


* **KY:** Mengawasi perilaku hakim agung, mengusulkan pengangkatan hakim agung.



---

# Ringkas 5: Hak Asasi Manusia (HAM)

## A. Hakikat HAM

HAM adalah hak dasar yang dimiliki manusia sejak lahir sebagai anugerah Tuhan YME yang wajib dihormati, dijunjung tinggi, dan dilindungi oleh negara, hukum, dan pemerintah (UU No. 39 Tahun 1999).

## B. Ruang Lingkup HAM

1. **Bersifat Pokok/Dasar:** Hak hidup, hak kebebasan/kemerdekaan, hak memiliki sesuatu.


2. **Berkembang dalam Kehidupan Sehari-hari:**
* **Hak Asasi Pribadi:** Memeluk agama, mengemukakan pendapat, berorganisasi.


* **Hak Asasi Ekonomi:** Membeli/menjual, mengadakan perjanjian/kontrak.


* **Hak Asasi Politik:** Memilih dan dipilih dalam pemilu.


* **Hak Hukum & Sosial Budaya:** Persamaan di muka hukum, hak mendapatkan pendidikan.





## C. Kasus Pelanggaran HAM Berat

Sesuai UU No. 26 Tahun 2000, Pengadilan HAM mengadili pelanggaran HAM berat yang meliputi:

1. **Kejahatan Genosida:** Perbuatan yang dilakukan dengan maksud menghancurkan atau memusnahkan seluruh/sebagian kelompok bangsa, ras, etnis, dan agama (Contoh: membunuh anggota kelompok, mencegah kelahiran).


2. **Kejahatan Terhadap Kemanusiaan:** Serangan sistematis yang ditujukan langsung terhadap penduduk sipil (Contoh: perbudakan, pengusiran paksa, penghilangan orang secara paksa).



---

# Ringkas 6: Sejarah Nasional Indonesia

## A. Organisasi Pergerakan Nasional

1. **Budi Utomo (20 Mei 1908):** Dipelopori Wahidin Sudirohusodo, Ketua dr. Sutomo. Menjadi tonggak awal pergerakan modern.


2. **Sarekat Islam (1911):** Didirikan oleh H. Samanhudi di Surakarta (awalnya Sarekat Dagang Islam). Tahun 1921 pecah menjadi SI Merah (Semaun) dan SI Putih (H.O.S Cokroaminoto).


3. **Indische Partij (25 Desember 1912):** Didirikan di Bandung oleh Tiga Serangkai (Douwes Dekker, Cipto Mangunkusumo, Suwardi Suryaningrat).


4. **Partai Nasional Indonesia / PNI (4 Juli 1927):** Didirikan oleh Ir. Soekarno di Bandung.



## B. Peristiwa Seputar Proklamasi

* **Rengasdengklok:** Peristiwa pengamanan Ir. Soekarno dan Moh. Hatta oleh golongan muda (Sukarni, Yusuf Kunto, dll) ke Karawang agar tidak terpengaruh oleh Jepang dan segera memproklamasikan kemerdekaan.


* **Perumusan Teks:** Dilakukan di rumah Laksamana Maeda (Jl. Imam Bonjol No. 1) oleh Soekarno, Hatta, dan Ahmad Soebardjo. Diketik oleh Sayuti Melik.


* **Upacara Proklamasi:** Dilaksanakan pada 17 Agustus 1945 pukul 10.00 WIB di kediaman Soekarno, Jl. Pegangsaan Timur No. 56, Jakarta.



## C. Sejarah Pemberontakan di Daerah

* **APRA (23 Januari 1950):** Dipimpin Raymond Westerling di Bandung.


* **Andi Azis (5 April 1950):** Terjadi di Makassar.


* **RMS (25 April 1950):** Pemberontakan Republik Maluku Selatan di Ambon.


* **PRRI/Permesta (1957-1958):** Gerakan di Sumatra dan Sulawesi karena ketidakpuasan terhadap pemerintah pusat.


* **PKI Madiun (18 September 1948):** Dipimpin oleh Musso dan Amir Syarifudin dengan tujuan mendirikan Soviet Republik Indonesia. Ditumpas oleh TNI di bawah perintah Jenderal Sudirman.


* **G30S/PKI (30 September 1965):** Penculikan dan pembunuhan perwira tinggi TNI AD oleh kelompok Letkol Untung. Operasi penumpasan dipimpin oleh Mayjen Soeharto.


* **DI/TII (Darul Islam/Tentara Islam Indonesia):** Diproklamasikan pertama kali oleh Kartosuwiryo di Jawa Barat (7 Agustus 1949). Menyebar ke Jawa Tengah (Amir Fatah) , Aceh (Daud Beureuh) , dan Sulawesi Selatan (Kahar Muzakar).



---

# Ringkas 7 & 8: Hubungan Internasional & Politik Luar Negeri

* **Politik Luar Negeri Bebas Aktif:** Sesuai Tap No. XII/MPRS/1966, Indonesia tidak mengikat diri pada blok barat maupun blok timur (bebas) serta aktif ikut menjaga perdamaian dunia.


* **Konferensi Asia Afrika (KAA):** Diselenggarakan pada 18-25 April 1955 di Gedung Merdeka, Bandung. Dihadiri oleh 29 negara dan menghasilkan **Dasasila Bandung**.


* **ASEAN:** Didirikan melalui Deklarasi Bangkok pada 8 Agustus 1967 oleh 5 negara pemrakarsa (Indonesia: Adam Malik, Malaysia: Tun Abdul Razak, Singapura: S. Rajaratnam, Filipina: Narciso Ramos, Thailand: Thanat Khoman).



---

# Ringkas 9: Kemampuan Berbahasa Indonesia

## A. Kaidah Kebahasaan & Penulisan Huruf Kapital

Huruf kapital digunakan sebagai huruf pertama pada:

* Awal kalimat (Contoh: *Bus itu melaju dengan cepat.* )


* Awal petikan langsung  (Contoh: Ibu berkata, *"Ayo bangun..."*)


* Nama Tuhan, kata ganti Tuhan (*-Mu, -Nya*), dan kitab suci (Contoh: *Allah, Al-Qur'an, Alkitab* )


* Nama gelar kehormatan, keturunan, keagamaan, jabatan/pangkat yang **diikuti nama orang** (Contoh: *Sultan Syahrir, Presiden Joko Widodo, Kolonel Panjaitan* ). Jika tidak diikuti nama orang, ditulis dengan huruf kecil (Contoh: *Siapakah presiden pertama kita?* )



## B. Penulisan Kata Terikat & Kata Depan

* **Bentuk Terikat:** Kata seperti *non-, dwi-, panca-* ditulis serangkai dengan kata yang mengikutinya. Jika diikuti kata berhuruf kapital, gunakan tanda hubung (Contoh: *non-Islam* ).


* **Kata "Maha":** Ditulis serangkai jika diikuti kata dasar selain *Esa* (Contoh: *mahabijaksana* ). Ditulis terpisah jika diikuti kata berimbuhan atau kata *Esa* (Contoh: *Maha Pengasih, Maha Esa* ).


* **Kata Depan (*di, ke, dari*):** Ditulis terpisah dari kata yang menunjukkan tempat/arah (Contoh: *di sungai, ke Jakarta, dari Mekkah* ).



## C. Pola Suku Kata (Persukuan)

Setiap suku kata bahasa Indonesia ditandai oleh sebuah vokal (V) yang dapat diikuti/didahului konsonan (K):

1. **V** : *a-kan, a-ku*


2. **VK** : *an-dal, in-dah*


3. **KV** : *ra-jut, ma-ju*


4. **KVK** : *ban-tah, ram-but*



---

# Ringkas 10: Pemahaman Bacaan

## A. Gagasan Utama & Jenis Paragraf

* **Paragraf Deduktif:** Paragraf yang gagasan utamanya terletak di **awal** paragraf.


* **Paragraf Induktif:** Paragraf yang gagasan utamanya terletak di **akhir** paragraf, biasanya ditandai kata hubung kesimpulan seperti *Jadi, Dengan demikian*.


* **Paragraf Campuran:** Gagasan utama terletak di **awal dan akhir** paragraf.



## B. Trik Menjawab Soal Pemahaman Bacaan

1. **Membaca Cepat (Skimming & Scanning):** Membantu memanfaatkan waktu yang terbatas untuk menemukan kata kunci tanpa membaca detail kata demi kata.


2. **Fokus pada Kalimat Utama:** Kalimat utama biasanya berada di awal atau akhir paragraf; gagasan pokok selalu melekat pada kalimat utama ini.


3. **Pisahkan Kalimat Utama dan Penjelas:** Kalimat penjelas hanya berisi data, rincian, atau contoh pendukung.


4. **Hindari Opini Pribadi:** Pilihlah jawaban yang mutlak sesuai dengan fakta/data yang tertulis dalam teks, bukan berdasarkan asumsi atau persepsi pribadi Anda.
`;

const TWK_SOAL_CONTENT = `
# Bank Soal Latihan TWK

> Sumber: Bank Soal SAKTI TWK SKD CPNS — FokusCPNS.id

## Petunjuk Latihan

- Kerjakan soal **tanpa melihat kunci jawaban** terlebih dahulu
- Gunakan timer: alokasikan **30–40 detik per soal**
- Catat nomor soal yang ragu atau salah untuk review

---

## Contoh Tipe Soal TWK

### Soal Tipe 1 — Hafalan Sila Pancasila

**Contoh:**  
*"Sila keempat Pancasila dilambangkan dengan..."*

A. Bintang emas  
B. Rantai emas  
C. Kepala banteng  
D. Pohon beringin  
E. Padi dan kapas

> **Kunci:** C — Kepala banteng melambangkan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan)

---

### Soal Tipe 2 — Analisis Kasus Pancasila

**Contoh:**  
*"Seorang warga menolak hasil musyawarah desa karena tidak sesuai keinginannya, lalu mengambil tindakan sendiri. Tindakan ini bertentangan dengan sila ke..."*

A. 1  
B. 2  
C. 3  
D. 4  
E. 5

> **Kunci:** D — Sila ke-4 (musyawarah mufakat). Menolak hasil musyawarah = melanggar prinsip kerakyatan yang dipimpin hikmat kebijaksanaan.

---

### Soal Tipe 3 — Pasal UUD 1945

**Contoh:**  
*"Hak setiap warga negara untuk mendapatkan pekerjaan dan penghidupan yang layak tercantum dalam UUD 1945 pasal..."*

A. Pasal 27 ayat 1  
B. Pasal 27 ayat 2  
C. Pasal 28  
D. Pasal 30  
E. Pasal 33

> **Kunci:** B — Pasal 27 ayat 2: "Tiap-tiap warga negara berhak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan."

---

### Soal Tipe 4 — Lembaga Negara

**Contoh:**  
*"Lembaga yang berwenang mengadili sengketa kewenangan lembaga negara berdasarkan UUD 1945 adalah..."*

A. Mahkamah Agung  
B. Mahkamah Konstitusi  
C. Komisi Yudisial  
D. DPR  
E. MPR

> **Kunci:** B — Mahkamah Konstitusi (MK)

---

## Checklist Setelah Latihan

- [ ] Berapa soal yang benar dari total yang dikerjakan?
- [ ] Topik mana yang paling banyak salah?
- [ ] Catat kata kunci dari soal yang salah
- [ ] Kembali ke materi hari 1 untuk topik yang lemah

**Target minimum:** 70% benar dari soal latihan
`;

const TWK_EVALUASI_CONTENT = `
# Evaluasi Hasil Latihan TWK

> Sumber: Kunci Jawaban Soal SAKTI TWK SKD CPNS — FokusCPNS.id

## Framework Evaluasi A.P.S.

Gunakan 3 langkah ini untuk menganalisis hasil latihanmu:

### Step 1 — Amati: Lihat Pola Kesalahan
Kelompokkan soal yang salah berdasarkan topik:

| Topik | Jumlah Salah | Prioritas Review |
|-------|-------------|-----------------|
| Pancasila (sila, fungsi, sejarah) | __ | 🔴 / 🟡 / 🟢 |
| UUD 1945 (pasal, struktur) | __ | 🔴 / 🟡 / 🟢 |
| Lembaga Negara | __ | 🔴 / 🟡 / 🟢 |
| NKRI & Wawasan Nusantara | __ | 🔴 / 🟡 / 🟢 |
| Bhinneka Tunggal Ika | __ | 🔴 / 🟡 / 🟢 |

> 🔴 = 5+ soal salah (prioritas tinggi)  
> 🟡 = 2–4 soal salah (review ringan)  
> 🟢 = 0–1 soal salah (pertahankan)

---

### Step 2 — Pola: Identifikasi Mengapa Salah

Untuk setiap soal yang salah, tandai jenis kesalahannya:

**A. Tidak tahu materi** → Kembali ke buku, hafal ulang  
**B. Salah baca soal** → Latih membaca kritis (fokus kata kunci)  
**C. Tergoda pilihan yang mirip** → Pelajari perbedaan halus antara opsi  
**D. Tidak hafal nomor pasal/tanggal** → Buat mnemonic / catatan

---

### Step 3 — Sikat: Rencana Perbaikan

Buat action plan spesifik:

\`\`\`
Topik terlemah saya: _______________
Yang akan saya lakukan: _______________
Target skor TWK saya: ___/30 soal
\`\`\`

---

## Target Skor TWK

| Skor | Interpretasi |
|------|-------------|
| 27–30 soal benar | 🏆 Excellent — siap ujian |
| 22–26 soal benar | 🎯 Good — perlu sedikit penguatan |
| 17–21 soal benar | ⚠️ Perlu belajar lebih intensif |
| < 17 soal benar | 🔴 Review ulang semua materi TWK |

---

## Tabel Tracking Progress

Isi setelah setiap sesi latihan:

| Sesi | Tanggal | Benar | Total | % |
|------|---------|-------|-------|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

---

> **Ingat:** Evaluasi bukan untuk merasa buruk — tapi untuk tahu persis di mana harus fokus berikutnya. 💪
`;

const TWK_APS_CONTENT = `
# Hari 4 — Trik A.P.S. Khusus TWK

> Hari spesial: bukan belajar materi baru, tapi **menguasai strategi** untuk memaksimalkan skor TWK.

---

## Metode A.P.S. untuk TWK

### A — AMATI: Cara Menganalisis Soal TWK

**Identifikasi tipe soal dalam 5 detik:**

| Kata Kunci di Soal | Tipe | Strategi |
|-------------------|------|----------|
| "dilambangkan", "bunyinya", "artinya" | Hafalan | Jawab cepat atau skip |
| "mencerminkan", "sesuai dengan" | Analisis nilai | Filter ke sila/pasal relevan |
| "KECUALI", "BUKAN", "TIDAK TERMASUK" | Negatif | Balik logika — cari yang TIDAK sesuai |
| Nama tokoh, tahun, peristiwa | Faktual | Hafalan historis |
| "menurut UUD", "berdasarkan pasal" | Konstitusional | Ingat nomor pasal |

> **Trik:** Baca kalimat TERAKHIR soal dulu — itu biasanya inti pertanyaannya. Soal panjang sering mengecoh dengan konteks di awal.

---

### P — POLA: 5 Pola Soal TWK yang Selalu Keluar

**Pola #1 — Pancasila & Kasus Sehari-hari** (Skala Prioritas: 5/5)  
> Skenario situasi sosial -> "mencerminkan sila ke berapa?"  
> **Cara sikat:** Identifikasi kata kunci situasi -> cocokkan ke sila:
> - Sila 1: agama, ibadah, keyakinan
> - Sila 2: HAM, kemanusiaan, martabat
> - Sila 3: persatuan, nasionalisme, gotong royong
> - Sila 4: musyawarah, demokrasi, perwakilan
> - Sila 5: keadilan, kesejahteraan, pemerataan

**Pola #2 — Pasal UUD yang Salah Kaprah** (Skala Prioritas: 4/5)  
> Soal menyebutkan pasal, pilihan berisi pasal-pasal mirip  
> **Cara sikat:** Hafal 10 pasal krusial dengan asosiasi visual

**Pola #3 — Lembaga Negara & Kewenangannya** (Skala Prioritas: 4/5)  
> "Yang berwenang X adalah..."  
> **Cara sikat:** Hafal matrix lembaga vs. kewenangan:
> - MK: sengketa UU, kewenangan lembaga, pilkada
> - MA: kasasi, pengawasan peradilan
> - KY: seleksi hakim agung, pengawasan perilaku hakim
> - BPK: audit keuangan negara

**Pola #4 — Sejarah Kebangsaan** (Skala Prioritas: 3/5)  
> Tanggal, tokoh, peristiwa penting  
> **Cara sikat:** Fokus 5 tanggal kunci: 28 Okt 1928, 1 Juni 1945, 17 Agt 1945, 18 Agt 1945, 27 Des 1949

**Pola #5 — Wawasan Nusantara & Ketahanan** (Skala Prioritas: 3/5)  
> Definisi, aspek, implementasi  
> **Cara sikat:** Ingat singkatan: **IPOLEKSOSBUDHANKAM** (8 gatra pancagatra)

---

### S — SIKAT: Strategi Skor Maksimal TWK

**Alokasi waktu TWK (30 soal, ~20 menit):**

\`\`\`
Soal hafalan langsung  <= 20 detik
Soal analisis nilai    <= 40 detik  
Soal negatif (KECUALI) <= 45 detik
Soal yang tidak tahu   10 detik (pilih lalu lanjut)
\`\`\`

> **Jangan pernah skip!** Di sistem CAT, tidak menjawab = 0 poin. Tebak dengan logika selalu lebih baik dari tidak menjawab.

**Teknik eliminasi 3-langkah:**
1. Buang pilihan yang jelas tidak relevan dengan topik soal
2. Buang pilihan yang mengandung kata absolut berlebihan ("selalu", "tidak pernah", "hanya")
3. Dari sisa, pilih yang paling "netral", "inklusif", dan "sesuai nilai Pancasila"

---

## Checklist Hari 4 — A.P.S. TWK

- [ ] Sudah hapal 5 sila + lambang + kata kunci
- [ ] Sudah hapal 10 pasal krusial UUD 1945
- [ ] Sudah hapal 5 kewenangan lembaga negara
- [ ] Sudah hapal 5 tanggal bersejarah kunci
- [ ] Sudah latihan soal minimal 30 soal hari ini dengan timer
- [ ] Target waktu rata-rata per soal sudah < 40 detik

**Besok: Masuk Fase TIU — siapkan mental untuk soal numerik & verbal!**
`;

const TIU_MATERI_CONTENT = `
# Materi Tes Inteligensia Umum (TIU)

> Sumber: Buku Materi SAKTI TIU SKD CPNS — FokusCPNS.id

## Ruang Lingkup TIU

TIU mengukur **3 kemampuan kognitif:**

| Kemampuan | Soal | Tipe |
|-----------|------|------|
| Verbal | ~15 soal | Sinonim, Antonim, Analogi, Wacana |
| Numerik | ~12 soal | Deret, Aritmatika, Perbandingan, Soal cerita |
| Figural | ~8 soal | Padanan gambar, Seri gambar, Matriks |

---

## 1. Kemampuan Verbal

### Sinonim (Persamaan Kata)
Mencari kata yang bermakna PALING DEKAT (bukan identik) dengan kata yang ditanyakan.

**Contoh:**
- Absurd = Mustahil / Tidak masuk akal
- Konkret = Nyata / Berwujud
- Efisien = Berdaya guna / Hemat
- Konsisten = Tetap / Ajeg / Taat asas

**Strategi:** Jika tidak tahu, cari konteks kata tersebut dalam kalimat → eliminasi yang paling jauh maknanya.

### Antonim (Lawan Kata)
Mencari kata yang bermakna BERLAWANAN.

**Contoh:**
- Statis ↔ Dinamis
- Konkrit ↔ Abstrak
- Implisit ↔ Eksplisit
- Introvert ↔ Ekstrovert

### Analogi Verbal
Format: **A : B = C : ?**  
Temukan hubungan A ke B, terapkan ke C.

**Tipe hubungan umum:**
| Hubungan | Contoh |
|----------|--------|
| Alat : Fungsi | Pena : Menulis |
| Bagian : Keseluruhan | Roda : Mobil |
| Sebab : Akibat | Api : Panas |
| Genus : Spesies | Mamalia : Kucing |
| Antonim | Siang : Malam |
| Sinonim | Besar : Raksasa |

---

## 2. Kemampuan Numerik

### Deret Angka — Pola Umum

| Tipe | Contoh | Pola |
|------|--------|------|
| Aritmatika | 3, 7, 11, 15, **?** | +4 → jawaban: 19 |
| Geometri | 2, 6, 18, 54, **?** | ×3 → jawaban: 162 |
| Fibonacci | 1, 1, 2, 3, 5, 8, **?** | n = n-1 + n-2 → jawaban: 13 |
| Dua deret | 2, 4, 3, 6, 4, 8, **?** | Bergantian +1 dan ×2 → jawaban: 5 |
| Kuadrat | 1, 4, 9, 16, **?** | n² → jawaban: 25 |

### Operasi Hitung — Rumus Wajib Hafal

\`\`\`
Persentase      : nilai / total × 100
Diskon          : harga asal × (100% - diskon%) / 100
Rata-rata       : jumlah semua / banyak data
Laju & Waktu    : jarak = kecepatan × waktu
Rasio A:B       : A = m/(m+n) × total
Persen naik/turun: (baru - lama) / lama × 100
\`\`\`

### Soal Cerita — Strategi Cepat
1. Baca pertanyaan DULU (bukan ceritanya)
2. Identifikasi: apa yang dicari?
3. Ambil data yang relevan saja
4. Buat persamaan sederhana
5. Hitung, cek satuan

---

## 3. Kemampuan Figural

> ⚠️ Soal figural menggunakan gambar yang tidak dapat ditampilkan dalam format teks. Gunakan Bank Soal TIU (hari berikutnya) untuk latihan soal figural.

**Tipe soal figural:**
- **Padanan gambar:** Cari gambar yang hubungannya sama dengan pasangan yang diberikan
- **Seri gambar:** Temukan pola perubahan, prediksi gambar berikutnya
- **Matriks:** Gambar dalam grid 3×3, cari yang hilang di pojok kanan bawah

**Pola umum dalam soal figural:**
- Rotasi (90°, 180°, 270°)
- Refleksi / pencerminan
- Penambahan/pengurangan elemen
- Perubahan ukuran
- Perubahan warna (hitam ↔ putih)

---

## Prioritas Belajar TIU

\`\`\`
Tinggi  : Deret angka, Sinonim/Antonim → frekuensi tinggi, bisa cepat
Sedang  : Analogi verbal, Soal cerita → butuh pemahaman lebih
Rendah  : Figural → sulit ditingkatkan cepat, tapi tetap pelajari polanya
\`\`\`

**Target hari ini:** Pahami konsep, buat cheatsheet rumus, latihan minimal 10 soal deret.
`;

const TIU_SOAL_CONTENT = `
# Bank Soal Latihan TIU

> Sumber: Bank Soal SAKTI TIU SKD CPNS — FokusCPNS.id

## Petunjuk Latihan

- Gunakan timer **1 menit per soal** (TIU lebih ketat dari TWK)
- Jika tidak tahu dalam 30 detik → **skip, tandai, lanjut**
- Review soal yang di-skip setelah semua soal selesai

---

## Latihan Deret Angka

**Soal 1:** 5, 10, 20, 40, **?**  
A. 60  B. 70  C. 80  D. 90  E. 100

> Pola ×2 → Jawaban: **C. 80**

**Soal 2:** 3, 5, 8, 13, 21, **?**  
A. 29  B. 32  C. 34  D. 37  E. 40

> Pola Fibonacci (tiap suku = dua suku sebelumnya dijumlah) → Jawaban: **C. 34**

**Soal 3:** 100, 50, 25, 12.5, **?**  
A. 5  B. 6  C. 6.25  D. 7.5  E. 10

> Pola ÷2 → Jawaban: **C. 6.25**

**Soal 4:** 2, 6, 4, 12, 8, 24, **?**  
A. 12  B. 14  C. 16  D. 18  E. 20

> Dua deret bergantian: 2, 4, 8, ... (×2) dan 6, 12, 24, ... (×2) → Jawaban: **C. 16**

---

## Latihan Sinonim

**Soal 5:** Arti kata "PELIK" adalah...  
A. Mudah  B. Sederhana  C. Rumit  D. Jelas  E. Cepat

> Jawaban: **C. Rumit**

**Soal 6:** Sinonim kata "EFISIEN" adalah...  
A. Lambat  B. Boros  C. Efektif  D. Hemat  E. Besar

> Jawaban: **D. Hemat** (berdaya guna)

**Soal 7:** Antonim kata "KONKRET" adalah...  
A. Nyata  B. Abstrak  C. Jelas  D. Pasti  E. Tepat

> Jawaban: **B. Abstrak**

---

## Latihan Analogi Verbal

**Soal 8:** Dokter : Stetoskop = Petani : ?  
A. Sawah  B. Padi  C. Cangkul  D. Air  E. Pupuk

> Hubungan: Alat profesi → Jawaban: **C. Cangkul**

**Soal 9:** Ayam : Kokok = Katak : ?  
A. Lompat  B. Kolam  C. Hijau  D. Menguak  E. Berenang

> Hubungan: Hewan : Suaranya → Jawaban: **D. Menguak**

---

## Latihan Soal Cerita

**Soal 10:**  
Sebuah keran dapat mengisi bak mandi dalam 20 menit. Keran kedua dapat mengisi bak yang sama dalam 30 menit. Jika kedua keran dibuka bersamaan, berapa menit waktu yang dibutuhkan untuk mengisi bak?

A. 10  B. 12  C. 15  D. 18  E. 25

> **Cara cepat:** 1/20 + 1/30 = 3/60 + 2/60 = 5/60 = 1/12 → butuh 12 menit  
> Jawaban: **B. 12**

**Soal 11:**  
Jika harga barang naik 20%, kemudian turun 20%, maka harga akhir dibanding harga awal adalah...

A. Sama  B. Naik 4%  C. Turun 4%  D. Turun 2%  E. Naik 2%

> **Cara cepat:** Misalkan harga awal 100 → naik 20% = 120 → turun 20% = 120 × 0.8 = 96  
> Turun 4% dari harga awal → Jawaban: **C. Turun 4%**

---

## Catatan Soal Figural

> Soal figural berupa gambar tidak dapat ditampilkan di sini. Pastikan kamu latihan soal figural menggunakan buku/PDF Bank Soal TIU secara langsung.

**Yang perlu dilatih dari figural:**
- Pola rotasi gambar
- Pencerminan dan simetri
- Penambahan/pengurangan elemen
- Analogi gambar (A:B = C:?)

---

## Checklist Setelah Latihan TIU

- [ ] Semua soal deret angka dikerjakan < 45 detik
- [ ] Sinonim/Antonim dikerjakan < 20 detik
- [ ] Soal cerita dikerjakan < 90 detik
- [ ] Catat soal yang salah dan identifikasi pola kesalahannya
`;

const TIU_EVALUASI_CONTENT = `
# Evaluasi Hasil Latihan TIU

> Sumber: Kunci Jawaban Soal SAKTI TIU SKD CPNS — FokusCPNS.id

## Framework Evaluasi TIU

### Analisis Per Kategori

| Kategori | Target | Hasil Latihan | Status |
|----------|--------|---------------|--------|
| Deret Angka | ≥ 80% benar | __/__ | |
| Sinonim & Antonim | ≥ 85% benar | __/__ | |
| Analogi Verbal | ≥ 75% benar | __/__ | |
| Soal Cerita | ≥ 70% benar | __/__ | |
| Figural | ≥ 65% benar | __/__ | |

---

## Analisis Kesalahan Spesifik

### Untuk Deret Angka
Jika banyak salah:
- Apakah langsung cek pola +/- dulu?
- Apakah cek pola ×/÷ jika +/- tidak berhasil?
- Apakah pertimbangkan dua deret bergantian?

### Untuk Soal Verbal
Jika banyak salah:
- Berapa kata yang tidak diketahui maknanya?
- → **Action:** Buat daftar vocab baru, hafal 5 kata/hari

### Untuk Soal Cerita
Jika banyak salah:
- Apakah soal dibaca terlalu lama?
- → **Action:** Latih teknik baca pertanyaan dulu
- Apakah ada kesalahan hitung?
- → **Action:** Cek ulang satuan dan operasi dasar

---

## Identifikasi Kelemahan Utama

**Saya paling lemah di:** _______________

**Mengapa lemah di area ini:** _______________

**Yang akan saya lakukan besok:** _______________

---

## Target Skor TIU Real

TIU nilai minimumnya lebih tinggi dari TWK (biasanya 80 dari 175 poin TIU):

| Skor Soal | Interpretasi |
|-----------|-------------|
| 30–35 benar | 🏆 Excellent |
| 25–29 benar | 🎯 Good |
| 20–24 benar | ⚠️ Perlu penguatan |
| < 20 benar | 🔴 Review intensif diperlukan |

> **Perhatian:** TIU memiliki *passing grade* yang lebih tinggi dari TWK. Pastikan ini tidak menjadi titik lemah utama kamu.
`;

const TIU_APS_CONTENT = `
# Hari 8 — Trik A.P.S. Khusus TIU ⚡

> TIU adalah subtes paling menentukan — passing grade-nya tertinggi. Hari ini kita sikat habis strateginya.

---

## ⚡ Metode A.P.S. untuk TIU

### A — AMATI: 3 Detik untuk Identifikasi Tipe

Begitu soal muncul, langsung identifikasi:

\`\`\`
Soal ada angka/deret → NUMERIK → cek pola +, -, ×, ÷ dulu
Soal ada kata "sinonim/antonim/padanan" → VERBAL → gunakan intuisi bahasa
Soal ada format "A:B = C:?" → ANALOGI → cari hubungan A-B
Soal ada cerita/narasi + pertanyaan hitung → SOAL CERITA → baca pertanyaan dulu
Soal ada gambar → FIGURAL → cari perubahan paling konsisten
\`\`\`

---

### P — POLA: Trik Cepat Per Tipe

**🔢 Deret Angka — Urutan Pengecekan:**
1. Cek selisih antar suku (aritmatika)
2. Cek rasio antar suku (geometri)
3. Cek apakah ada dua deret bergantian
4. Cek apakah selisihnya membentuk pola baru
5. Cek apakah ada pola kuadrat/pangkat

> **Jika dalam 30 detik tidak ketemu pola → skip dulu, kembali di akhir**

**📝 Sinonim/Antonim — Eliminasi Brutal:**
- Buang 2 pilihan yang paling jauh (biasanya ada 1-2 yang jelas salah)
- Dari 3 sisa, pilih yang paling "persis" bukan yang "mirip-mirip"
- Jika masih ragu → pilih yang "lebih formal/akademis" biasanya lebih tepat

**🔗 Analogi — Cek Hubungan dengan Kalimat:**
- Buat kalimat: "A adalah [hubungan] dari B"
- Terapkan kalimat yang sama ke C dan D
- Contoh: "Dokter adalah profesi yang menggunakan Stetoskop" → "Petani adalah profesi yang menggunakan ___"

**📊 Soal Cerita — Formula 30 Detik:**
1. Baca kalimat terakhir dulu (pertanyaannya)
2. Scan angka-angka yang relevan
3. Tulis persamaan mini di margin
4. Hitung, jangan hapus-hapus

---

### S — SIKAT: Manajemen Waktu TIU

**Urutan pengerjaan yang direkomendasikan:**

| Urutan | Tipe Soal | Alokasi |
|--------|-----------|---------|
| 1 | Deret angka (jika ketemu pola cepat) | 20-30 detik |
| 2 | Sinonim & Antonim | 15-25 detik |
| 3 | Analogi verbal | 20-30 detik |
| 4 | Figural | 40-60 detik |
| 5 | Soal cerita sederhana | 45-75 detik |
| Skip | Soal cerita kompleks | → balik di akhir |

**Batas waktu keras per soal:**
- Lebih dari **75 detik** di satu soal → skip tanpa rasa bersalah
- Kerjakan yang skip di 5 menit terakhir
- Sisa waktu < 2 menit? → isi semua jawaban yang belum (jangan kosong!)

---

## 🧮 Cheatsheet Rumus Wajib Hafal

\`\`\`
Campuran/Pipa    : 1/t_total = 1/t1 + 1/t2
Kecepatan-Jarak  : v = s/t → s = v×t → t = s/v  
Persen naik/turun: Δ = (baru - lama)/lama × 100%
Diskon bertingkat: (100-a)% × (100-b)% bukan (a+b)%
Rasio A:B = m:n  : A = m/(m+n) × Total
Rata-rata         : jumlah / banyak data
\`\`\`

---

## 🏆 Checklist Hari 8 — A.P.S. TIU

- [ ] Hafal urutan cek pola deret angka (6 langkah)
- [ ] Hafal 6 rumus matematika di atas tanpa lihat
- [ ] Latihan 35 soal TIU hari ini dengan total waktu < 35 menit
- [ ] Skip tanpa rasa bersalah untuk soal > 60 detik
- [ ] Review soal yang di-skip: apakah pola sudah ketemu?

**Besok: Masuk Fase TKP — ini beda, tidak ada jawaban "salah"! 🧠**
`;

const TKP_MATERI_CONTENT = `
# Materi Tes Karakteristik Pribadi (TKP)

> Sumber: Buku Materi SAKTI TKP SKD CPNS — FokusCPNS.id

## Memahami TKP

TKP berbeda fundamental dari TWK dan TIU:

| Aspek | TWK & TIU | TKP |
|-------|-----------|-----|
| Jawaban | Benar/Salah | Semua punya nilai (1–5) |
| Target | Ketahui fakta / berpikir logis | Tunjukkan karakter ASN ideal |
| Strategi | Hafal & analitik | Empati + perspektif ASN |

**Skor TKP per soal:** Pilihan terbaik = 5 poin, terendah = 1 poin  
**Total soal TKP:** 45 soal  
**Nilai maksimum TKP:** 225 poin  
**Passing grade TKP:** sekitar 166 (berubah tiap tahun)

---

## 5 Aspek Karakter yang Diuji

### 1. Orientasi Pelayanan
Seberapa tulus dan baik kamu melayani masyarakat/rekan kerja.

**Indikator positif:**
- Responsive terhadap kebutuhan
- Sabar menghadapi keluhan
- Proaktif mencari solusi
- Tidak membedakan status sosial

### 2. Integritas
Kejujuran, konsistensi antara kata dan tindakan, berani pada kebenaran.

**Indikator positif:**
- Jujur meski merugikan diri sendiri
- Lapor pelanggaran yang ditemukan
- Tidak menerima gratifikasi/suap
- Konsisten antara tugas dan hasil

### 3. Komitmen
Loyalitas pada tugas, organisasi, dan tujuan bersama.

**Indikator positif:**
- Selesaikan tugas sebelum deadline
- Tidak meninggalkan pekerjaan di tengah jalan
- Utamakan kepentingan organisasi di atas kepentingan pribadi
- Bersedia lembur jika dibutuhkan (dengan batas wajar)

### 4. Disiplin
Taat aturan, konsisten, tepat waktu.

**Indikator positif:**
- Datang tepat waktu
- Ikuti prosedur yang berlaku
- Tidak membuat pengecualian untuk diri sendiri
- Lapor jika ada kendala (bukan menghilang)

### 5. Kerjasama
Kolaboratif, menghargai perbedaan, tidak ego.

**Indikator positif:**
- Aktif berkontribusi dalam tim
- Mendengarkan pendapat orang lain
- Tidak menonjolkan diri berlebihan
- Membantu rekan yang kesulitan

---

## Logika Jawaban TKP

### Framework BISA (Baik – Inisiatif – Solusi – Atasan)

Untuk setiap skenario TKP, tanya:
1. **Baik** — apakah tindakan ini baik untuk semua pihak?
2. **Inisiatif** — apakah ada inisiatif aktif, bukan pasif?
3. **Solusi** — apakah ada solusi konkret, bukan hanya menghindar?
4. **Atasan** — apakah perlu melibatkan atasan? (tidak selalu)

### Pola Jawaban Skor 5 (Tertinggi)
- Proaktif + komunikasi + solusi
- Musyawarah sebelum eskalasi
- Fokus pada kepentingan bersama
- Berdasarkan aturan dan etika

### Pola Jawaban Skor 1 (Terendah)
- Diam, acuh, menghindar
- Langsung menyalahkan orang lain
- Melanggar prosedur demi keuntungan pribadi
- Tidak mau berkolaborasi

---

## Contoh Skenario & Analisis

**Skenario:** Rekan kerja kamu sering terlambat dan pekerjaannya tidak selesai, mempengaruhi kinerja tim.

| Pilihan | Skor | Alasan |
|---------|------|--------|
| Diam saja, tidak peduli | 1 | Pasif, tidak peduli tim |
| Langsung lapor ke atasan | 2-3 | Terlalu cepat tanpa pendekatan |
| Ajak bicara baik-baik, cari tahu penyebab | 5 | Inisiatif + empati + solusi |
| Kerjakan tugasnya tanpa bicara | 2 | Tidak sustainable, tidak edukatif |
| Komplain ke rekan lain | 1 | Gosip, tidak konstruktif |

**Target hari ini:** Pahami 5 aspek, hapal framework BISA, latihan 20 soal TKP.
`;

const TKP_SOAL_CONTENT = `
# Bank Soal Latihan TKP

> Sumber: Bank Soal SAKTI TKP SKD CPNS — FokusCPNS.id

## Petunjuk Latihan TKP

- Pilih **satu** jawaban yang PALING TEPAT mencerminkan ASN ideal
- Hindari memilih berdasarkan naluri pribadi — berpikirlah sebagai ASN
- Target waktu: **45–60 detik per soal**

---

## Latihan Soal TKP

### Soal 1 — Orientasi Pelayanan
Seorang warga datang ke kantor kamu dengan wajah frustrasi karena dokumennya ditolak untuk ketiga kalinya karena alasan berbeda setiap kali. Apa yang kamu lakukan?

A. Meminta warga untuk kembali besok karena kamu sedang sibuk  
B. Menjelaskan persyaratan yang benar dengan sabar, membantu cek kelengkapan dokumen saat itu juga  
C. Menyuruh warga komplain ke kepala bagian  
D. Memproses apa adanya meski tidak lengkap agar warga tidak kecewa  
E. Mengatakan bukan salahmu karena persyaratan dari pusat

> **Jawaban terbaik: B** — Responsif, sabar, memberikan solusi langsung

---

### Soal 2 — Integritas
Kamu menemukan bahwa rekan kerjamu memanipulasi laporan keuangan untuk menutupi kekurangan anggaran. Apa yang kamu lakukan?

A. Pura-pura tidak tahu agar tidak memperburuk hubungan  
B. Ikut membantu memanipulasi agar pekerjaan cepat selesai  
C. Tegur langsung rekan tersebut secara pribadi, minta hentikan  
D. Laporkan kepada atasan yang berwenang dengan bukti yang ada  
E. Ceritakan ke rekan-rekan lain untuk mendapat dukungan

> **Jawaban terbaik: D** — Integritas berarti berani melaporkan pelanggaran secara formal

---

### Soal 3 — Komitmen
Atasan kamu meminta mengerjakan laporan penting yang harus selesai sore ini, padahal kamu sudah berencana pulang awal untuk acara keluarga. Apa yang kamu lakukan?

A. Pulang sesuai rencana, laporan bisa besok  
B. Minta rekan lain mengerjakan laporan tersebut  
C. Komunikasikan situasinya ke atasan, tawarkan solusi (selesai sebagian hari ini, lanjut besok pagi lebih awal)  
D. Tetap lembur sampai selesai tanpa pemberitahuan apapun  
E. Minta perpanjangan deadline tanpa alasan jelas

> **Jawaban terbaik: C** — Komitmen + komunikasi + solusi win-win

---

### Soal 4 — Disiplin
Kamu melihat rekan kerja menggunakan fasilitas kantor (printer, kertas) untuk keperluan pribadi. Apa yang kamu lakukan?

A. Ikut menggunakan karena rekan lain juga melakukannya  
B. Diam saja, bukan urusan kamu  
C. Tegur dengan sopan bahwa penggunaan fasilitas kantor untuk pribadi melanggar aturan  
D. Langsung lapor ke HRD tanpa menegur terlebih dahulu  
E. Pasang pengumuman aturan penggunaan tanpa menyebut nama

> **Jawaban terbaik: C** — Disiplin dimulai dari lingkungan sekitar, pendekatan pribadi dulu sebelum eskalasi

---

### Soal 5 — Kerjasama
Dalam rapat tim, kamu memiliki ide yang berbeda dari mayoritas anggota. Apa yang kamu lakukan?

A. Diam saja agar tidak dianggap tidak solid  
B. Paksa ide kamu dengan argumen yang kuat meski ditolak  
C. Sampaikan ide dengan data/alasan yang jelas, terima hasil musyawarah apapun keputusannya  
D. Setuju di rapat tapi sabotase di belakang  
E. Keluar dari rapat karena ide tidak diterima

> **Jawaban terbaik: C** — Kerjasama = berkontribusi aktif + menghormati keputusan bersama

---

## Checklist Evaluasi TKP

- [ ] Apakah pilih jawaban berdasarkan "ASN ideal" atau "naluri pribadi"?
- [ ] Berapa soal yang membutuhkan waktu > 60 detik?
- [ ] Aspek mana yang paling sering membingungkan?
- [ ] Identifikasi: kapan harus eskalasi ke atasan vs. selesaikan sendiri?
`;

const TKP_EVALUASI_CONTENT = `
# Evaluasi Hasil Latihan TKP

> Sumber: Kunci Jawaban Soal SAKTI TKP SKD CPNS — FokusCPNS.id

## Evaluasi TKP Berbeda dari TWK & TIU

Di TKP, tidak ada jawaban "salah mutlak" — setiap pilihan punya nilai. Tapi ada strategi untuk memaksimalkan skor.

---

## Analisis Hasil Per Aspek

| Aspek | Soal | Rata-rata Poin | Target |
|-------|------|----------------|--------|
| Orientasi Pelayanan | /9 soal | /5 | ≥ 4.2 |
| Integritas | /9 soal | /5 | ≥ 4.3 |
| Komitmen | /9 soal | /5 | ≥ 4.0 |
| Disiplin | /9 soal | /5 | ≥ 4.2 |
| Kerjasama | /9 soal | /5 | ≥ 4.0 |

> Target total: ≥ 175 dari 225 poin maksimum

---

## Identifikasi Pola Pilihan

Untuk setiap soal yang dapat skor < 4, tanya:

**Mengapa saya tidak pilih jawaban terbaik?**

| Alasan | Frekuensi | Action |
|--------|-----------|--------|
| Terlalu fokus kepentingan pribadi | | Latih perspektif ASN |
| Tidak tahu kapan eskalasi ke atasan | | Review panduan eskalasi |
| Terjebak pilihan yang "terdengar bagus" | | Fokus pada tindakan konkret |
| Ragu antara 2 pilihan yang sama bagusnya | | Pilih yang lebih "proaktif" |

---

## Panduan Eskalasi Masalah

Kapan lapor ke atasan vs. selesaikan sendiri?

**Selesaikan sendiri dulu:**
- Konflik antar rekan kerja (coba mediasi dulu)
- Masalah pekerjaan yang masih dalam kewenanganmu
- Keluhan warga yang bisa diselesaikan sesuai prosedur

**Langsung lapor ke atasan:**
- Ada indikasi pelanggaran hukum/korupsi
- Konflik sudah tidak bisa diselesaikan
- Keputusan di luar kewenanganmu
- Situasi darurat

---

## Finalisasi Strategi TKP Kamu

**Kalimat mantra TKP:**  
> *"Apa yang akan dilakukan ASN yang paling profesional, jujur, dan peduli di situasi ini?"*

**Tiga pertanyaan cepat sebelum pilih jawaban:**
1. Apakah pilihan ini proaktif atau reaktif?
2. Apakah ada unsur komunikasi dan transparansi?
3. Apakah ini mengutamakan kepentingan organisasi/masyarakat?

Jawaban yang "ya" untuk ketiganya → kemungkinan besar itu jawaban skor tertinggi.
`;

const TKP_APS_CONTENT = `
# Hari 12 — Trik A.P.S. Khusus TKP ⚡

> TKP = ujian karakter, bukan pengetahuan. Hari ini kuasai cara berpikir yang benar untuk skor maksimal.

---

## ⚡ Metode A.P.S. untuk TKP

### A — AMATI: Baca Skenario dengan Benar

**3 hal yang harus diidentifikasi dari setiap soal TKP:**

1. **Siapa yang terlibat?** (rekan kerja, atasan, warga, tim?)
2. **Apa konflik/tantangannya?** (masalah etika, kinerja, relasi?)
3. **Aspek apa yang diuji?** (pelayanan, integritas, komitmen, disiplin, kerjasama?)

> Begitu tahu aspek yang diuji → pilihan terbaik lebih mudah diidentifikasi

---

### P — POLA: Cara Berpikir sebagai ASN Ideal

**Mindset yang harus dipakai:**

\`\`\`
BUKAN: "Kalau saya di posisi itu, saya akan..."
TAPI: "Sebagai ASN profesional, tindakan terbaik adalah..."
\`\`\`

**Hierarki nilai ASN (dari tertinggi ke terendah):**
1. Hukum & etika negara
2. Kepentingan masyarakat yang dilayani
3. Kepentingan organisasi/instansi
4. Kepentingan tim/rekan kerja
5. Kepentingan pribadi

> Pilihan yang paling "di atas" dalam hierarki ini cenderung skor lebih tinggi.

**Pola Jawaban Skor 5:**
- Proaktif + komunikatif + berbasis solusi
- Mengikuti prosedur yang benar
- Win-win untuk semua pihak
- Transparan dan bertanggung jawab

**Pola Jawaban Skor 1:**
- Diam / acuh / menghindar
- Menyalahkan orang lain / gosip
- Melanggar prosedur demi kepentingan pribadi
- Konfrontatif tanpa solusi

---

### S — SIKAT: Jebakan Umum yang Harus Dihindari

**Jebakan #1 — Selalu Lapor ke Atasan**  
> Banyak peserta refleks pilih "lapor ke atasan" → tidak selalu skor tertinggi!  
> Kadang inisiatif menyelesaikan sendiri lebih dihargai.  
> **Aturan:** Coba selesaikan dulu → lapor jika sudah di luar kapasitas.

**Jebakan #2 — Pilih yang Paling "Mengalah"**  
> Bukan berarti selalu diam dan setuju. ASN ideal juga BERANI menyampaikan pendapat dengan cara yang tepat.

**Jebakan #3 — Overthinking "Yang Paling Sempurna"**  
> TKP menilai keseimbangan: idealis + realistis. Jawaban yang terlalu heroik tapi tidak praktis bisa dapat skor lebih rendah dari yang sederhana tapi konkret.

**Jebakan #4 — Terjebak Opsi "Cerdas tapi Curang"**  
> Biasanya ada 1 opsi yang terkesan efisien tapi melanggar prosedur → ini jebakan skor rendah!

---

## Cheatsheet Skenario → Respons Terbaik

| Skenario | Tindakan Terbaik |
|----------|-----------------|
| Rekan melakukan korupsi | Dokumentasikan → Laporkan ke atasan/pihak berwenang |
| Rekan tidak produktif | Ajak bicara baik-baik → Tawarkan bantuan |
| Atasan minta hal tidak sesuai aturan | Tolak sopan + jelaskan alasan + cari alternatif |
| Konflik antar divisi | Fasilitasi diskusi → Cari solusi bersama |
| Pelayanan publik lambat | Identifikasi masalah → Usulkan perbaikan sistem |
| Warga komplain tidak masuk akal | Dengarkan → Jelaskan prosedur → Tawarkan alternatif yang bisa |
| Deadline tidak terpenuhi | Komunikasikan lebih awal → Usulkan solusi parsial |
| Ide ditolak dalam rapat | Sampaikan dengan data → Terima hasil musyawarah |

---

## 🏆 Checklist Hari 12 — A.P.S. TKP

- [ ] Hafal 5 aspek TKP dan indikatornya
- [ ] Hafal hierarki nilai ASN (5 tingkat)
- [ ] Hafal 4 jebakan umum TKP
- [ ] Latihan 45 soal TKP hari ini
- [ ] Review: berapa soal yang dapat skor < 4?
- [ ] Identifikasi 1 jebakan yang paling sering kamu jatuh

**Besok: Fase Tryout dimulai — ini ujian sesungguhnya! 🎯**
`;

const TRYOUT1_CONTENT = `
# Hari 13 — Tryout SKD Chapter 1 🎯

> Simulasi tes penuh — kondisikan seperti hari-H yang sesungguhnya.

## Instruksi Tryout

### Sebelum Mulai

- [ ] Pilih waktu yang tenang, min. 2 jam tanpa gangguan
- [ ] Matikan notifikasi HP
- [ ] Siapkan alat tulis dan kertas coret-coretan
- [ ] Set timer: **90 menit** (waktu resmi SKD)

### Ketentuan Simulasi

| Subtes | Soal | Waktu Per Soal |
|--------|------|----------------|
| TWK | 30 soal | ~40 detik |
| TIU | 35 soal | ~60 detik |
| TKP | 45 soal | ~47 detik |
| **Total** | **110 soal** | **90 menit** |

---

## Aturan Simulasi

1. **Kerjakan berurutan** — TWK dulu, lalu TIU, lalu TKP
2. **Semua soal harus dijawab** — tidak ada pengurangan nilai
3. **Tidak boleh melihat materi** selama mengerjakan
4. **Catat waktu mulai dan selesai per subtes**

---

## Form Tracking Waktu

| Subtes | Waktu Mulai | Waktu Selesai | Durasi | Status |
|--------|-------------|---------------|--------|--------|
| TWK | | | | |
| TIU | | | | |
| TKP | | | | |
| Total | | | | |

---

## Setelah Tryout — Catat Perasaanmu

Sebelum koreksi, catat:

**Bagian yang terasa paling mudah:** _______________

**Bagian yang terasa paling sulit:** _______________

**Soal yang paling banyak di-skip:** _______________

**Perkiraan skor:** TWK ___/30, TIU ___/35, TKP ___/45

---

## Koreksi Jawaban

Gunakan **Kunci Jawaban Tryout Chapter 1** (hari berikutnya) untuk koreksi.

> Jangan koreksi sendiri sebelum melihat kunci — hasilnya harus objektif.

---

## Materi Tryout

Soal tryout tersedia dalam format PDF:

📄 **File:** Tryout Chapter 1 SKD CAT CPNS.pdf  
*File tersedia di folder program ini atau akan dikirimkan oleh tim FokusCPNS.id*

---

## Tips Simulasi Hari-H

- Bayangkan ini adalah tes CPNS sungguhan
- Jika ada soal yang tidak tahu → pilih jawaban, jangan skip
- Jaga pace — cek waktu setiap 10 soal
- Di TKP: tidak perlu terlalu lama berpikir
`;

const EVALUASI1_CONTENT = `
# Hari 14 — Evaluasi Tryout Chapter 1 📊

> Bedah hasil tryout dengan detail — ini yang membedakan belajar biasa dengan belajar efektif.

## Koreksi & Hitung Skor

### Cara Hitung Skor SKD

**TWK:** Setiap jawaban benar = 5 poin (maks 150)  
**TIU:** Setiap jawaban benar = 5 poin (maks 175)  
**TKP:** Skor per soal 1–5 (maks 225)  
**Total maksimum:** 550 poin

| Subtes | Benar | Skor Kamu | Passing Grade* |
|--------|-------|-----------|----------------|
| TWK | /30 | | ≥ 65 |
| TIU | /35 | | ≥ 80 |
| TKP | /45 | | ≥ 166 |
| Total | /110 | | ≥ 311 |

*Passing grade berubah tiap tahun — cek pengumuman BKN terbaru.

---

## Analisis Mendalam Per Subtes

### Analisis TWK

**Topik yang paling banyak salah:**
- [ ] Pancasila
- [ ] UUD 1945 (pasal)
- [ ] Lembaga negara
- [ ] Sejarah kebangsaan
- [ ] Wawasan Nusantara

**Penyebab kesalahan:**
- [ ] Tidak hafal
- [ ] Salah baca soal
- [ ] Terkecoh pilihan mirip
- [ ] Kehabisan waktu

### Analisis TIU

**Tipe soal yang paling banyak salah:**
- [ ] Deret angka
- [ ] Sinonim/Antonim
- [ ] Analogi verbal
- [ ] Soal cerita
- [ ] Figural

**Penyebab kesalahan:**
- [ ] Tidak tahu caranya
- [ ] Tahu tapi hitung salah
- [ ] Kehabisan waktu / di-skip
- [ ] Kurang latihan tipe ini

### Analisis TKP

**Rata-rata poin per soal:** ___/5

**Soal yang dapat skor 1-2 (catat nomornya):** _______________

**Aspek yang paling lemah:**
- [ ] Orientasi Pelayanan
- [ ] Integritas
- [ ] Komitmen
- [ ] Disiplin
- [ ] Kerjasama

---

## Action Plan Sebelum Tryout 2

Berdasarkan hasil evaluasi, fokus perbaikan:

**Prioritas 1 (perlu diperbaiki segera):**  
_______________  
→ Yang akan saya lakukan: _______________

**Prioritas 2:**  
_______________  
→ Yang akan saya lakukan: _______________

**Prioritas 3:**  
_______________  
→ Yang akan saya lakukan: _______________

---

## Review Soal yang Salah

Untuk setiap soal yang salah:
1. Baca ulang soalnya
2. Pahami mengapa jawaban yang benar adalah benar
3. Catat "kata kunci" yang seharusnya mengarahkan ke jawaban benar

**Target Tryout 2 (hari 15):** Skor naik ≥ 10% dari Tryout 1
`;

const TRYOUT2_CONTENT = `
# Hari 15 — Tryout SKD Chapter 2 🎯

> Ukur progress setelah evaluasi — apakah sudah ada perbaikan?

## Instruksi Tryout 2

### Sebelum Mulai

- [ ] Cek action plan dari evaluasi Tryout 1
- [ ] Ingat 2-3 kelemahan utama yang sudah diidentifikasi
- [ ] Set kondisi yang sama dengan Tryout 1 (waktu, tempat)
- [ ] Set timer: **90 menit**

---

## Target Peningkatan

Isi berdasarkan hasil Tryout 1:

| Subtes | Skor Tryout 1 | Target Tryout 2 |
|--------|---------------|-----------------|
| TWK | | +10% |
| TIU | | +10% |
| TKP | | +5 poin/soal rata-rata |

---

## Instruksi Simulasi

Sama dengan Tryout 1:
1. Kerjakan berurutan: TWK → TIU → TKP
2. Semua soal dijawab
3. Tidak boleh lihat materi
4. Catat waktu per subtes

### Form Tracking Waktu

| Subtes | Waktu Mulai | Waktu Selesai | Durasi |
|--------|-------------|---------------|--------|
| TWK | | | |
| TIU | | | |
| TKP | | | |
| Total | | | |

---

## Hal Baru yang Diterapkan

Sebelum mulai, tulis 3 hal yang akan kamu terapkan berdasarkan evaluasi Tryout 1:

1. _______________
2. _______________
3. _______________

---

## Setelah Tryout 2

**Perkiraan skor:** TWK ___/30, TIU ___/35, TKP ___/45

**Apakah terasa lebih baik dari Tryout 1?** _______________

**Bagian yang sudah membaik:** _______________

**Bagian yang masih perlu perbaikan:** _______________

---

## Materi Tryout 2

📄 **File:** Tryout Chapter 2 SKD CAT CPNS.pdf  
*File tersedia di folder program ini*

---

> Gunakan kunci jawaban hari berikutnya (Hari 16) untuk koreksi yang akurat.
`;

const EVALUASI2_CONTENT = `
# Hari 16 — Evaluasi Tryout Chapter 2 📊

> Analisis final: ukur progress dari hari pertama. Kamu sudah sejauh mana?

## Perbandingan Skor

| Subtes | Tryout 1 | Tryout 2 | Δ (Naik/Turun) | % Perubahan |
|--------|----------|----------|----------------|-------------|
| TWK | | | | |
| TIU | | | | |
| TKP | | | | |
| Total | | | | |

---

## Interpretasi Hasil

**Jika skor naik ≥ 15%:** 🏆 Progress sangat baik — teruskan!  
**Jika skor naik 5–14%:** 🎯 Progress baik — fokus penguatan area lemah  
**Jika skor tetap atau turun:** ⚠️ Review ulang strategi — mungkin perlu pendekatan berbeda

---

## Deep Dive: Soal yang Masih Salah di Tryout 2

Untuk soal yang SAMA-SAMA SALAH di Tryout 1 dan 2:

| No. Soal | Topik | Mengapa Masih Salah? | Action |
|----------|-------|----------------------|--------|
| | | | |
| | | | |

> Soal yang salah dua kali = kelemahan sistemik → butuh pendekatan belajar yang berbeda

---

## Penilaian Kesiapan

Berdasarkan skor Tryout 2, nilai kesiapanmu:

| Area | Status |
|------|--------|
| TWK ≥ passing grade? | ✅ / ❌ |
| TIU ≥ passing grade? | ✅ / ❌ |
| TKP ≥ passing grade? | ✅ / ❌ |
| Total ≥ 311? | ✅ / ❌ |

---

## Rencana Hari Terakhir (Hari 17)

Berdasarkan evaluasi ini, besok fokus pada:

**Yang perlu diperkuat (max 2 hal):**
1. _______________
2. _______________

**Yang tidak perlu diubah (sudah baik):**
_______________

---

## Motivasi Masuk Hari Final

> Kamu sudah menyelesaikan 4 fase belajar dan 2 simulasi tryout penuh. Apapun hasilnya hari ini, kamu sudah jauh lebih siap dari kebanyakan peserta.  
>  
> Besok adalah hari terakhir — dan itu bukan tentang belajar lagi, tapi tentang **strategi eksekusi**.  
>  
> Satu hari lagi. 💪
`;

const STRATEGI_FINAL_CONTENT = `
# Hari 17 — Strategi Final: Tips & Trik Lulus SKD 🔥

> Ini bukan soal belajar lagi. Ini soal eksekusi yang benar di hari yang tepat.

---

## 1. Mental Preparation

### H-1 (Malam Sebelum Tes)

**✅ LAKUKAN:**
- Review cepat catatan trik A.P.S. (max 1 jam)
- Siapkan semua dokumen fisik
- Tidur 7–8 jam
- Makan malam bergizi, tidak terlalu berat

**❌ JANGAN:**
- Belajar materi baru (otak butuh rest, bukan input baru)
- Begadang
- Minum kafein berlebih
- Buka grup diskusi CPNS (bisa picu kecemasan)

### Hari-H (Pagi Sebelum Tes)

**✅ LAKUKAN:**
- Sarapan ringan tapi bergizi (nasi + telur + buah)
- Tiba di lokasi minimal **30 menit sebelum** waktu pendaftaran
- Bawa air minum (cek boleh masuk atau tidak)
- Visualisasi positif: bayangkan mengerjakan soal dengan tenang dan percaya diri

**❌ JANGAN:**
- Diskusi soal dengan peserta lain di lokasi → bisa memicu kecemasan
- Terlambat datang (stres karena terburu-buru merusak konsentrasi)

---

## 2. Manajemen Waktu Hari-H

### Alokasi Waktu SKD (90 menit, 110 soal)

| Subtes | Soal | Target Waktu | Per Soal |
|--------|------|-------------|----------|
| TWK | 30 | 20 menit | ~40 detik |
| TIU | 35 | 35 menit | ~60 detik |
| TKP | 45 | 35 menit | ~47 detik |

### Strategi Per Subtes

**TWK:**
- Hafalan → jawab cepat (< 30 detik)
- Analisis kasus → max 45 detik
- Tidak tahu → 10 detik pilih lalu lanjut

**TIU:**
- Deret dan sinonim → kerjakan duluan
- Soal cerita kompleks → skip dulu
- Jangan stuck lebih dari 75 detik di satu soal

**TKP:**
- Gunakan framework ASN ideal
- Jangan overthinking — kesan pertama sering benar
- Review ulang jika ada sisa waktu

---

## 3. Teknik Anti-Blank di Ruang Ujian

### Jika Tiba-tiba Panik atau Blank

1. **Tarik napas dalam:** 4 hitungan masuk, tahan 4, keluar 4
2. **Baca ulang soal** dari awal dengan pelan
3. **Eliminasi 2 pilihan terburuk** dulu
4. **Pilih dari yang tersisa** — jangan biarkan kosong

### Jika Waktu Hampir Habis

- Sisa < 5 menit dan masih ada soal kosong?
- → **Isi semua dengan satu pilihan apapun!**
- Di CAT: tidak menjawab = 0, menjawab pun dapat minimal 1 (TKP) atau 0 tapi tidak rugi

---

## 4. Checklist Terakhir Sebelum Tes

### Dokumen & Perlengkapan
- [ ] Kartu peserta ujian (print/digital sesuai instruksi)
- [ ] KTP asli + fotokopi
- [ ] Surat keterangan lain jika diminta
- [ ] Tahu alamat dan rute lokasi ujian
- [ ] Estimasi waktu tempuh (tambah 30-45 menit buffer)

### Mental & Fisik
- [ ] Tidur cukup malam sebelumnya
- [ ] Sarapan bergizi hari-H
- [ ] Berpakaian sesuai ketentuan
- [ ] Tiba 30 menit sebelum pendaftaran dibuka

### Di Ruang Ujian
- [ ] Baca instruksi sistem CAT dengan teliti
- [ ] Gunakan 2-3 menit pertama untuk orientasi antarmuka
- [ ] Ingat urutan: TWK → TIU → TKP
- [ ] Semua soal dijawab sebelum waktu habis

---

## 5. Target Skor Aman (Referensi)

| Subtes | Nilai Min Standar | Target Aman | Keterangan |
|--------|------------------|-------------|------------|
| TWK | 65 | ≥ 75 | 15/30 soal benar |
| TIU | 80 | ≥ 90 | 18/35 soal benar |
| TKP | 166 | ≥ 175 | rata-rata 3.9/soal |
| **Total** | **311** | **≥ 340** | *berubah tiap tahun* |

> ⚠️ Selalu cek pengumuman resmi BKN untuk passing grade terbaru.

---

## 6. Pesan Terakhir 🇮🇩

Kamu sudah menempuh **17 hari perjalanan** yang tidak mudah.

Dalam 17 hari ini kamu sudah:
- ✅ Kuasai materi TWK, TIU, dan TKP secara sistematis
- ✅ Latihan ratusan soal
- ✅ Kuasai trik A.P.S. untuk tiap subtes
- ✅ Simulasi 2 tryout penuh
- ✅ Evaluasi dan perbaiki kelemahan

**Sekarang percayai prosesmu.**

---

> *"Bukan yang paling pintar yang lulus, tapi yang paling siap dan tidak panik di hari-H."*

**Selamat berjuang. Lulus CPNS bukan impian — itu rencana. 💪**
`;

// ============================================================
// CURRICULUM — 17 HARI
// ============================================================

export const CURRICULUM: DayData[] = [
  // FASE 1: TWK
  {
    id: 1, title: 'Belajar Materi TWK', subtitle: 'Pancasila, UUD 1945, NKRI & Bhinneka Tunggal Ika',
    type: 'belajar', phase: 1, icon: '📖', color: 'blue',
    highlight: 'Bangun fondasi wawasan kebangsaanmu dari nol',
    pdfSource: 'Buku Materi SAKTI TWK SKD CPNS.pdf',
    content: TWK_MATERI_CONTENT,
  },
  {
    id: 2, title: 'Praktik Soal TWK', subtitle: 'Asah feeling dan kecepatan dengan bank soal',
    type: 'praktik', phase: 1, icon: '✏️', color: 'blue',
    highlight: 'Latihan soal dengan timer — biasakan kondisi real',
    pdfSource: 'Bank Soal SAKTI TWK SKD CPNS.pdf',
    content: TWK_SOAL_CONTENT,
  },
  {
    id: 3, title: 'Evaluasi TWK', subtitle: 'Review hasil latihan, identifikasi titik lemah',
    type: 'evaluasi', phase: 1, icon: '📊', color: 'blue',
    highlight: 'Tahu dimana lemahmu = tahu harus fokus kemana',
    pdfSource: 'Kunci Jawaban Soal SAKTI TWK SKD CPNS.pdf',
    content: TWK_EVALUASI_CONTENT,
  },
  {
    id: 4, title: 'Trik A.P.S. TWK', subtitle: 'Analisis soal, pola praktik efektif, strategi skor maksimal',
    type: 'aps', phase: 1, icon: '⚡', color: 'blue',
    highlight: 'Strategi bukan sekadar hafal — ini cara sikat soal TWK',
    content: TWK_APS_CONTENT,
  },

  // FASE 2: TIU
  {
    id: 5, title: 'Belajar Materi TIU', subtitle: 'Verbal, numerik, figural — dari dasar',
    type: 'belajar', phase: 2, icon: '📖', color: 'green',
    highlight: 'TIU = passing grade tertinggi, wajib kuasai',
    pdfSource: 'Buku Materi SAKTI TIU SKD CPNS.pdf',
    content: TIU_MATERI_CONTENT,
  },
  {
    id: 6, title: 'Praktik Soal TIU', subtitle: 'Latihan soal dengan timer — biasakan kondisi real',
    type: 'praktik', phase: 2, icon: '✏️', color: 'green',
    highlight: 'Kecepatan adalah kunci di TIU — latihan berulang',
    pdfSource: 'Bank Soal SAKTI TIU SKD CPNS.pdf',
    content: TIU_SOAL_CONTENT,
  },
  {
    id: 7, title: 'Evaluasi TIU', subtitle: 'Analisis pola soal TIU yang sering muncul',
    type: 'evaluasi', phase: 2, icon: '📊', color: 'green',
    highlight: 'Bedah pola kesalahan — jangan ulangi yang sama',
    pdfSource: 'Kunci Jawaban Soal SAKTI TIU SKD CPNS.pdf',
    content: TIU_EVALUASI_CONTENT,
  },
  {
    id: 8, title: 'Trik A.P.S. TIU', subtitle: 'Pola soal numerik & verbal, eliminasi cepat, manajemen waktu',
    type: 'aps', phase: 2, icon: '⚡', color: 'green',
    highlight: 'Teknik skip-dan-kembali yang benar — hemat 10 menit',
    content: TIU_APS_CONTENT,
  },

  // FASE 3: TKP
  {
    id: 9, title: 'Belajar Materi TKP', subtitle: 'Cara berpikir seperti ASN ideal',
    type: 'belajar', phase: 3, icon: '📖', color: 'purple',
    highlight: 'TKP bukan tentang benar/salah — ini tentang karakter',
    pdfSource: 'Buku Materi SAKTI TKP SKD CPNS.pdf',
    content: TKP_MATERI_CONTENT,
  },
  {
    id: 10, title: 'Praktik Soal TKP', subtitle: 'Kenali pola jawaban skor tertinggi',
    type: 'praktik', phase: 3, icon: '✏️', color: 'purple',
    highlight: 'Latihan dengan perspektif ASN — bukan naluri pribadi',
    pdfSource: 'Bank Soal SAKTI TKP SKD CPNS.pdf',
    content: TKP_SOAL_CONTENT,
  },
  {
    id: 11, title: 'Evaluasi TKP', subtitle: 'Review dan finalisasi strategi TKP',
    type: 'evaluasi', phase: 3, icon: '📊', color: 'purple',
    highlight: 'Identifikasi jebakan yang sering kamu jatuh',
    pdfSource: 'Kunci Jawaban Soal SAKTI TKP SKD CPNS.pdf',
    content: TKP_EVALUASI_CONTENT,
  },
  {
    id: 12, title: 'Trik A.P.S. TKP', subtitle: 'Berpikir ASN ideal, pola skor tertinggi, jebakan umum',
    type: 'aps', phase: 3, icon: '⚡', color: 'purple',
    highlight: 'Mindset yang benar = skor TKP yang maksimal',
    content: TKP_APS_CONTENT,
  },

  // FASE 4: TRYOUT
  {
    id: 13, title: 'Tryout SKD Chapter 1', subtitle: 'Simulasi tes penuh seperti kondisi hari-H',
    type: 'tryout', phase: 4, icon: '🎯', color: 'red',
    highlight: '90 menit, 110 soal — kondisikan seperti tes sungguhan',
    pdfSource: 'Tryout Chapter 1 SKD CAT CPNS.pdf',
    content: TRYOUT1_CONTENT,
  },
  {
    id: 14, title: 'Evaluasi Tryout 1', subtitle: 'Bedah hasil tryout — benahi kelemahan spesifik',
    type: 'evaluasi', phase: 4, icon: '📊', color: 'red',
    highlight: 'Hitung skor, identifikasi pola, buat action plan',
    pdfSource: 'Kunci Jawaban Tryout Chapter 1 SKD CAT CPNS.pdf',
    content: EVALUASI1_CONTENT,
  },
  {
    id: 15, title: 'Tryout SKD Chapter 2', subtitle: 'Ukur progress setelah evaluasi',
    type: 'tryout', phase: 4, icon: '🎯', color: 'red',
    highlight: 'Buktikan perbaikanmu — apakah skor naik?',
    pdfSource: 'Tryout Chapter 2 SKD CAT CPNS.pdf',
    content: TRYOUT2_CONTENT,
  },
  {
    id: 16, title: 'Evaluasi Tryout 2', subtitle: 'Analisis final: progress dan kesiapan akhir',
    type: 'evaluasi', phase: 4, icon: '📊', color: 'red',
    highlight: 'Bandingkan dua tryout — kamu sudah siap?',
    pdfSource: 'Kunci Jawaban Tryout Chapter 2 SKD CAT CPNS.pdf',
    content: EVALUASI2_CONTENT,
  },

  // FASE 5: FINAL
  {
    id: 17, title: 'Strategi Final Hari-H', subtitle: 'Mental prep, manajemen waktu, checklist terakhir',
    type: 'strategi', phase: 5, icon: '🔥', color: 'orange',
    highlight: '17 hari telah berlalu — sekarang waktunya eksekusi',
    content: STRATEGI_FINAL_CONTENT,
  },
];

// ============================================================
// HELPERS
// ============================================================

export const getDayById = (id: number): DayData | undefined =>
  CURRICULUM.find(d => d.id === id);

export const getPhaseById = (id: PhaseId): PhaseData | undefined =>
  PHASES.find(p => p.id === id);

export const getDaysByPhase = (phaseId: PhaseId): DayData[] =>
  CURRICULUM.filter(d => d.phase === phaseId);

export const TYPE_LABELS: Record<DayType, string> = {
  belajar: 'Belajar',
  praktik: 'Praktik',
  evaluasi: 'Evaluasi',
  aps: 'A.P.S. Trik',
  tryout: 'Tryout',
  strategi: 'Strategi Final',
};

export const TYPE_ICONS: Record<DayType, string> = {
  belajar: '📖',
  praktik: '✏️',
  evaluasi: '📊',
  aps: '⚡',
  tryout: '🎯',
  strategi: '🔥',
};
