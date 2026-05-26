export interface PracticeQuestion {
  id: number;
  passage?: string;
  question: string;
  options: { key: string; text: string; score?: number }[];
  correctAnswer: string;
  explanation: string;
  category?: string;
}

export interface TWKSubsection {
  id: string;
  title: string;
  description: string;
  questionCount: number;
  subtests: TWKSubtest[];
}

export interface TWKSubtest {
  id: string;
  title: string;
  questions: PracticeQuestion[];
}

// Pilar Negara - Subtes 1 (50 soal)
const pilarNegaraSubtes1: PracticeQuestion[] = [
  {
    id: 1,
    question: "Seorang aparatur negara harus senantiasa berorientasi pada kepentingan rakyat dan wilayah tanah air secara utuh dan menyeluruh merupakan bentuk implementasi dari …",
    options: [
      { key: "A", text: "Falsafah Pancasila" },
      { key: "B", text: "Wawasan Nusantara" },
      { key: "C", text: "Wawasan Kebangsaan" },
      { key: "D", text: "Semangat nasionalisme" },
      { key: "E", text: "Integritas Nasional" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Implementasi wawasan nusantara harus menjadi pola yang mendasari cara berpikir, bersikap, dan bertindak dalam rangka menghadapi berbagai masalah kehidupan bermasyarakat, berbangsa, dan bernegara."
  },
  {
    id: 2,
    question: "Perubahan dalam sistem pemerintahan yang dilakukan oleh Presiden Jokowi dan Wakil Presiden Jusuf Kalla dalam rangka mencegah terjadinya inefisiensi adalah…",
    options: [
      { key: "A", text: "Bappenas tidak lagi berada di bawah Menko Perekonomian tapi di bawah Presiden" },
      { key: "B", text: "Melakukan sistem lelang jabatan untuk posisi-posisi penting" },
      { key: "C", text: "Melakukan penambahan waktu dwelling time" },
      { key: "D", text: "Pemberlakuan reshuffle kabinet" },
      { key: "E", text: "Pembatasan masa jabatan menteri" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Bappenas tidak lagi berada di bawah Menko Perekonomian tapi dibawah Presiden merupakan perubahan sistem pemerintahan untuk mencegah inefisiensi."
  },
  {
    id: 3,
    question: "Pembentukan program Pancakarya pada masa demokrasi parlementer ditujukan untuk mempercepat pembangunan dan mewujudkan makna yang terkandung dalam Pancasila yakni sila ke-…",
    options: [
      { key: "A", text: "I" },
      { key: "B", text: "II" },
      { key: "C", text: "III" },
      { key: "D", text: "IV" },
      { key: "E", text: "V" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pembentukan program Pancakarya bertujuan untuk mewujudkan makna persatuan Indonesia dalam sila ke-3 Pancasila."
  },
  {
    id: 4,
    question: "Tujuan dari dijadikannya Pancasila sebagai landasan idiil dalam menentukan politik nasional adalah …",
    options: [
      { key: "A", text: "Bangsa Indonesia dapat menjadi bangsa yang cinta damai" },
      { key: "B", text: "Bangsa Indonesia senantiasa berpijak pada paham kebangsaan" },
      { key: "C", text: "Bangsa Indonesia senantiasa siap siaga menghadapi ancaman" },
      { key: "D", text: "Bangsa Indonesia terdiri dari berbagai suku dan bahasa adalah satu kesatuan" },
      { key: "E", text: "Bangsa Indonesia dapat menjamin kepentingan bangsa dan negaranya di tengah-tengah perkembangan dunia" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Tujuan dijadikannya Pancasila sebagai landasan idiil adalah agar bangsa Indonesia dapat menjamin kepentingan bangsa dan negaranya di tengah-tengah perkembangan dunia."
  },
  {
    id: 5,
    question: "Paham yang memegang teguh hal-hal yang dibawa sejak kecil baik mengenai adat istiadat, kepercayaan, maupun tradisi adalah paham …",
    options: [
      { key: "A", text: "Chauvinisme" },
      { key: "B", text: "Primordialisme" },
      { key: "C", text: "Ekstrimisme" },
      { key: "D", text: "Etnosentrisme" },
      { key: "E", text: "Sukuisme" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Primordialisme adalah paham yang memegang teguh hal-hal yang dibawa sejak kecil baik mengenai adat istiadat, kepercayaan, maupun tradisi."
  },
  {
    id: 6,
    question: "Pancasila sebagai cita-cita dan tujuan bangsa Indonesia terdapat dalam pembukaan UUD 1945 alinea …",
    options: [
      { key: "A", text: "I" },
      { key: "B", text: "I dan II" },
      { key: "C", text: "II" },
      { key: "D", text: "II dan IV" },
      { key: "E", text: "III" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Pancasila sebagai cita-cita dan tujuan bangsa dirumuskan dan terkandung dalam UUD 1945 dalam alinea II dan IV."
  },
  {
    id: 7,
    question: "Apabila peraturan perundang-undangan yang sudah dan akan dibentuk menyimpang dari isi dan inti Pancasila maka peraturan tersebut akan batal demi hukum. Hal tersebut merupakan peran Pancasila sebagai … bagi peraturan perundang-undangan Indonesia.",
    options: [
      { key: "A", text: "Hukum tertinggi" },
      { key: "B", text: "Papan uji" },
      { key: "C", text: "Ideologi" },
      { key: "D", text: "Dasar negara" },
      { key: "E", text: "Filosofi" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Pancasila sebagai papan uji berarti setiap peraturan perundang-undangan harus sesuai dengan Pancasila."
  },
  {
    id: 8,
    question: "Dalam praktik kenegaraan kita, Teori Trias Politica oleh Montesque tidak bisa dilaksanakan secara murni sebab…",
    options: [
      { key: "A", text: "Badan yudikatif berdiri secara mandiri" },
      { key: "B", text: "Badan legislatif, eksekutif, dan yudikatif dalam melaksanakannya terpisah satu sama lain" },
      { key: "C", text: "Badan yudikatif dapat mengawasi badan eksekutif" },
      { key: "D", text: "Badan legislatif bertugas membuat undang-undang dengan melibatkan badan eksekutif" },
      { key: "E", text: "Badan eksekutif tidak berhak membuat rancangan undang-undang" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Trias Politica tidak murni diterapkan karena ada prinsip checks and balances, di mana Presiden juga berhak mengajukan RUU kepada DPR."
  },
  {
    id: 9,
    question: "Bentuk variasi dari sistem kuasi dan sistem presidensial murni dimana tugas pembuat undang-undang berada di bawah pengawasan rakyat yang mempunyai hak pilih disebut dengan sistem …",
    options: [
      { key: "A", text: "Parlementer" },
      { key: "B", text: "Referendum" },
      { key: "C", text: "Presidensial" },
      { key: "D", text: "Campuran" },
      { key: "E", text: "Demokrasi langsung" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Sistem referendum adalah bentuk variasi dari sistem kuasi dan sistem presidensial murni dimana tugas pembuat undang-undang berada di bawah pengawasan rakyat."
  },
  {
    id: 10,
    question: "Pembahasan mengenai latar belakang filosofi sebagai pemikiran pembinaan dan pengembangan wawasan nasional Indonesia ditinjau dari hal-hal berikut, KECUALI …",
    options: [
      { key: "A", text: "Falsafah Pancasila" },
      { key: "B", text: "Aspek kewilayahan Nusantara" },
      { key: "C", text: "Aspek sosial budaya bangsa Indonesia" },
      { key: "D", text: "Aspek Kesejarahan Indonesia" },
      { key: "E", text: "Aspek ekonomi Indonesia" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Latar belakang filosofi wawasan nasional Indonesia meliputi: Falsafah Pancasila, aspek kewilayahan, aspek sosial budaya, dan aspek kesejarahan."
  },
  {
    id: 11,
    question: "Tujuan geostrategi dalam rangka menunjang tugas pokok pemerintahan Indonesia meliputi hal berikut, KECUALI …",
    options: [
      { key: "A", text: "Menegakkan hukum dan ketertiban" },
      { key: "B", text: "Terwujudnya kesejahteraan dan kemakmuran" },
      { key: "C", text: "Terwujudnya keadilan hukum dan sosial" },
      { key: "D", text: "Meningkatkan pengaruh politik internasional" },
      { key: "E", text: "Terwujudnya pertahanan dan keamanan" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Tujuan geostrategi meliputi: menegakkan hukum, kesejahteraan, keadilan, pertahanan keamanan, dan kebebasan rakyat."
  },
  {
    id: 12,
    question: "Hubungan kausal-organis antara alinea keempat dalam pembukaan UUD 1945 dengan batang tubuh UUD 1945 meliputi hal berikut, KECUALI …",
    options: [
      { key: "A", text: "Penetapan tujuan negara Indonesia" },
      { key: "B", text: "Bahwa UUD 1945 ditentukan akan ada" },
      { key: "C", text: "Negara Indonesia berbentuk Republik" },
      { key: "D", text: "Penetapan dasar kerohanian Pancasila" },
      { key: "E", text: "Perjuangan pergerakan kemerdekaan" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Hubungan kausal-organis alinea keempat meliputi: tujuan negara, UUD, bentuk Republik, dan dasar Pancasila."
  },
  {
    id: 13,
    question: "Tidak menggunakan hak milik untuk bertentangan dengan atau merugikan kepentingan umum merupakan pengamalan pancasila sila ke-…",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" },
      { key: "E", text: "5" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Pengamalan sila ke-5 Keadilan Sosial Bagi Seluruh Rakyat Indonesia."
  },
  {
    id: 14,
    question: "Dampak negatif dari pembatalan KMB oleh Presiden Soekarno pada 3 Mei 1956 bagi Indonesia adalah …",
    options: [
      { key: "A", text: "Terhambatnya pembangunan nasional dan daerah" },
      { key: "B", text: "Munculnya berbagai gerakan separatisme kedaerahan" },
      { key: "C", text: "Upaya memerdekakan Irian Barat menemui jalan buntu" },
      { key: "D", text: "Meningkatnya kekuatan ekonomi pengusaha Cina di Indonesia" },
      { key: "E", text: "Berkurangnya investasi asing di Indonesia" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Pembatalan KMB mengakibatkan banyak pengusaha Belanda gulung tikar dan menjual perusahaannya kepada pengusaha Cina."
  },
  {
    id: 15,
    question: "Yang bukan merupakan kelemahan UUD 1945 secara substantif adalah …",
    options: [
      { key: "A", text: "UUD 1945 menempatkan presiden sebagai pusat kekuasaan dengan berbagai hak prerogatif" },
      { key: "B", text: "Rumusan ketentuan UUD 1945 sebagian besar bersifat sederhana, umum, bahkan ambigu" },
      { key: "C", text: "UUD 1945 terlalu menekankan pada semangat atau iktikad baik" },
      { key: "D", text: "UUD 1945 terlalu banyak memberi atribut kewenangan kepada legislatif" },
      { key: "E", text: "UUD 1945 sebagai pedoman penyelenggaraan berbangsa dan bernegara" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — UUD 1945 sebagai pedoman berbangsa dan bernegara adalah fungsi positif, bukan kelemahan substantif."
  },
  {
    id: 16,
    question: "Dalam pembukaan UUD 1945 alinea ke-4 termuat prinsip-prinsip serta pokok-pokok kaidah pembentukan negara Indonesia berikut, KECUALI …",
    options: [
      { key: "A", text: "Tujuan Negara" },
      { key: "B", text: "Ketentuan diadakannya UUD Negara" },
      { key: "C", text: "Bentuk Negara" },
      { key: "D", text: "Dasar filsafat Negara" },
      { key: "E", text: "Perjuangan pergerakan kemerdekaan" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Alinea ke-4 memuat: Tujuan Negara, UUD Negara, Bentuk Negara Republik, dan Dasar Pancasila."
  },
  {
    id: 17,
    question: "Isi dari Maklumat Wakil Presiden No. X tahun 1945 adalah…",
    options: [
      { key: "A", text: "Menetapkan DPRGR" },
      { key: "B", text: "Pembentukan delapan provinsi dan 10 karesidenan" },
      { key: "C", text: "Kembali kepada UUD 1945" },
      { key: "D", text: "Menetapkan MPRS" },
      { key: "E", text: "KNIP diserahi kekuasaan legislatif dan ikut serta membuat GBHN" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Maklumat Wakil Presiden No. X tahun 1945 berisi KNIP diserahi kekuasaan legislatif sebelum terbentuk MPR dan DPR."
  },
  {
    id: 18,
    question: "Salah satu jenis tata hukum di Indonesia yang mengatur tentang negara, struktur kelembagaan, hubungan hukum antar lembaga negara adalah hukum…",
    options: [
      { key: "A", text: "Pidana" },
      { key: "B", text: "Perdata" },
      { key: "C", text: "Formal" },
      { key: "D", text: "Tata negara" },
      { key: "E", text: "Administrasi negara" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Hukum Tata Negara mengatur tentang negara, struktur kelembagaan, dan hubungan hukum antar lembaga."
  },
  {
    id: 19,
    question: "Hukum yang mengatur hubungan antara Negara dengan alat kelengkapannya atau hubungan antara Negara dengan warganegara disebut dengan …",
    options: [
      { key: "A", text: "Hukum tata negara" },
      { key: "B", text: "Hukum publik" },
      { key: "C", text: "Hukum privat" },
      { key: "D", text: "Hukum doktrin" },
      { key: "E", text: "Hukum jurisprudensi" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Hukum publik mengatur hubungan antara Negara dengan alat kelengkapannya atau dengan warga negara."
  },
  {
    id: 20,
    question: "Makna yang paling tepat dari peran dan kedudukan Pancasila sebagai kepribadian bangsa adalah …",
    options: [
      { key: "A", text: "Menjadi norma dan pedoman seluruh kegiatan berbangsa dan bernegara" },
      { key: "B", text: "Menjadi dasar utama dan tertib hukum tertinggi yang mengikat" },
      { key: "C", text: "Menjadi konsensus bangsa yang tumbuh dan tertanam dalam diri setiap warga" },
      { key: "D", text: "Menjadi cita-cita luhur bangsa Indonesia" },
      { key: "E", text: "Menjadi landasan politik luar negeri Indonesia" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pancasila sebagai kepribadian bangsa berarti nilai-nilainya tumbuh dan tertanam dalam diri setiap warga Indonesia."
  },
  {
    id: 21,
    question: "Penjajahan dan perdagangan asing yang pernah terjadi di Indonesia di masa lalu mempengaruhi kondisi sosial Indonesia dan menyebabkan …",
    options: [
      { key: "A", text: "Keragaman ideologi politik" },
      { key: "B", text: "Keragaman agama" },
      { key: "C", text: "Keragaman bahasa daerah" },
      { key: "D", text: "Keragaman stratifikasi sosial" },
      { key: "E", text: "Keragaman adat budaya" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Perdagangan dan penjajahan asing menyebabkan masuknya berbagai agama ke Indonesia."
  },
  {
    id: 22,
    question: "Pada awal pengembangannya, isi konsep geostrategi Indonesia dimaknai sebagai strategi untuk …",
    options: [
      { key: "A", text: "Memperkuat kekuatan maritim di selatan Indonesia" },
      { key: "B", text: "Mengembangkan wawasan kekuatan kontinental" },
      { key: "C", text: "Mengawasi pulau-pulau di perbatasan" },
      { key: "D", text: "Menunjukkan kekuatan maritim Indonesia" },
      { key: "E", text: "Menghadapi ancaman komunis di Indocina" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Pada awalnya geostrategi Indonesia digagas untuk menghadapi ancaman komunis di Indocina."
  },
  {
    id: 23,
    question: "Prinsip-prinsip yang terkandung dalam Bhinneka Tunggal Ika adalah sebagai berikut, KECUALI…",
    options: [
      { key: "A", text: "Persaamaan dalam perbedaan" },
      { key: "B", text: "Tidak bersifat sektarian" },
      { key: "C", text: "Bersifat konvergen" },
      { key: "D", text: "Adanya pengakuan dan penerimaan cita-cita persatuan" },
      { key: "E", text: "Bersifat federasi" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Bhinneka Tunggal Ika bersifat konvergen (menyatu), bukan federasi (terpisah)."
  },
  {
    id: 24,
    question: "Kebijakan Presiden Abdurrahman Wahid untuk menghapus departemen penerangan disebabkan …",
    options: [
      { key: "A", text: "Dianggap memiliki tugas kerja yang tidak jelas" },
      { key: "B", text: "Mengurangi beban anggaran negara" },
      { key: "C", text: "Dianggap sebagai sarang korupsi" },
      { key: "D", text: "Dianggap sebagai media kampanye Orde Baru" },
      { key: "E", text: "Tidak optimalnya kinerja departemen" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Departemen Penerangan dihapus karena dianggap sebagai media kampanye rezim Orde Baru."
  },
  {
    id: 25,
    question: "Indonesia sebagai negara hukum dalam pembentukan tertib hukumnya harus berlandaskan pada prinsip berikut, KECUALI ...",
    options: [
      { key: "A", text: "Adanya kesatuan subyek" },
      { key: "B", text: "Adanya kesatuan obyek" },
      { key: "C", text: "Adanya kesatuan asas kerohanian" },
      { key: "D", text: "Adanya kesatuan daerah" },
      { key: "E", text: "Adanya kesatuan waktu" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Prinsip tertib hukum Indonesia: kesatuan subyek, asas kerohanian, daerah, dan waktu. Bukan kesatuan obyek."
  },
  {
    id: 26,
    question: "Tujuan utama dilaksanakannya Kongres Pemuda II pada tanggal 27-28 Oktober 1928 adalah …",
    options: [
      { key: "A", text: "Membentuk persatuan organisasi kepemudaan dalam bentuk fusi" },
      { key: "B", text: "Mempererat rasa persatuan antara sesama pemuda" },
      { key: "C", text: "Menyatukan organisasi kepemudaan yang ada" },
      { key: "D", text: "Memajukan kebudayaan Indonesia" },
      { key: "E", text: "Mendeklarasikan kemerdekaan Indonesia" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Kongres Pemuda II bertujuan menyatukan organisasi pemuda Indonesia di bawah satu badan nasional berbentuk fusi."
  },
  {
    id: 27,
    question: "Yang mencerminkan kedudukan aturan peralihan dalam UUD 1945 adalah …",
    options: [
      { key: "A", text: "Tidak boleh terjadi kekosongan hukum" },
      { key: "B", text: "Semua peraturan dan lembaga negara berlaku sepanjang hayat" },
      { key: "C", text: "Keputusan dapat ditetapkan pada waktu berikutnya" },
      { key: "D", text: "Memberikan batasan waktu peraturan yang tidak berlarut-larut" },
      { key: "E", text: "Aturan yang belum tertuang dapat dimuat dalam aturan tambahan" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Kedudukan aturan peralihan adalah agar jangan sampai terjadi kekosongan hukum."
  },
  {
    id: 28,
    question: "Tujuan Ir. Soekarno menuliskan artikel Indonesia Menggugat pada tahun 1930 adalah …",
    options: [
      { key: "A", text: "Menunjukkan kesengsaraan masyarakat Indonesia akibat kolonialisme" },
      { key: "B", text: "Membela diri atas tuduhan propaganda menggulingkan kekuasaan Belanda" },
      { key: "C", text: "Menyuarakan aspirasi kemerdekaan" },
      { key: "D", text: "Mengajak pribumi menentang kolonialisme" },
      { key: "E", text: "Mengkritik kebijakan pemerintahan Belanda" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Indonesia Menggugat adalah pidato pembelaan Soekarno saat persidangan di Landraad Bandung 1930."
  },
  {
    id: 29,
    question: "Salah satu alasan dilakukannya amandemen pada UUD 1945 adalah …",
    options: [
      { key: "A", text: "UUD 1945 membentuk struktur kenegaraan yang menjadikan Presiden sebagai kekuasaan tertinggi sehingga checks and balances tidak terjadi" },
      { key: "B", text: "UUD 1945 menggunakan sistem dominan yudikatif" },
      { key: "C", text: "UUD 1945 terlalu membatasi kekuasaan presiden" },
      { key: "D", text: "UUD 1945 tidak mengatur tentang HAM" },
      { key: "E", text: "UUD 1945 terlalu singkat dan tidak lengkap" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — UUD 1945 bersifat executive heavy dimana presiden menjadi pusat kekuasaan sehingga perlu diamandemen."
  },
  {
    id: 30,
    question: "Yang bukan merupakan contoh pengamalan sila ke-2 Pancasila dalam kehidupan sehari-hari adalah …",
    options: [
      { key: "A", text: "Menghargai karya orang lain yang bermanfaat bagi kemajuan bangsa" },
      { key: "B", text: "Mengembangkan sikap saling memberikan kesempatan pada pengusaha pribumi" },
      { key: "C", text: "Menyeimbangkan kelas pengusaha dari kalangan asing" },
      { key: "D", text: "Memberikan bantuan pelatihan bagi pengusaha pribumi" },
      { key: "E", text: "Memberikan bantuan modal gratis bagi pengusaha pribumi" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Menghargai karya orang lain mencerminkan sila ke-5, bukan sila ke-2."
  },
  {
    id: 31,
    question: "Perubahan mendasar mengenai MPR pada amandemen UUD keempat tahun 2002 adalah…",
    options: [
      { key: "A", text: "MPR tidak lagi menetapkan GBHN" },
      { key: "B", text: "MPR tidak lagi memegang dan melaksanakan kedaulatan rakyat" },
      { key: "C", text: "MPR bukan lagi sebagai lembaga tertinggi negara" },
      { key: "D", text: "MPR terdiri dari anggota DPR dan DPD" },
      { key: "E", text: "Semua jawaban benar" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Amandemen keempat menetapkan MPR terdiri dari anggota DPR dan DPD."
  },
  {
    id: 32,
    question: "Tujuan dari pembentukan sistem ekonomi gerakan Benteng pada masa kabinet Natsir adalah …",
    options: [
      { key: "A", text: "Mengubah struktur ekonomi nasional agar berlandaskan kekeluargaan" },
      { key: "B", text: "Mengubah struktur ekonomi kolonial menjadi ekonomi nasional" },
      { key: "C", text: "Meningkatkan ekspor hasil bumi Indonesia" },
      { key: "D", text: "Mengurangi ketergantungan impor" },
      { key: "E", text: "Memperkuat mata uang rupiah" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Sistem ekonomi Gerakan Benteng bertujuan mengubah struktur ekonomi kolonial menjadi ekonomi nasional."
  },
  {
    id: 33,
    question: "Awal mula masuknya Indonesia sebagai anggota UNESCO pada tahun 1950 disebabkan oleh keinginan Indonesia untuk …",
    options: [
      { key: "A", text: "Memerlukan metode pemberantasan buta huruf yang terbaru" },
      { key: "B", text: "Mempergunakan hasil penelitian modern terhadap penyakit tropis" },
      { key: "C", text: "Membantu PBB menciptakan ketertiban" },
      { key: "D", text: "Mewujudkan politik luar negeri bebas aktif" },
      { key: "E", text: "Mendapatkan pengakuan sebagai negara merdeka dan berdaulat" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Indonesia ingin mempergunakan hasil penelitian modern terhadap penyakit-penyakit tropis."
  },
  {
    id: 34,
    question: "Hubungan antara Bhineka Tunggal Ika dan Nasionalisme dalam paham kenegaraan Indonesia adalah …",
    options: [
      { key: "A", text: "Bhineka Tunggal Ika adalah simbol politik dari nasionalisme" },
      { key: "B", text: "Bhineka Tunggal Ika adalah jati diri nasionalisme kebangsaan" },
      { key: "C", text: "Bhineka Tunggal Ika adalah alat nasionalisme kebangsaan" },
      { key: "D", text: "Bhineka Tunggal Ika adalah semangat nasionalisme kebangsaan" },
      { key: "E", text: "Bhineka Tunggal Ika adalah prinsip nasionalisme kebangsaan" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Bhineka Tunggal Ika adalah alat untuk mencapai nasionalisme kebangsaan."
  },
  {
    id: 35,
    question: "Mewujudkan nasionalisme yang tinggi dari segala aspek kehidupan rakyat Indonesia yang mengutamakan kepentingan nasional merupakan tujuan dari…",
    options: [
      { key: "A", text: "Pembangunan nasional" },
      { key: "B", text: "Persatuan Indonesia" },
      { key: "C", text: "Wawasan kebangsaan" },
      { key: "D", text: "Wawasan nusantara" },
      { key: "E", text: "Tujuan nasional" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Tujuan wawasan nusantara adalah mewujudkan nasionalisme tinggi yang mengutamakan kepentingan nasional."
  },
  {
    id: 36,
    question: "Lembaga Pemerintah Non Departemen yang BUKAN merupakan bentuk kesatuan hubungan adalah…",
    options: [
      { key: "A", text: "Badan Kepegawaian Negara (BKN)" },
      { key: "B", text: "Badan Pemeriksa Keuangan (BPK)" },
      { key: "C", text: "Lembaga Ilmu Pengetahuan Indonesia (LIPI)" },
      { key: "D", text: "Badan Urusan Logistik (BULOG)" },
      { key: "E", text: "Badan Pengawas Keuangan dan Pembangunan (BPKP)" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — BPK bukan Lembaga Pemerintah Non Departemen, melainkan lembaga negara."
  },
  {
    id: 37,
    question: "Perilaku yang menggambarkan suasana dapat menghargai pendapat orang lain ada dalam pernyataan …",
    options: [
      { key: "A", text: "Menginterupsi pendapat calon pimpinan yang keliru" },
      { key: "B", text: "Mengikuti siaran berita televisi di malam hari" },
      { key: "C", text: "Menolak sanggahan atas usul yang kita lontarkan" },
      { key: "D", text: "Membicarakan kualitas calon presiden yang dijagokan" },
      { key: "E", text: "Mengangkat jari untuk minta waktu berbicara" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Menginterupsi pendapat yang keliru menunjukkan sikap menghargai dengan memberikan koreksi."
  },
  {
    id: 38,
    question: "Keadaan tertentu yang memungkinkan pemrakarsa menyusun RUU di luar prolegnas meliputi hal berikut, KECUALI …",
    options: [
      { key: "A", text: "Menetapkan Perpu menjadi UU" },
      { key: "B", text: "Pergantian kabinet pemerintahan" },
      { key: "C", text: "Melaksanakan putusan Mahkamah Konstitusi" },
      { key: "D", text: "Mengatasi keadaan luar biasa, konflik, atau bencana" },
      { key: "E", text: "Meratifikasi konvensi internasional" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Pergantian kabinet bukan merupakan keadaan tertentu untuk menyusun RUU di luar prolegnas."
  },
  {
    id: 39,
    question: "Pembukaan UUD 1945 dengan Proklamasi Kemerdekaan RI 17 Agustus 1945 termaktub dengan jelas dalam alinea ke-…",
    options: [
      { key: "A", text: "Pertama" },
      { key: "B", text: "Kedua" },
      { key: "C", text: "Ketiga" },
      { key: "D", text: "Keempat" },
      { key: "E", text: "Semua alinea" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pernyataan Proklamasi disebutkan kembali dalam alinea ketiga Pembukaan UUD 1945."
  },
  {
    id: 40,
    question: "Perbedaan Pancasila dengan ideologi lain dalam aspek pandangan terhadap individu dan masyarakat adalah …",
    options: [
      { key: "A", text: "Individu lebih penting daripada masyarakat" },
      { key: "B", text: "Masyarakat lebih penting daripada individu" },
      { key: "C", text: "Negara adalah yang utama" },
      { key: "D", text: "Individu dan masyarakat diakui dan saling terkait" },
      { key: "E", text: "Negara melakukan pemerataan dan keadilan distributif" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Pancasila mengakui keberadaan individu dan masyarakat yang saling terkait."
  },
  {
    id: 41,
    question: "Peran kebudayaan cetak dalam menumbuhkan embrio kebangsaan pada awal abad ke-20 adalah…",
    options: [
      { key: "A", text: "Mendapatkan simpatisan dari kalangan priyayi" },
      { key: "B", text: "Mempermudah kaum terdidik untuk memperoleh informasi" },
      { key: "C", text: "Memobilisasi pergerakan nasional di daerah-daerah" },
      { key: "D", text: "Memuat berita-berita propaganda radikal" },
      { key: "E", text: "Ikut memperjuangkan kebebasan pribumi" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Kebudayaan cetak mempermudah kaum terdidik memperoleh informasi dan membangun kesadaran nasional."
  },
  {
    id: 42,
    question: "Hubungan sila Keadilan Sosial Bagi Seluruh Rakyat Indonesia dengan pasal-pasal dalam UUD 1945 adalah pasal…",
    options: [
      { key: "A", text: "Pasal 29 ayat 1" },
      { key: "B", text: "Pasal 27" },
      { key: "C", text: "Pasal 1 ayat 1" },
      { key: "D", text: "Pasal 33" },
      { key: "E", text: "Pasal 28" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Pasal 33 UUD 1945 mengatur perekonomian nasional dan kesejahteraan sosial."
  },
  {
    id: 43,
    question: "Menyeimbangkan antara hak dan kewajiban merupakan pengamalan Pancasila sila ke-…",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" },
      { key: "E", text: "5" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Keseimbangan hak dan kewajiban adalah pengamalan sila ke-5 tentang keadilan sosial."
  },
  {
    id: 44,
    question: "UUD 1945 yang mengatur tentang pembentukan pemerintahan negara yang memenuhi berbagai persyaratan termaktub dalam alinea ke-…",
    options: [
      { key: "A", text: "Pertama" },
      { key: "B", text: "Kedua" },
      { key: "C", text: "Ketiga" },
      { key: "D", text: "Keempat" },
      { key: "E", text: "Pertama dan kedua" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Alinea keempat memuat pengaturan pembentukan pemerintahan negara."
  },
  {
    id: 45,
    question: "Pancasila tidak mengenal ajaran fasisme karena postulat dari ajaran fasisme adalah…",
    options: [
      { key: "A", text: "Material modern dan individualisme" },
      { key: "B", text: "Mengutamakan kegiatan-kegiatan individualis yang radikal" },
      { key: "C", text: "Pemusatan kekuatan kekuasaan pada beberapa orang/kelompok" },
      { key: "D", text: "Pemusatan kekuatan kekuasaan pada seseorang" },
      { key: "E", text: "Tidak adanya intervensi negara dalam perekonomian" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Fasisme menekankan pemusatan kekuasaan pada seseorang (diktator), bertentangan dengan Pancasila."
  },
  {
    id: 46,
    question: "Hubungan ideal antara pemimpin dan rakyat dalam paham negara integralistik Indonesia adalah…",
    options: [
      { key: "A", text: "Pemimpin sebagai penguasa mutlak" },
      { key: "B", text: "Rakyat sebagai pelayan pemimpin" },
      { key: "C", text: "Pemimpin dan rakyat merupakan kesatuan organik" },
      { key: "D", text: "Pemimpin dipilih oleh kelompok elite" },
      { key: "E", text: "Rakyat memiliki kekuasaan penuh" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Negara integralistik memandang pemimpin dan rakyat sebagai kesatuan organik."
  },
  {
    id: 47,
    question: "Kabinet Karya dibentuk pada tanggal…",
    options: [
      { key: "A", text: "9 April 1956" },
      { key: "B", text: "9 April 1957" },
      { key: "C", text: "17 Agustus 1957" },
      { key: "D", text: "5 Juli 1959" },
      { key: "E", text: "10 November 1957" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Kabinet Karya (Zaken Kabinet) dibentuk pada 9 April 1957."
  },
  {
    id: 48,
    question: "Bentuk demokrasi dimana rakyat memilih wakil-wakilnya untuk duduk dalam lembaga perwakilan disebut…",
    options: [
      { key: "A", text: "Demokrasi langsung" },
      { key: "B", text: "Demokrasi tidak langsung" },
      { key: "C", text: "Demokrasi terpimpin" },
      { key: "D", text: "Demokrasi liberal" },
      { key: "E", text: "Demokrasi parlementer" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Demokrasi tidak langsung/perwakilan adalah sistem dimana rakyat memilih wakil-wakilnya."
  },
  {
    id: 49,
    question: "Yang BUKAN merupakan fungsi mutlak Negara Kesatuan Republik Indonesia adalah…",
    options: [
      { key: "A", text: "Mengusahakan kesejahteraan dan kemakmuran rakyat" },
      { key: "B", text: "Menegakkan keadilan melalui badan peradilan" },
      { key: "C", text: "Melaksanakan penertiban" },
      { key: "D", text: "Pertahanan untuk menjaga serangan dari luar" },
      { key: "E", text: "Memperluas wilayah kekuasaan" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Memperluas wilayah kekuasaan bukan fungsi mutlak negara, bahkan bertentangan dengan hukum internasional."
  },
  {
    id: 50,
    question: "Variasi sistem pemerintahan presidensial di Indonesia ditandai dengan hal berikut, KECUALI…",
    options: [
      { key: "A", text: "Presiden dalam mengeluarkan kebijakan tertentu perlu pertimbangan dari DPR" },
      { key: "B", text: "Parlemen mendapat kekuasaan lebih besar dalam membentuk undang-undang" },
      { key: "C", text: "Presiden sewaktu-waktu bisa diberhentikan oleh MPR" },
      { key: "D", text: "Presiden dalam mengangkat pejabat negara perlu persetujuan DPR" },
      { key: "E", text: "Presiden dapat membubarkan parlemen" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Dalam sistem presidensial Indonesia, Presiden tidak dapat membubarkan parlemen."
  }
];

// Pilar Negara - Subtes 2 (50 soal)
const pilarNegaraSubtes2: PracticeQuestion[] = [
  {
    id: 1,
    question: "Kemajemukan mata pencaharian masyarakat Indonesia secara sosial ekonomi terjadi karena dilatarbelakangi oleh …",
    options: [
      { key: "A", text: "Kontak sosial dan jumlah penduduk" },
      { key: "B", text: "Isolasi geografi dan kepulauan" },
      { key: "C", text: "Iklim dan struktur tanah yang berbeda" },
      { key: "D", text: "Luas wilayah yang berbeda-beda" },
      { key: "E", text: "Keragaman budaya dan potensi alam" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Kemajemukan mata pencaharian dipengaruhi oleh keragaman budaya dan potensi alam di berbagai daerah."
  },
  {
    id: 2,
    question: "Yang bukan merupakan contoh pelaksanaan politik luar negeri bebas aktif berdasarkan Pancasila adalah …",
    options: [
      { key: "A", text: "Pengiriman pasukan perdamaian ke daerah konflik" },
      { key: "B", text: "Meningkatkan perlindungan WNI di luar negeri" },
      { key: "C", text: "Bergabung dengan pakta pertahanan negara besar" },
      { key: "D", text: "Menjalin hubungan diplomasi dengan semua negara" },
      { key: "E", text: "Berpartisipasi dalam organisasi internasional" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Bergabung dengan pakta pertahanan negara besar bertentangan dengan prinsip bebas aktif."
  },
  {
    id: 3,
    question: "Yang bukan termasuk dalam lembaga eksekutif, yudikatif, maupun legislatif setelah amandemen UUD 1945 adalah …",
    options: [
      { key: "A", text: "Komisi Yudisial" },
      { key: "B", text: "TNI" },
      { key: "C", text: "MA" },
      { key: "D", text: "DPD" },
      { key: "E", text: "KPU" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — KPU adalah lembaga independen penyelenggara pemilu, bukan bagian dari trias politica."
  },
  {
    id: 4,
    question: "Pembukaan UUD NRI Tahun 1945 yang mengandung pengertian bahwa negara mengatasi segala paham golongan terdapat dalam alinea … dan mencerminkan sila ke … Pancasila.",
    options: [
      { key: "A", text: "I, sila ke 2" },
      { key: "B", text: "III, sila ke 1" },
      { key: "C", text: "I, sila ke 3" },
      { key: "D", text: "II, sila ke 2" },
      { key: "E", text: "III, sila ke 3" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Alinea III mencerminkan sila ke-3 tentang Persatuan Indonesia."
  },
  {
    id: 5,
    question: "Secara garis besar materi batang tubuh UUD 1945 dapat dibedakan menjadi …",
    options: [
      { key: "A", text: "Pasal-pasal tentang sistem pemerintahan negara" },
      { key: "B", text: "Pasal-pasal tentang hubungan antar warga negara" },
      { key: "C", text: "Pasal-pasal tentang hak dan kewajiban warga negara" },
      { key: "D", text: "Pasal-pasal tentang hal keuangan" },
      { key: "E", text: "Semua jawaban benar" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Materi batang tubuh UUD 1945 mencakup semua hal tersebut."
  },
  // Adding more questions up to 50...
  {
    id: 6,
    question: "Negara Indonesia adalah negara hukum tercantum dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 1 ayat 1" },
      { key: "B", text: "Pasal 1 ayat 2" },
      { key: "C", text: "Pasal 1 ayat 3" },
      { key: "D", text: "Pasal 2 ayat 1" },
      { key: "E", text: "Pasal 3 ayat 1" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pasal 1 ayat 3 UUD 1945 menyatakan bahwa Negara Indonesia adalah negara hukum."
  },
  {
    id: 7,
    question: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD tercantum dalam pasal …",
    options: [
      { key: "A", text: "Pasal 1 ayat 1" },
      { key: "B", text: "Pasal 1 ayat 2" },
      { key: "C", text: "Pasal 1 ayat 3" },
      { key: "D", text: "Pasal 2 ayat 1" },
      { key: "E", text: "Pasal 3 ayat 1" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Pasal 1 ayat 2 UUD 1945 menyatakan kedaulatan berada di tangan rakyat."
  },
  {
    id: 8,
    question: "Indonesia menganut sistem pemerintahan …",
    options: [
      { key: "A", text: "Parlementer murni" },
      { key: "B", text: "Presidensial murni" },
      { key: "C", text: "Presidensial dengan variasi" },
      { key: "D", text: "Semi presidensial" },
      { key: "E", text: "Federal" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Indonesia menganut sistem presidensial dengan variasi sesuai UUD 1945."
  },
  {
    id: 9,
    question: "Lembaga negara yang berwenang menguji undang-undang terhadap UUD adalah …",
    options: [
      { key: "A", text: "Mahkamah Agung" },
      { key: "B", text: "Mahkamah Konstitusi" },
      { key: "C", text: "DPR" },
      { key: "D", text: "MPR" },
      { key: "E", text: "Presiden" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD 1945."
  },
  {
    id: 10,
    question: "Lembaga negara yang berwenang menguji peraturan di bawah undang-undang terhadap undang-undang adalah …",
    options: [
      { key: "A", text: "Mahkamah Agung" },
      { key: "B", text: "Mahkamah Konstitusi" },
      { key: "C", text: "DPR" },
      { key: "D", text: "MPR" },
      { key: "E", text: "Presiden" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Mahkamah Agung berwenang menguji peraturan perundang-undangan di bawah UU terhadap UU."
  },
  {
    id: 11,
    question: "Presiden tidak dapat membubarkan DPR merupakan ciri dari sistem …",
    options: [
      { key: "A", text: "Parlementer" },
      { key: "B", text: "Presidensial" },
      { key: "C", text: "Campuran" },
      { key: "D", text: "Liberal" },
      { key: "E", text: "Komunis" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Dalam sistem presidensial, presiden tidak dapat membubarkan parlemen."
  },
  {
    id: 12,
    question: "Menteri-menteri diangkat dan diberhentikan oleh presiden merupakan ciri dari sistem …",
    options: [
      { key: "A", text: "Parlementer" },
      { key: "B", text: "Presidensial" },
      { key: "C", text: "Campuran" },
      { key: "D", text: "Liberal" },
      { key: "E", text: "Referendum" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Dalam sistem presidensial, menteri diangkat dan bertanggung jawab kepada presiden."
  },
  {
    id: 13,
    question: "DPR mempunyai hak untuk mengajukan usul pemberhentian presiden kepada MPR, hal ini disebut hak …",
    options: [
      { key: "A", text: "Interpelasi" },
      { key: "B", text: "Angket" },
      { key: "C", text: "Menyatakan pendapat" },
      { key: "D", text: "Budget" },
      { key: "E", text: "Inisiatif" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Hak menyatakan pendapat DPR termasuk mengusulkan pemberhentian presiden ke MPR."
  },
  {
    id: 14,
    question: "Hak DPR untuk meminta keterangan kepada pemerintah mengenai kebijakan pemerintah disebut hak …",
    options: [
      { key: "A", text: "Interpelasi" },
      { key: "B", text: "Angket" },
      { key: "C", text: "Menyatakan pendapat" },
      { key: "D", text: "Budget" },
      { key: "E", text: "Inisiatif" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Hak interpelasi adalah hak DPR untuk meminta keterangan kepada pemerintah."
  },
  {
    id: 15,
    question: "Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan undang-undang disebut hak …",
    options: [
      { key: "A", text: "Interpelasi" },
      { key: "B", text: "Angket" },
      { key: "C", text: "Menyatakan pendapat" },
      { key: "D", text: "Budget" },
      { key: "E", text: "Inisiatif" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Hak angket adalah hak DPR untuk melakukan penyelidikan."
  },
  {
    id: 16,
    question: "Yang bukan merupakan fungsi DPR adalah …",
    options: [
      { key: "A", text: "Fungsi legislasi" },
      { key: "B", text: "Fungsi anggaran" },
      { key: "C", text: "Fungsi pengawasan" },
      { key: "D", text: "Fungsi yudikatif" },
      { key: "E", text: "Fungsi representasi" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Fungsi yudikatif adalah fungsi lembaga peradilan, bukan DPR."
  },
  {
    id: 17,
    question: "MPR berwenang mengubah dan menetapkan UUD, hal ini diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 1" },
      { key: "B", text: "Pasal 2" },
      { key: "C", text: "Pasal 3" },
      { key: "D", text: "Pasal 4" },
      { key: "E", text: "Pasal 5" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pasal 3 UUD 1945 mengatur kewenangan MPR mengubah dan menetapkan UUD."
  },
  {
    id: 18,
    question: "Anggota MPR terdiri dari anggota DPR dan anggota …",
    options: [
      { key: "A", text: "Utusan Daerah" },
      { key: "B", text: "Utusan Golongan" },
      { key: "C", text: "DPD" },
      { key: "D", text: "TNI/Polri" },
      { key: "E", text: "Presiden dan Wakil Presiden" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Setelah amandemen, anggota MPR terdiri dari anggota DPR dan DPD."
  },
  {
    id: 19,
    question: "Presiden RI dipilih langsung oleh rakyat untuk masa jabatan …",
    options: [
      { key: "A", text: "4 tahun" },
      { key: "B", text: "5 tahun" },
      { key: "C", text: "6 tahun" },
      { key: "D", text: "7 tahun" },
      { key: "E", text: "Seumur hidup" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Masa jabatan Presiden RI adalah 5 tahun dan dapat dipilih kembali untuk satu kali masa jabatan."
  },
  {
    id: 20,
    question: "Yang bukan merupakan tugas dan wewenang Presiden dalam bidang eksekutif adalah …",
    options: [
      { key: "A", text: "Menetapkan peraturan pemerintah" },
      { key: "B", text: "Mengangkat dan memberhentikan menteri" },
      { key: "C", text: "Menjalankan undang-undang" },
      { key: "D", text: "Mengajukan RUU kepada DPR" },
      { key: "E", text: "Menetapkan APBN" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — APBN ditetapkan dengan undang-undang yang disetujui DPR, bukan semata wewenang Presiden."
  },
  {
    id: 21,
    question: "Presiden memegang kekuasaan tertinggi atas Angkatan Darat, Angkatan Laut, dan Angkatan Udara tercantum dalam pasal …",
    options: [
      { key: "A", text: "Pasal 10" },
      { key: "B", text: "Pasal 11" },
      { key: "C", text: "Pasal 12" },
      { key: "D", text: "Pasal 13" },
      { key: "E", text: "Pasal 14" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Pasal 10 UUD 1945 menyatakan Presiden memegang kekuasaan tertinggi atas angkatan bersenjata."
  },
  {
    id: 22,
    question: "Presiden menyatakan keadaan bahaya tercantum dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 10" },
      { key: "B", text: "Pasal 11" },
      { key: "C", text: "Pasal 12" },
      { key: "D", text: "Pasal 13" },
      { key: "E", text: "Pasal 14" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pasal 12 UUD 1945 mengatur wewenang Presiden menyatakan keadaan bahaya."
  },
  {
    id: 23,
    question: "Yang bukan merupakan hak prerogatif Presiden adalah …",
    options: [
      { key: "A", text: "Memberi grasi" },
      { key: "B", text: "Memberi amnesti" },
      { key: "C", text: "Memberi abolisi" },
      { key: "D", text: "Memberi rehabilitasi" },
      { key: "E", text: "Mengangkat hakim agung" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Hakim agung diusulkan Komisi Yudisial dan disetujui DPR, bukan hak prerogatif Presiden."
  },
  {
    id: 24,
    question: "Grasi adalah …",
    options: [
      { key: "A", text: "Pengampunan yang diberikan presiden kepada orang yang telah dijatuhi hukuman" },
      { key: "B", text: "Pengampunan yang diberikan presiden kepada sekelompok orang" },
      { key: "C", text: "Penghapusan tuntutan pidana" },
      { key: "D", text: "Pemulihan nama baik" },
      { key: "E", text: "Pengurangan masa tahanan" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Grasi adalah pengampunan berupa pengurangan atau penghapusan hukuman kepada terpidana."
  },
  {
    id: 25,
    question: "Amnesti adalah …",
    options: [
      { key: "A", text: "Pengampunan yang diberikan presiden kepada orang yang telah dijatuhi hukuman" },
      { key: "B", text: "Pengampunan yang diberikan presiden kepada sekelompok orang yang terlibat tindak pidana politik" },
      { key: "C", text: "Penghapusan tuntutan pidana" },
      { key: "D", text: "Pemulihan nama baik" },
      { key: "E", text: "Pengurangan masa tahanan" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Amnesti adalah pengampunan presiden kepada sekelompok orang dalam tindak pidana politik."
  },
  {
    id: 26,
    question: "BPK adalah lembaga negara yang berwenang untuk …",
    options: [
      { key: "A", text: "Mengaudit keuangan negara" },
      { key: "B", text: "Menetapkan APBN" },
      { key: "C", text: "Mengesahkan APBN" },
      { key: "D", text: "Membuat kebijakan fiskal" },
      { key: "E", text: "Mengatur Bank Indonesia" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — BPK berwenang memeriksa pengelolaan dan tanggung jawab keuangan negara."
  },
  {
    id: 27,
    question: "Lembaga negara yang dibentuk untuk menjaga dan menegakkan kehormatan hakim adalah …",
    options: [
      { key: "A", text: "Mahkamah Agung" },
      { key: "B", text: "Mahkamah Konstitusi" },
      { key: "C", text: "Komisi Yudisial" },
      { key: "D", text: "DPR" },
      { key: "E", text: "MPR" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Komisi Yudisial berwenang menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."
  },
  {
    id: 28,
    question: "Warga negara Indonesia adalah …",
    options: [
      { key: "A", text: "Orang yang lahir di Indonesia" },
      { key: "B", text: "Orang-orang bangsa Indonesia asli dan orang asing yang disahkan UU sebagai warga negara" },
      { key: "C", text: "Orang yang tinggal di Indonesia" },
      { key: "D", text: "Orang yang bekerja di Indonesia" },
      { key: "E", text: "Orang yang punya KTP Indonesia" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Sesuai UUD 1945 pasal 26, warga negara adalah bangsa Indonesia asli dan orang asing yang disahkan UU."
  },
  {
    id: 29,
    question: "Hak dan kewajiban warga negara dalam upaya bela negara diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 27 ayat 1" },
      { key: "B", text: "Pasal 27 ayat 2" },
      { key: "C", text: "Pasal 27 ayat 3" },
      { key: "D", text: "Pasal 28" },
      { key: "E", text: "Pasal 29" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pasal 27 ayat 3 mengatur hak dan kewajiban warga negara dalam bela negara."
  },
  {
    id: 30,
    question: "Hak warga negara atas pekerjaan dan penghidupan yang layak diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 27 ayat 1" },
      { key: "B", text: "Pasal 27 ayat 2" },
      { key: "C", text: "Pasal 27 ayat 3" },
      { key: "D", text: "Pasal 28" },
      { key: "E", text: "Pasal 29" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Pasal 27 ayat 2 mengatur hak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan."
  },
  {
    id: 31,
    question: "Kebebasan berserikat dan berkumpul diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 27" },
      { key: "B", text: "Pasal 28" },
      { key: "C", text: "Pasal 29" },
      { key: "D", text: "Pasal 30" },
      { key: "E", text: "Pasal 31" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Pasal 28 UUD 1945 mengatur kemerdekaan berserikat dan berkumpul."
  },
  {
    id: 32,
    question: "Kebebasan beragama dan beribadah diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 27" },
      { key: "B", text: "Pasal 28" },
      { key: "C", text: "Pasal 29" },
      { key: "D", text: "Pasal 30" },
      { key: "E", text: "Pasal 31" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pasal 29 UUD 1945 mengatur kebebasan memeluk agama dan beribadah."
  },
  {
    id: 33,
    question: "Hak warga negara untuk mendapat pendidikan diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 28" },
      { key: "B", text: "Pasal 29" },
      { key: "C", text: "Pasal 30" },
      { key: "D", text: "Pasal 31" },
      { key: "E", text: "Pasal 32" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Pasal 31 UUD 1945 mengatur hak warga negara atas pendidikan."
  },
  {
    id: 34,
    question: "Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 31" },
      { key: "B", text: "Pasal 32" },
      { key: "C", text: "Pasal 33" },
      { key: "D", text: "Pasal 34" },
      { key: "E", text: "Pasal 35" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pasal 33 UUD 1945 mengatur sistem perekonomian nasional."
  },
  {
    id: 35,
    question: "Fakir miskin dan anak-anak terlantar dipelihara oleh negara diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 31" },
      { key: "B", text: "Pasal 32" },
      { key: "C", text: "Pasal 33" },
      { key: "D", text: "Pasal 34" },
      { key: "E", text: "Pasal 35" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Pasal 34 UUD 1945 mengatur tanggung jawab negara terhadap fakir miskin dan anak terlantar."
  },
  {
    id: 36,
    question: "Bendera Negara Indonesia adalah Sang Merah Putih diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 35" },
      { key: "B", text: "Pasal 36" },
      { key: "C", text: "Pasal 36A" },
      { key: "D", text: "Pasal 36B" },
      { key: "E", text: "Pasal 36C" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Pasal 35 UUD 1945 menetapkan bendera negara Indonesia adalah Sang Merah Putih."
  },
  {
    id: 37,
    question: "Bahasa Negara adalah Bahasa Indonesia diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 35" },
      { key: "B", text: "Pasal 36" },
      { key: "C", text: "Pasal 36A" },
      { key: "D", text: "Pasal 36B" },
      { key: "E", text: "Pasal 36C" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Pasal 36 UUD 1945 menetapkan bahasa negara adalah Bahasa Indonesia."
  },
  {
    id: 38,
    question: "Lambang Negara adalah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 35" },
      { key: "B", text: "Pasal 36" },
      { key: "C", text: "Pasal 36A" },
      { key: "D", text: "Pasal 36B" },
      { key: "E", text: "Pasal 36C" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pasal 36A UUD 1945 mengatur tentang lambang negara Garuda Pancasila."
  },
  {
    id: 39,
    question: "Lagu Kebangsaan adalah Indonesia Raya diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 35" },
      { key: "B", text: "Pasal 36" },
      { key: "C", text: "Pasal 36A" },
      { key: "D", text: "Pasal 36B" },
      { key: "E", text: "Pasal 36C" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Pasal 36B UUD 1945 menetapkan lagu kebangsaan adalah Indonesia Raya."
  },
  {
    id: 40,
    question: "Usul perubahan pasal-pasal UUD diajukan oleh sekurang-kurangnya … anggota MPR",
    options: [
      { key: "A", text: "1/2" },
      { key: "B", text: "1/3" },
      { key: "C", text: "1/4" },
      { key: "D", text: "2/3" },
      { key: "E", text: "3/4" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Usul perubahan UUD diajukan oleh sekurang-kurangnya 1/3 anggota MPR."
  },
  {
    id: 41,
    question: "Untuk mengubah UUD, sidang MPR dihadiri oleh sekurang-kurangnya … anggota MPR",
    options: [
      { key: "A", text: "1/2" },
      { key: "B", text: "1/3" },
      { key: "C", text: "1/4" },
      { key: "D", text: "2/3" },
      { key: "E", text: "3/4" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Sidang MPR untuk mengubah UUD harus dihadiri sekurang-kurangnya 2/3 anggota."
  },
  {
    id: 42,
    question: "Putusan untuk mengubah UUD dilakukan dengan persetujuan sekurang-kurangnya … anggota yang hadir",
    options: [
      { key: "A", text: "50% + 1" },
      { key: "B", text: "1/3" },
      { key: "C", text: "1/4" },
      { key: "D", text: "2/3" },
      { key: "E", text: "Seluruh anggota" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Putusan mengubah UUD diambil dengan persetujuan 50% + 1 anggota yang hadir."
  },
  {
    id: 43,
    question: "Yang tidak dapat dilakukan perubahan terhadap UUD 1945 adalah …",
    options: [
      { key: "A", text: "Pasal tentang HAM" },
      { key: "B", text: "Pasal tentang Presiden" },
      { key: "C", text: "Bentuk Negara Kesatuan" },
      { key: "D", text: "Pasal tentang DPR" },
      { key: "E", text: "Pasal tentang Pendidikan" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Pasal 37 ayat 5 UUD 1945 menyatakan bentuk NKRI tidak dapat dilakukan perubahan."
  },
  {
    id: 44,
    question: "UUD 1945 telah mengalami amandemen sebanyak …",
    options: [
      { key: "A", text: "2 kali" },
      { key: "B", text: "3 kali" },
      { key: "C", text: "4 kali" },
      { key: "D", text: "5 kali" },
      { key: "E", text: "6 kali" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — UUD 1945 telah diamandemen 4 kali (1999, 2000, 2001, 2002)."
  },
  {
    id: 45,
    question: "Amandemen pertama UUD 1945 dilakukan pada tahun …",
    options: [
      { key: "A", text: "1998" },
      { key: "B", text: "1999" },
      { key: "C", text: "2000" },
      { key: "D", text: "2001" },
      { key: "E", text: "2002" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Amandemen pertama UUD 1945 dilakukan pada 19 Oktober 1999."
  },
  {
    id: 46,
    question: "Wilayah Negara Kesatuan Republik Indonesia diatur dalam UUD 1945 pasal …",
    options: [
      { key: "A", text: "Pasal 23" },
      { key: "B", text: "Pasal 24" },
      { key: "C", text: "Pasal 25" },
      { key: "D", text: "Pasal 25A" },
      { key: "E", text: "Pasal 26" }
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: D — Pasal 25A UUD 1945 hasil amandemen mengatur tentang wilayah NKRI."
  },
  {
    id: 47,
    question: "Yang bukan merupakan asas-asas pemerintahan daerah adalah …",
    options: [
      { key: "A", text: "Desentralisasi" },
      { key: "B", text: "Dekonsentrasi" },
      { key: "C", text: "Tugas pembantuan" },
      { key: "D", text: "Otonomi daerah" },
      { key: "E", text: "Sentralisasi" }
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: E — Sentralisasi adalah pemusatan kekuasaan di pusat, bukan asas pemerintahan daerah."
  },
  {
    id: 48,
    question: "Penyerahan wewenang pemerintahan oleh pemerintah pusat kepada daerah otonom disebut …",
    options: [
      { key: "A", text: "Desentralisasi" },
      { key: "B", text: "Dekonsentrasi" },
      { key: "C", text: "Tugas pembantuan" },
      { key: "D", text: "Otonomi daerah" },
      { key: "E", text: "Delegasi" }
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: A — Desentralisasi adalah penyerahan wewenang pemerintahan kepada daerah otonom."
  },
  {
    id: 49,
    question: "Pelimpahan wewenang dari pemerintah pusat kepada gubernur sebagai wakil pemerintah disebut …",
    options: [
      { key: "A", text: "Desentralisasi" },
      { key: "B", text: "Dekonsentrasi" },
      { key: "C", text: "Tugas pembantuan" },
      { key: "D", text: "Otonomi daerah" },
      { key: "E", text: "Delegasi" }
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: B — Dekonsentrasi adalah pelimpahan wewenang kepada wakil pemerintah di daerah."
  },
  {
    id: 50,
    question: "Penugasan dari pemerintah pusat kepada daerah untuk melaksanakan tugas tertentu disebut …",
    options: [
      { key: "A", text: "Desentralisasi" },
      { key: "B", text: "Dekonsentrasi" },
      { key: "C", text: "Tugas pembantuan" },
      { key: "D", text: "Otonomi daerah" },
      { key: "E", text: "Mandat" }
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Pilar Negara (Pancasila, UUD 1945, Bhineka, NKRI) | SIKAT: C — Tugas pembantuan adalah penugasan dari pemerintah pusat kepada daerah untuk tugas tertentu."
  }
];


// Nasionalisme Data (Subtes 1 & 2)
const nasionalismeSubtes1: PracticeQuestion[] = [
  {
    id: 1,
    question: "Kesadaran nasiolisme purba di Indonesia salah satunya ditunjukkan dengan …",
    options: [
      { key: "A", text: "Munculnya berbagai organisasi keagamaan di daerah" },
      { key: "B", text: "Meleburnya paham kedaerahan menjadi satu kesadaran nasional" },
      { key: "C", text: "Perang melawan kolonialisme di berbagai daerah" },
      { key: "D", text: "Munculnya berbagai organisasi cendekiawan di berbagai daerah" },
      { key: "E", text: "Rasa tidak suka pada penjajahan oleh imperialisme Barat" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Kesadaran Nasionalisme Purba muncul ketika terjadi kolonialisme di nusantara yang ditandai dengan bermunculannya perang-perang yang bersifat lokal dari berbagai komunitas agama di daerah, seperti Perang Diponegoro di Jawa Tengah (1825-1830), Perang Paderi di Sumatera Barat (1821-1838), Perang Antasari di Banjarmasin (1859-1862), Perang Aceh (1873-1903) dan Jihad Cilegon (9-30 Juli 1888)."
  },
  {
    id: 2,
    question: "Kunci menuju negara demokratis terletak pada bagaimana mengembangkan toleransi kembar (twin tolerations) dalam konstruksi politik. Berikut ini merupakan salah satu perwujudan dari toleransi kembar dalam kehidupan berbangsa dan bernegara Indonesia adalah …",
    options: [
      { key: "A", text: "Institusi agama tidak bisa memaksaakan kebijakan publik kepada pemerintah yang telah dipilih secara demokratis" },
      { key: "B", text: "Negara tidak berpartisipasi secara aktif dalam membimbing, menyokong, memelihara, dan mengembangkan agama" },
      { key: "C", text: "Fungsi agama dibatasi hanya pada ruang privat saja, sementara negara memiliki fungsi pada ruang privat dan publik sekaligus" },
      { key: "D", text: "Institusi negara memiliki batasan dalam membuat kebijakan sesuai amanat konstitusi yang telah disepakati" },
      { key: "E", text: "Institusi agama formal dan negara memiliki hak prerogatif yang tidak saling bercampur" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Kunci membangun negara modern dan demokratis bukan pada ada tidaknya pemisah antara agama dan negara. Bagaimana membangun relasi agama dan negara dalam ketatanegaraan merupakan pilihan historis. Namun, kunci menuju negara demokratis terletak pada bagaimana mengembangkan toleransi kembar (twin tolerations) dalam konstruksi politik. Toleransi kembar adalah situasi ketika institusi agama dan negara menyadari batas otoritasnya lalu mengembangkan toleransi sesuai fungsinya masing-masing. Institusi-institusi negara harus bebas dalam membuat kebijakan sesuai amanat konstitusi yang disepakati. Sementara institusi agama tidak boleh memaksakan kebijakan publik kepada pemerintah yang telah dipilih secara demokratis. Sementara individu dan komunitas agama harus memiliki kebebasan penuh untuk menjalankan ibadah. Mereka juga harus bisa mengembangkan nilai-nilai agama dalam kehidupan bermasyarakat, termasuk mengembangkan organisasi masyarakat maupun partai politik, dengan mengindahkan aturan hukum yang berlaku."
  },
  {
    id: 3,
    question: "Upaya jangka panjang yang dapat dilakukan untuk mengantisipasi dampak negatif globalisasi terhadap nilai-nilai nasionalisme berikut ini adalah …",
    options: [
      { key: "A", text: "Mewujudkan supremasi hukum" },
      { key: "B", text: "Menggunakan produk berkualitas tinggi dari dalam negeri" },
      { key: "C", text: "Menanamkan dan mengamalkan nilai – nilai pancasila dengan sebaik – baiknya" },
      { key: "D", text: "Menanamkan dan melaksanakan ajaran agama dengan sebaik – baiknya." },
      { key: "E", text: "Selektif terhadap pengaruh globalisasi di bidang ideologi dan sosial budaya" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Berikut ini adalah langkah – langkah untuk mengantisipasi dampak negatif globalisasi terhadap nilai – nilai nasionalisme: a. Menumbuhkan semangat nasionalisme yang tangguh, misal semangat mencintai produk dalam negeri. b. Menanamkan dan mengamalkan nilai- nilai Pancasila dengan sebaik- baiknya. c. Menanamkan dan melaksanakan ajaran agama dengan sebaik- baiknya. d. Mewujudkan supremasi hukum, menerapkan dan menegakkan hukum dalam arti sebenar- benarnya dan seadil- adilnya. e. Selektif terhadap pengaruh globalisasi di bidang politik, ideologi, ekonomi, sosial budaya bangsa. Diantara pilihan jawaban yang disediakan, upaya jangka panjang yang paling tepat untuk mengatasi dampak globalisasi adalah menanamkan dan mengamalkan nilai-nilai Pancasila dalam diri generasi penerus bangsa."
  },
  {
    id: 4,
    question: "Munculnya nasionalisme dipengaruhi oleh hal-hal berikut, kecuali …",
    options: [
      { key: "A", text: "Magna Charta" },
      { key: "B", text: "Piagam Bill of Rights" },
      { key: "C", text: "Revolusi Prancis" },
      { key: "D", text: "Revolusi Cina" },
      { key: "E", text: "Pengaruh renaissance 86" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Munculnya nasionalisme dipengaruhi oleh hal-hal berikut. a. Magna Charta (1215) di Inggris yang kemudian menjadi akar demokrasi. b. Adanya Piagam Bill of Right (1689) di Inggris. c. Revolusi Perancis yang menumbuhkan demokrasi dan nasionalisme yang tercermin dalam semboyan revolusi liberte, egalite, fraternite yang berkembang ke seluruh Eropa. d. Pengaruh pemikiran dari renaissance."
  },
  {
    id: 5,
    question: "Globalisasi yang berkembang sangat cepat mempengaruhi berbagai bidang kehidupan masyarakat multikultural saat ini secara tidak langsung menyebabkan timbulnya disintegrasi bangsa dan berdampak pada …",
    options: [
      { key: "A", text: "Ketimpangan ekonomi" },
      { key: "B", text: "Perbedaan gaya hidup" },
      { key: "C", text: "Meningkatnya urbanisasi" },
      { key: "D", text: "Timbulnya konflik vertikal" },
      { key: "E", text: "Melemahnya idealisme primordialisme" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Berikut ini adalah beberapa dampak yang muncul akibat terjadinya disintegrasi pada suatu bangsa: a. Rusaknya integrasi sosial, hal ini disebabkan setiap orang lebih mementingkan kepentingan pribadi daripada kepentingan umum b. Timbulnya konflik sosial, kondisi ini dilakukan sebagai akibat ketidakpuasaan antara masyarakat satu dengan lainnya c. Tidak tercapainya pembangunan nasional, fakta ini menunjukan bahwa disintegrasi bangsa akan menjadi polemik bagi masyarakat dan sistem pemerintahan yang ada d. Terkendalanya Interaksi Sosial, keadaan ini muncul lantaran masyarakat seperti berpetak-petak dalam melakukan proses komunikasi. e. Terganggunya Hubungan Sosial, fenomena ini terjadi dengan serangkaian akibat yang menajdi penyebab setiap golongan mementingkan peran dan kekuasaannya masing-masing."
  },
  {
    id: 6,
    question: "Bentuk dari nasionalisme dimana negara mendapatkan kebenaran politik sebagai suatu hal yang alamiah dan juga ekspresi dari suatu bangsa atau ras merupakan pengertian dari …",
    options: [
      { key: "A", text: "Nasionalisme sipil" },
      { key: "B", text: "Nasionalisme romantis" },
      { key: "C", text: "Nasionalisme sosial" },
      { key: "D", text: "Nasionalisme kenegaraan" },
      { key: "E", text: "Nasionalisme etnis" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Nasionalime Romantik adalah nasionalisme dimana negara mendapatkan kebenaran politik sebagai yang alamiah atau organik dan juga ekspresi dari suatu bangsa atau ras."
  },
  {
    id: 7,
    question: "Pernyataan di bawah ini yang tidak termasuk ciri-ciri suasana toleransi yang tumbuh dan berkembang dalam masyarakat multikultural Indonesia adalah …",
    options: [
      { key: "A", text: "Membebaskan setiap orang untuk memilih dan menjalankan agamanya" },
      { key: "B", text: "Menghargai kehidupan pribadi setiap orang" },
      { key: "C", text: "Tidak memaksakan pendapat saat berada dalam rapat" },
      { key: "D", text: "Memberikan hak yang menjadi milik setiap individu" },
      { key: "E", text: "Melatih anak-anak muda untuk mengetahui kebudayaan daerah sendiri" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Pernyataan di bawah ini yang termasuk ciri-ciri suasana toleransi yang tumbuh dan berkembang dalam masyarakat multikultural Indonesia antara lain: a. Membebaskan setiap orang untuk memilih dan menjalankan agamanya b. Menghargai kehidupan pribadi setiap orang c. Tidak memaksakan pendapat saat berada dalam rapat d. Memberikan hak yang menjadi milik setiap individu 170"
  },
  {
    id: 8,
    question: "Masa moderat pergerakan nasional Indonesia berlangsung pada tahun …",
    options: [
      { key: "A", text: "1910 – 1920" },
      { key: "B", text: "1926 – 1940" },
      { key: "C", text: "1920 - 1932" },
      { key: "D", text: "1930 - 1942" },
      { key: "E", text: "1940 - 1954" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Organisasi-Organisasi yang muncul pada masa pergerakan nasional dapat dikatagorikan sebagai berikut: a. Masa pembentukan (1908 – 1920) berdiri organisasi seperti Budi Utomo, Sarekat Islam, dan Indische Partij. b. Masa radikal/nonkooperasi (1920 – 1930), berdiri organisasi seperti Partai Komunis Indonesia (PKI), Perhimpunan Indonesia (PI), dan Partai Nasional Indonesia (PNI). c. Masa moderat/kooperasi (1930 – 1942), berdiri organisasi seperti Parindra, Partindo, dan Gapi."
  },
  {
    id: 9,
    question: "Berikut ini yang bukan merupakan perbedaan-perbedaan horizontal dalam kemajemukan bangsa Indonesia adalah …",
    options: [
      { key: "A", text: "suku" },
      { key: "B", text: "agama" },
      { key: "C", text: "bahasa" },
      { key: "D", text: "ekonomi" },
      { key: "E", text: "hukum" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Pilihan jawaban di atas merupakan perbedaan-perbedaan horizontal dalam kemajemukan bangsa Indonesia, kecuali perbedaan tingkat ekonomi."
  },
  {
    id: 10,
    question: "Selain membicarakan persiapan Konferensi Asia Afrika, Konferensi Lima Negara di Colombo pada tanggal 20 April – 2 Mei 1954 bertujuan untuk…",
    options: [
      { key: "A", text: "Membahas persoalan yang terjadi di Vietnam" },
      { key: "B", text: "Mempersiapkan kontingen penjaga perdamaian lima negara ke Mesir" },
      { key: "C", text: "Membahas batas wilayah laut kelima negara" },
      { key: "D", text: "Membahas terusan Suez" },
      { key: "E", text: "Melanjutkan pembicaraan yang telah dilakukan dalam Konferensi Pancanegara di Bogor" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Konferensi Kolombo pada tanggal 20 April – 2 Mei 1954 membahas masalah Vietnam, sebagai persiapan untuk menghadapi Konferensi di Jenewa. Di samping itu Konferensi Kolombo secara aklamasi memutuskan akan mengadakan Konferensi Asia Afrika dan pemerintah Indonesia ditunjuk sebagai penyelenggaranya."
  },
  {
    id: 11,
    question: "Cinta tanah air dan bangsa dapat dibuktikan dengan cara …",
    options: [
      { key: "A", text: "Mengekspor semua hasil bumi Indonesia" },
      { key: "B", text: "Mengurangi impor produk agar devisa negara stabil 87" },
      { key: "C", text: "Menggunakan banyak produksi luar negeri karena kualitasnya lebih baik" },
      { key: "D", text: "Tidak bekerjasama dengan negara manapun dan melakukan proteksi" },
      { key: "E", text: "Menggunakan produk dalam negeri jika memang berkualitas" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Cinta tanah air dan bangsa dapat dibuktikan dengan cara-cara berikut ini: ⇒ Bangga menjadi orang Indonesia ⇒ Memakai produk dalam negeri ⇒ Menaati peraturan dan membayar pajak ⇒ Mengapresiasi kebudayaan nusantara ⇒ Mengurangi impor produk agar devisa negara stabil"
  },
  {
    id: 12,
    question: "Salah satu faktor yang mempermudah infiltrasi ISDV ke dalam tubuh SI adalah …",
    options: [
      { key: "A", text: "Dibukanya politik pintu terbuka oleh pemerintah" },
      { key: "B", text: "Semakin banyaknya rakyat yang pro ISDV paska PD II" },
      { key: "C", text: "Tidak diperbolehkannya keanggotaan multipartai" },
      { key: "D", text: "Koordinasi partai yang terbagibagi" },
      { key: "E", text: "Semakin populernya paham sosialisme—komunisme di nusantara" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Adapun faktor-faktor yang mempermudah infiltrasi ISDV ke dalam tubuh SI antar lain: a. Centraal Sarekat Islam (CSI) sebagai badan koordinasi pusat memiliki kekuasaan yang lemah sehingga tiap cabang SI bertindak sendiri-sendiri. b. Peraturan partai pada waktu itu memperbolehkan keanggotaan multipartai. c. Akibat dari Perang Dunia I, hasil panen padi yang jelek mengakibatkan membumbungnya harga-harga dan menurunnya upah karyawan perkebunan untuk mengimbangi kas pemerintah kolonial mengakibatkan dengan mudahnya rakyat memihak pada ISDV. d. Akibat kemiskinan yang semakin diderita rakyat semenjak Politik Pintu Terbuka (sistem liberal) dilaksanakan pemerintah kolonialis sejak tahun 1870 dan wabah pes yang melanda pada tahun 1917 di Semarang."
  },
  {
    id: 13,
    question: "Dimensi kedaulatan yang mempengaruhi tumbuh dan kembangnya nasionalisme di negara multikultural adalah …",
    options: [
      { key: "A", text: "Aspek fisik dan nonfisik" },
      { key: "B", text: "Aspek etika dan moral" },
      { key: "C", text: "Aspek ekonomi dan budaya" },
      { key: "D", text: "Aspek politik dan hukum" },
      { key: "E", text: "Aspek fisik dan batin" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Dua aspek kekuasaan yang mempengaruhi praktik tumbuh dan kembangnya nasionalisme adalah aspek kekuasaan fisik dan batin. 171"
  },
  {
    id: 14,
    question: "Semangat nasionalisme yang terkandung dalam Pasal 32 ayat (1) dan (2) Undang-ndang Dasar 1945 menitikberatkan nasionalisme di bidang …",
    options: [
      { key: "A", text: "budaya" },
      { key: "B", text: "sosial" },
      { key: "C", text: "ekonomi" },
      { key: "D", text: "politik" },
      { key: "E", text: "HAM" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Pasal 32 Undang-Undang Dasar 1945 mengandung semangat nasionalisme di bidang kebudayaan yang berbunyi: Pasal 32 ayat (1) Negara memajukan kebudayaan nasional Indonesia di tengah peradaban dunia dengan menjamin kebebasan masyarakat dalam memelihara dan mengembangkan nilai-nilai budayanya. Pasal 32 ayat (2) Negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional. Dari pasal tersebut kita sudah dapat mengetahui bahwa masyarakat Indonesia merupakan masyarakat dengan keanekaragaman yang kompleks."
  },
  {
    id: 15,
    question: "Berikut ini yang bukan manfaat keberagaman budaya Indonesia adalah …",
    options: [
      { key: "A", text: "Sebagai sumber pengetahuan dunia" },
      { key: "B", text: "Sebagai penanda identitas bangsa" },
      { key: "C", text: "Menumbuhkan sikap toleransi dalam diri masyarakat Indonesia" },
      { key: "D", text: "Sebagai alat pemersatu bangsa" },
      { key: "E", text: "Menguatkan rasa bangga diri terhadap kekayaan bangsa" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Manfaat keberagaman budaya Indonesia antara lain: a. Sumber pengetahuan dunia b. Sebagai tanda identitas bangsa di mata Internasional c. Memupuk rasa toleransi dan nasionalisme terhadap negara Indonesia d. Alat pemersatu bangsa"
  },
  {
    id: 16,
    question: "Organisasi perhimpunan partai-partai nasional yang menjadi cikal bakal dibentuknya Kongres Pemuda I dan II adalah …",
    options: [
      { key: "A", text: "PKKPI" },
      { key: "B", text: "PPPKI" },
      { key: "C", text: "PPPPI" },
      { key: "D", text: "PKPPI" },
      { key: "E", text: "PKPKI" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — PPPKI dibentuk di Bandung pada tanggal 17 – 18 Desember 1927. Beranggotakan organisasi-organisasi seperti Partai Sarekat Islam Indonesia (PSII), Budi Utomo (BU), PNI, Pasundan, Sumatranen Bond, Kaum Betawi, dan Kaum Studi Indonesia. Namun, penggabungan organisasi ini tidak berjalan dengan baik dan mengalami perpecahan di perjalanannya. Meski demikian, penggabungan berbagai organisasi ini telah membuka jalan bagi para pemuda Indonesia untuk melaksanakan Kongres Pemuda I dan II."
  },
  {
    id: 17,
    question: "Munculnya paham kedaerahan dalam kehidupan masyarakat majemuk karena kesamaan tempat lahir, tempat tinggal, agama, suku, dan keturunan menunjukkan munculnya gejala sosial …",
    options: [
      { key: "A", text: "Chauvinisme" },
      { key: "B", text: "Nasionalisme" },
      { key: "C", text: "Primordialisme" },
      { key: "D", text: "Sukuisme" },
      { key: "E", text: "Etnosentrisme" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Berkembangnya paham tradisional dalam kehidupan masyarakat yang majemuk, seperti kelompok-kelompok masyarakat yang terbentuk karena kesamaan tempat kelahiran, suku, agama, keturunan, merupakan gejala sosial yang menunjukkan primordialisme."
  },
  {
    id: 18,
    question: "Selain disebabkan oleh keluarnya Dr. Cipto Mangunkusumo dari organisasi, semakin lambannya gerak organisasi Budi Utomo juga disebabkan oleh …",
    options: [
      { key: "A", text: "Pembatasan kemajuan pendidikan di kalangan priyayi" },
      { key: "B", text: "Lebih mementingkan kepentingan kolonial" },
      { key: "C", text: "Pembatasan gerak organisasi pada bidang sosial pendidikan 88" },
      { key: "D", text: "Desakan kaum muda untuk terjun ke bidang politik" },
      { key: "E", text: "Menonjolnya kaum terpelajar yang lebih mengutamakan jabatan membuat kaum priyayi tersisih" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Adanya dua aliran dalam tubuh Budi Utomo menyebabkan Dr. Cipto Mangunkusumo yang mewakili kaum muda keluar dari keanggotaan. Selain itu, berikut ini ada beberapa faktor yang menyebabkan semakin lambannya Budi Utomo. a. Budi Utomo cenderung memajukan pendidikan untuk kalangan priyayi daripada penduduk umumnya. b. Lebih mementingkan pemerintah kolonial Belanda daripada kepentingan rakyat Indonesia. c. Menonjolnya kaum priyayi yang lebih mengutamakan jabatan menyebabkan kaum terpelajar tersisih. Ketika meletus Perang Dunia I tahun 1914, Budi Utomo mulai terjun dalam bidang politik. Pada tahun 1935 Budi Utomo mengadakan fusi ke dalam Partai Indonesia Raya (Parindra). Sejak itu Budi Utomo  terus mengalami kemerosotan dan mundur dari arena politik."
  },
  {
    id: 19,
    question: "Cita-cita Indische Partij adalah menumbuhkan semangat nasionalisme Indonesia. Beberapa butir dalam programnya adalah berikut ini, kecuali…",
    options: [
      { key: "A", text: "Pendidikan harus ditujukan untuk kepentingan ekonomi Hindia" },
      { key: "B", text: "Meningkatkan semangat persaudaraan dan chauvimisme" },
      { key: "C", text: "Berusaha untuk memperoleh persamaan hak bagi semua orang Hindia" },
      { key: "D", text: "Memperbesar pengaruh pro-Hindia dalam pemerintahan" },
      { key: "E", text: "Meresapkan cita-cita Nasional Hindia" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Cita-cita Indische Partij banyak disebarluaskan melalui surat kabar De Express. Di samping itu juga disusun program kerja sebagai berikut: ⇒ Menyerapkan cita-cita nasional Hindia (Indonesia). ⇒ Memberantas kesombongan sosial dalam pergaulan baik di bidang pemerintahan maupun kemasyarakatan. ⇒ Memberantas usaha-usaha yang membangkitkan kebencian antara agama yang satu dengan yang lain. ⇒ Memperbesar pengaruh pro-Hindia di lapangan pemerintahan. ⇒ Berusaha untuk mendapatkan persamaan hak bagi semua orang Hindia. ⇒ Dalam hal pengajaran, kegunaannya harus ditujukan untuk kepentingan ekonomi Hindia dan memperkuat mereka yang ekonominya lemah."
  },
  {
    id: 20,
    question: "Salah satu nilai dasar yang memiliki fungsi utama untuk menyediakan kontrol demokratis (peran demokratis); untuk mencegah korupsi dan penyalahgunaan kekuasaan (peran konstitusional); dan untuk meningkatkan efisiensi dan efektivitas (peran belajar) adalah nilai …",
    options: [
      { key: "A", text: "Tanggung jawab" },
      { key: "B", text: "Akuntabilitas" },
      { key: "C", text: "Integritas" },
      { key: "D", text: "Etika" },
      { key: "E", text: "Komitmen mutu" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Akuntabilitas publik memiliki tiga fungsi utama yaitu untuk menyediakan kontrol demokratis (peran demokratis); untuk mencegah korupsi dan penyalahgunaan kekuasaan (peran konstitusional); dan untuk meningkatkan efisiensi dan efektivitas (peran belajar)."
  },
  {
    id: 21,
    question: "Organisasi pergerakan wanita nasional tertua dan merupakan bagian dari Budi Utomo yang didirikan di Jakarta pada tahun 1912 dan bertujuan untuk memberikan bantuan, bimbingan dan penerangan kepada wanita-wanita pribumi dalam menuntut pelajaran dan dalam menyatakan pendapat di muka umum adalah organisasi…",
    options: [
      { key: "A", text: "Dana Kartini" },
      { key: "B", text: "Kautamaan Istri" },
      { key: "C", text: "Putri Mardika" },
      { key: "D", text: "Kerajinan Amal Setia" },
      { key: "E", text: "Aisyiyah" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Organisasi pergerakan wanita nasional tertua dan merupakan bagian dari Budi Utomo yang didirikan di Jakarta pada tahun 1912 dan bertujuan untuk memberikan bantuan, bimbingan dan penerangan kepada wanita-wanita pribumi dalam menuntut pelajaran dan dalam menyatakan pendapat di muka umum adalah organisasi Putri Mardika. Kegiatan di dalam organisasi ini antara lain memberikan beasiswa untuk menunjang pendidikan dan menerbitkan majalah wanita bulanan Putri Mardika. Tokoh-tokoh yang terlibat dalam organisasi ini adalah R.A Sabarudin, R.A Sutinah Joyopranoto, R.A Rukmini, dan Sadikun Tondokusumo."
  },
  {
    id: 22,
    question: "Nasionalisme Indonesia adalah nasionalisme yang memuliakan kemanusiaan universal dengan menjunjung tinggi persaudaraan, perdamaian, dan keadilan antar umat manusia merupakan tujuan nasionalisme yang bersumber dari sila ke- … Pancasila.",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" },
      { key: "E", text: "5" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Dalam sila ketiga Pancasila, tujuan nasionalisme yang berasal dari semangat gotong royong memiliki konsekwensi ke dalam dan keluar. Konsekwensi ke dalam menjadikan kemajemukan dan keanekaragaman budaya, suku, etnis, agama yang mewarnai kebangsaan Indonesia, tidak boleh dipandang sebagai hal negatif dan menjadi ancaman yang bisa saling menegaskan. Sebaliknya, hal itu perlu disikapi secara positif sebagai limpahan karunia yang bisa saling memperkaya khazanah budaya dan pengetahuan melalui proses penyerbukan budaya. Sementara konsekwensi keluar, menjadikan nasionalisme Indonesia sebagai semangat nasionalisme yang memuliakan kemanusiaan universal dengan menjunjung tinggi  persaudaraan, perdamaian, dan keadilan antar umat manusia."
  },
  {
    id: 23,
    question: "Berikut ini adalah manfaat wawasan nusantara sebagai geopolitik Indonesia, kecuali …",
    options: [
      { key: "A", text: "Diterima dan diakuinya konsepsi nusantara di forum internasional" },
      { key: "B", text: "Dijadikan salah satu sarana integrasi nasional" },
      { key: "C", text: "Terwujudnya perdamaian dan kerukunan di seluruh wilayah Indonesia" },
      { key: "D", text: "Pertambahan luas wilayah sebagai ruang hidup meningkatkan kesejahteraan rakyat." },
      { key: "E", text: "Meningkatkan keinginan diri untuk mempertahankan keutuhan wilayah Indonesia" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Manfaat wawasan nusantara sebagai geopolitik Indonesia: a. Diterima dan diakuinya konsepsi Nusantara di forum internasional. b. Wawasan Nusantara menjadi salah satu sarana integrasi nasional. c. Penerapan wawasan nusantara menghasilkan cara pandang tentang keutuhan wilayah nusantara yang perlu dipertahankan oleh bangsa Indonesia. d. Pertambahan luas wilayah sebagai ruang hidup memberikan potensi sumber daya yang besar bagi peningkatan kesejahteraan rakyat. e. Pertambahan luas wilayah teritorial Indonesia"
  },
  {
    id: 24,
    question: "Makna kebebasan beragama dalam Pasal 29 ayat 2 UUD 1945 diartikan sebagai… 89",
    options: [
      { key: "A", text: "Kebebasan untuk memilih dan berpindah agama sesuka hati" },
      { key: "B", text: "Kebebasan yang bersumber pada martabat manusia sebagai makhluk ciptaan Tuhan" },
      { key: "C", text: "Kebebasan beribadah dimanapun dan kapanpun tidak dibatasi" },
      { key: "D", text: "Kebebasan memilih atau tidak memilih salah satu agama resmi" },
      { key: "E", text: "Bebas menganut dan membentuk aliran baru keagamaan" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Pasal 29 UUD 1945 ayat 2 menyatakan negara menjamin kemerdekaan tiaptiap penduduk untuk memeluk agamanya masing-masing dan beribadah menurut agama dan kepercayaannya. Dalam hal ini, kebebasan beragama diartikan sebagai kebebasan yang bersumber pada martabat manusia sebagai makhluk ciptaan Tuhan."
  },
  {
    id: 25,
    question: "Sila Pancasila yang menjadi jiwa dari sila-sila lain dalam Pancasila sehingga melahirkan masyarakat Indonesia yang berkarakter, beretos kerja tinggi, dan memiliki kepercayaan diri untuk mengembangkan potensi diri dan kekayaan alam untuk kemakmuran bersama adalah sila ke-…",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" },
      { key: "E", text: "5" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Nilai-nilai ketuhanan diimplementasikan dengan cara mengembangkan etika sosial di masyarakat. Nilai-nilai ketuhanan menjiwai nilai-nilai lain yang dibutuhkan dalam kehidupan berbangsa dan bernegara seperti persatuan, kemanusiaan, permusyawaratan, dan keadilan sosial. Dalam hal ini nilai-nilai ketuhanan menjadi sila yang menjiwai sila-sila yang lain dalam Pancasila."
  },
  {
    id: 26,
    question: "Berikut ini yang termasuk nilai-nilai sosial politik yang dijadikan moral baru bagi masyarakat reformasi adalah …",
    options: [
      { key: "A", text: "Kesetaraan" },
      { key: "B", text: "Kejujuran" },
      { key: "C", text: "Kemakmuran" },
      { key: "D", text: "Pantang menyerah" },
      { key: "E", text: "Penguatan karakter" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Nilai-nilai sosial politik yang dijadikan moral baru masyarakat reformasi adalah: ⇒ Nilai toleransi ⇒ Nilai transparansi hukum dan kelembagaan ⇒ Nilai keadilan hukum ⇒ Nilai kejujuran dan komitmen ⇒ Nilai moral berdasarkan konsensus"
  },
  {
    id: 27,
    question: "Rekam jejak sejarah dimana para pendiri bangsa yang tergabung dalam BPUPKI, berupaya mencari titik temu diantara berbagai kutub yang saling berseberangan. Kebangsaan Indo-nesia berupaya untuk mencari persatuan dalam perbedaan menunjukkan bahwa dalam hal konteks kebangsaan Indonesia menganut perspektif ..",
    options: [
      { key: "A", text: "modernis" },
      { key: "B", text: "etnosimbolis" },
      { key: "C", text: "cultural-historis" },
      { key: "D", text: "perialis" },
      { key: "E", text: "politis-cultural" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Rekam jejak sejarah dimana para pendiri bangsa yang tergabung dalam BPUPK, berupaya mencari titik temu diantara berbagai kutub yang saling berseberangan. Kebangsaan Indo-nesia berupaya untuk mencari persatuan dalam perbedaan menunjukkan bahwa dalam hal konteks kebangsaan Indonesia menganut perspektif etnosimbolis. Kebangsaan Indonesia berupaya untuk mencari persatuan dalam perbedaan. Persatuan menghadirkan loyalitas baru dan kebaruan dalam bayangan komunitas politik, kode-kode solidaritas, dan institusi sosial politik. Perspektif etnosimbolis memadukan antara perspektif ‘modernis’ yang menekankan unsurunsur kebaruan dalam kebangsaan, dengan perspektif ‘primordialis’ dan ‘perenialis’ yang melihat keberlangsungan unsur-unsur lama dalam kebangsaan.  174"
  },
  {
    id: 28,
    question: "Berikut ini adalah peranan Indonesia dalam ASEAN, kecuali ...",
    options: [
      { key: "A", text: "Menjadi Penengah Antara MNFL dan Filipina" },
      { key: "B", text: "Menjadi Pusat Kesekretariatan ASEAN" },
      { key: "C", text: "Memberi Gagasan Mengenai Pembentukan Komunitas Keamanan" },
      { key: "D", text: "Pengiriman pasukan perdamaian ke Filipina dan Thailand" },
      { key: "E", text: "Menjadi Koordinator Dalam Beberapa KTT ASEAN Bersama Negara Luar" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Berikut ini adalah peranan Indonesia dalam ASEAN, antara lain: a. Menjadi Salah Satu Dari 5 Pendiri ASEAN b. Penyelenggara KTT ASEAN yang Pertama c. Menjadi Penengah Dalam Konflik Kamboja dan Vietnam d. Menjadi Penengah Antara MNFL dan Filipina e. Menjadi Pusat Kesekretariatan ASEAN f. Berpartisipasi dalam ajang olahraga kawasan Asia Tenggara, South East Asia Games g. Menjadi Pemimpin ASEAN pada tahun 2004 h. Memberi Gagasan Mengenai Pembentukan Komunitas Keamanan i. Memberi Gagasan Mengenai Pentingnya HAM j. Menjalin Kerjasama Dalam Bidang Akademis dengan Negara-negara di Kawasan Asia Tenggara k. Mendukung Terbentuknya Integrasi Perekonomian l. Menjadi Koordinator Dalam Beberapa KTT ASEAN Bersama Negara Luar"
  },
  {
    id: 29,
    question: "Salah satu akibat tidak seimbangnya prinsip internasionalisme dan nasionalisme dalam perkembangan globalisasi adalah …",
    options: [
      { key: "A", text: "Terabaikannya HAM di negaranegara berkembang" },
      { key: "B", text: "Menurunnya perekonomian di negara-negara berkembang" },
      { key: "C", text: "Makin dibatasinya kedaulatan suatu negara terhadap kepentingan internasional" },
      { key: "D", text: "Sulitnya memasarkan produk dalam negeri ke luar negeri" },
      { key: "E", text: "Meningkatnya lahan-lahan industri dan kerusakan lingkungan" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Salah satu akibat tidak seimbangnya prinsip internasionalisme dan nasionalisme dalam perkembangan globalisasi adalah timbulnya paham neo-liberalisme yang mengakibatkan kesenjangan pembangunan semakin melebar dan terabaikannya HAM terutama di negara-negara berkembang atau negaranegara dunia ketiga."
  },
  {
    id: 30,
    question: "Berakhirnya perang dingin tidak membuat organisasi Gerakan Non Blok kehilangan makna dan relevansinya karena kerjasama itu tetap diperlukan untuk  memperkuat posisi GNB terutama yang berhubungan dengan permasalahan…",
    options: [
      { key: "A", text: "Memajukan tata ekonomi dunia baru" },
      { key: "B", text: "Menyelesaikan persengketaan secara damai di seluruh belahan dunia" },
      { key: "C", text: "Perjuangan rakyat Afrika melawan pemerintah otoriter" },
      { key: "D", text: "Memperjuangkan tata dunia yang lebih demokratis dan adil terutama dalam isu HAM dan lingkungan antara negara maju dan berkembang" },
      { key: "E", text: "Pengurangan hutang yang dipinjam oleh negara berkembang dari negara maju atau lembaga internasional" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Berakhirnya perang dingin tidak membuat organisasi Gerakan Non Blok kehilangan makna dan relevansinya karena kerjasama itu tetap diperlukan untuk memperkuat posisi GNB terutama yang berhubungan dengan permasalahan untuk memperjuangkan tata dunia yang lebih demokratis dan adil terutama dalam isu HAM dan lingkungan antara negara maju dan berkembang."
  },
  {
    id: 31,
    question: "Berikut ini yang bukan merupakan latar belakang adanya wawasan nusantara dilihat dari falsafah Pancasila adalah …",
    options: [
      { key: "A", text: "Kemerdekaan sebagai hasil perjuangan seluruh rakyat Indonesia" },
      { key: "B", text: "Mengutamakan kepentingan umum daripada individu atau golongan" },
      { key: "C", text: "Penerapan hak asasi manusia" },
      { key: "D", text: "Pengambilan keputusan dengan musyawarah" },
      { key: "E", text: "Memberi kesempatan setiap pemeluk agama untuk beribadah" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Latar belakang wawasan nusantara jika dilihat dari Pancasila: a. Penerapan Hak Asasi Manusia b. Toleransi beragama c. Mengutamakan kepentingan umum d. Pengambilan keputusan dengan musyawarah"
  },
  {
    id: 32,
    question: "Saat terjadinya perang dingin paska PD II, semangat nasionalisme dengan prinsip kemanusiaan yang adil dan beradab dalam pergaulan antar bangsa ditunjukkan oleh Indonesia dengan cara …",
    options: [
      { key: "A", text: "Memihak blok timur karena memiliki akar budaya dan sejarah yang sama" },
      { key: "B", text: "Ikut aktif dalam mendukung Gerakan Non-Blok" },
      { key: "C", text: "Menjadi agen perdamaian diantara kedua blok yang berselisih" },
      { key: "D", text: "Mendukung tercetusnya Universal Declaration of Human Rights agar kedua pihak segera berdamai" },
      { key: "E", text: "Mengirimkan pasukan perdamaan dan bantuan kemanusiaan ke negara-negara yang tengah berperang" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Saat terjadinya perang dingin paska PD II, semangat nasionalisme dengan prinsip kemanusiaan yang adil dan beradab dalam pergaulan antar bangsa ditunjukkan oleh Indonesia dengan cara turut berperan aktif mendukung Gerakan Non Blok. Gerakan ini tidak terlibat dalam konfrontasi dua blok, karena berprinsip bahwa kedaulatan semua bangsa harus dihormati dan segala perselisihan internasional diselesaikan secara damai. 175"
  },
  {
    id: 33,
    question: "Istilah Indonesia digunakan pertama kali dalam surat kabar oleh seorang pelajar Indonesia yang bernama …, yaitu ketika ia mendirikan kantor berita di Belanda yang bernama Indonesisch Pers Bureau di tahun 1913",
    options: [
      { key: "A", text: "Soetomo" },
      { key: "B", text: "Douwes Dekker" },
      { key: "C", text: "Suwardi Suryaningrat" },
      { key: "D", text: "Ki Bagus Hadikusumo" },
      { key: "E", text: "Moh. Hatta" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Sejak tahun 1900 nama Indonesia menjadi lebih umum di lingkungan akademik luar Belanda. Golongan nasionalis Indonesia pun menggunakannya untuk ekspresi politik. Salah satunya adalah Adolf Bastian dari Universitas Berlin yang mengenalkan nama ini melalui buku Indonesien oder die Inseln des Malayischen Archipels, yang ditulis pada tahun 1884-1894. Sedangkan, pelajar Indonesia pertama yang menggunakan nama Indonesia adalah Suwardi Suryaningrat (Ki Hajar Dewantara), yang dia gunakan ketika mendirikan kantor berita di Belanda yang bernama Indonesisch Pers Bureau (1913)."
  },
  {
    id: 34,
    question: "Nilai-nilai ketuhanan yang mewarnai nasionalisme Indonesia menjadi pembeda gaya nasionalisme NKRI dengan negara-negara barat. Pandangan di atas sebagaimana diungkapkan oleh …",
    options: [
      { key: "A", text: "Ir. Soekarno" },
      { key: "B", text: "Mohamad Hatta" },
      { key: "C", text: "Agoes Salim" },
      { key: "D", text: "Soepomo" },
      { key: "E", text: "Moh. Yamin" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Mengingat besarnya pengaruh keagamaan dalam pem- bentukan bangsa Indonesia, nilai-nilai tentang ketuhanan mewarnai gagasan tentang kebangsaan. Agoes Salim, tokoh Sarekat Islam, mengkritik gagasan nasionalisme gaya Eropa yang meminggirkan nilai-nilai ketuhanan dengan mengagungkan keduniaan. Sementara Soekarno memandang nilai-nilai ketuhanan merupakan pembeda antara nasionalisme gaya Eropa dengan nasionalisme Indonesia. Demikianlah, nilai-nilai ketuhanan mewarnai kehidupan politik Indonesia."
  },
  {
    id: 35,
    question: "Pernyataan di bawah ini yang tidak termasuk salah satu penyebab munculnya konflik dalam suatu kehidupan berbangsa dan bernegara adalah …",
    options: [
      { key: "A", text: "Perbedaan individu" },
      { key: "B", text: "Perbedaan kebudayaan" },
      { key: "C", text: "Perbedaan status sosial" },
      { key: "D", text: "Perbedaan kepentingan antara individu dan kelompok 91" },
      { key: "E", text: "Perubahan nilai yang mendadak dan ekstrim" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Berikut ini adalah faktor-faktor penyebab terjadinya konflik di dalam suatu kehidupan berbangsa dan bernegara, yaitu: a. Perbedaan individu, yang meliputi perbedaan pendirian dan perasaan b. Perbedaan latar belakang kebudayaan c. Perbedaan kepentingan antara individu atau kelompok d. Perubahan-perubahan nilai yang cepat dan mendadak dalam masyarakat"
  },
  {
    id: 36,
    question: "Nasionalisme sangat penting dimiliki oleh setiap pegawai ASN, bukan hanya sekedar wawasan saja tetapi utamanya harus mampu mengaktualisasikan nasionalisme dalam menjalankan fungsi dan tugasnya sehingga setiap pegawai ASN…",
    options: [
      { key: "A", text: "memiliki karakter yang kuat dengan wawasan kebangsaan dan semangat patriotisme" },
      { key: "B", text: "memiliki orientasi berpikir mementingkan kepentingan publik, bangsa, dan negara" },
      { key: "C", text: "memiliki rasa cinta tanah air yang tinggi dan mampu menjalankan fungsinya sebagai pelayan publik yang berintegritas dan profesional" },
      { key: "D", text: "berperan aktif dalam mewujudkan kemajuan bangsa dan negara" },
      { key: "E", text: "memiliki orientasi berpikir yang luas yang berlandaskan pada nilainilai Pancasila" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Nasionalisme sangat penting dimiliki oleh setiap pegawai ASN. Bahkan tidak sekedar wawasan saja tetapi kemampuan mengaktualisasikan nasionalisme dalam menjalankan fungsi dan tugasnya merupakan hal yang lebih penting. Diharapkan dengan nasionalisme yang kuat, maka setiap pegawai ASN memiliki orientasi berpikir mementingkan kepentingan publik, bangsa dan negara. Pegawai ASN akan berpikir tidak lagi sektoral dangan mental blocknya, tetapi akan senantiasa mementingkan kepentingan yang lebih besar yakni bangsa dan negara."
  },
  {
    id: 37,
    question: "Dalam demokrasi permusyawaratan sebuah keputusan politik dikatakan benar jika …",
    options: [
      { key: "A", text: "Berorientasi pada urgensi jangka pendek" },
      { key: "B", text: "Bersifat parsial dengan melibatkan pendapat semua pihak secara inklusif" },
      { key: "C", text: "Didedikasikan untuk arah kepentingan tertentu" },
      { key: "D", text: "Adanya klaim dari masyarakat mayoritas" },
      { key: "E", text: "Didasarkan tidak pada subyektivitas ideologis semata" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Prasyarat keputusan politik dikatakan benar, antara lain: a. Harus didasarkan pada alasan rasionalisme dan keadilan, bukan subyektivitas ideologis atau kepentingan. b. Didedikasikan untuk kepentingan khalayak umum, bukan perseorangan atau kelompok. c. Berorientasi pada masa depan, bukan kepentingan jangka pendek  melalui akomodasi transaksional yang bersifat destruktif (toleransi negatif). d. Bersifat imparsial dengan melibatkan dan mempertimbangkan pendapat semua pihak (minoritas terkecil sekalipun) secara inklusif yang dapat menangkal dikte-dikte minoritas elit penguasa dan pengusaha serta klaim-klaim mayoritas."
  },
  {
    id: 38,
    question: "Pernyataan berikut ini yag tidak termasuk dalam makna nasionalisme adalah ….",
    options: [
      { key: "A", text: "Sebagai proses sejarah pembentukan nasionalitas sebagai unitunit politik" },
      { key: "B", text: "Sebagai teori, prinsip, atau implikasi ideal dalam proses sejarah masa lampau" },
      { key: "C", text: "Sebagai bentuk kepedulian terhadap kegiatan-kegiatan politik" },
      { key: "D", text: "Sebagai satu sentiment yang menunjukkan keadaan pikiran diantara satu nasionalitas" },
      { key: "E", text: "Sebagai suatu proses yang dinamis dan selalu mencari bentuk baru sesuai perkembangan haman" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Terdapat beberapa arti yang terkandung dalam nasionalisme yaitu: a. Sebagai proses sejarah aktual, yaitu proses sejarah pembentukan nasionalitas b. sebagai unit-unit politik, pembentukan suku dan imperium kelembagaan negara nasional modern. c. Sebagai suatu teori, prinsip atau implikasi ideal dalam proses sejarah aktual. d. Nasionalisme menaruh kepedulian terhadap kegiatan-kegitan politik, seperti kegiatan partai politik tertentu, penggabungan proses historis dan satu teori politik. e. Sebagai satu sentimen, yaitu menunjukkan keadaan pikiran di antara satu nasionalitas. f. Sebagai suatu proses yang dinamis dan selalu mencari bentuk baru sesuai perkembangan jaman."
  },
  {
    id: 39,
    question: "Diasingkannya pimpinan ketiga pimpinan Indische Partij oleh pemerintah Hindia Belanda berkaitan dengan kritik yang disampaikan ketiga tokoh IP yang salah satu isinya adalah …",
    options: [
      { key: "A", text: "Dicabutnya pasal II Regererings Reglement" },
      { key: "B", text: "Dibentuknya majelis perwakilan rakyat sejati" },
      { key: "C", text: "Kesewenang-wenangan Belanda terhadap rakyat pribumi" },
      { key: "D", text: "Keprihatinan para tokoh terhadap kesengsaraan rakyat Indonesia" },
      { key: "E", text: "Mendesak Ratu Wilhemina untuk mengijinkan para pribumi masuk ke dalam parlemen" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Diasingkannya pimpinan ketiga pimpinan Indische Partij oleh pemerintah Hindia Belanda berkaitan dengan kritik yang disampaikan ketiga tokoh IP yang berisi: a. Dicabutnya pasal III Regeerings Reglement b. Dibentuknya majelis perwakilah rakyat sejati c. Diberikannya kebebasan berpendapat di daerah jajahan"
  },
  {
    id: 40,
    question: "Paham Bhineka Tunggal Ika oleh Ir. Sujamto disebut sebagai Tantularisme, bukan sinkretisme yang berarti bahwa Bhineka Tunggal Ika adalah …",
    options: [
      { key: "A", text: "paham yang menggabungkan unsur-unsur menjadi satu unsur yang abstrak yang baru sehingga  tercapai keseimbangan dan keserasian" },
      { key: "B", text: "Paham yang membentuk unsur baru yang berbeda namun tetap menghargai keunikan unsur pembangunnya" },
      { key: "C", text: "Paham yang mengembangkan konsep baru dari unsur asli dengan unsur dari luar." },
      { key: "D", text: "Paham yang menolak terbentuknya unsur yang baru." },
      { key: "E", text: "Paham yang mengakui dan hidup berdampingan dengan keberadaan unsur-unsur lain secara harmonis" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Paham Bhineka Tunggal Ika oleh Ir. Sujamto disebut sebagai Tantularisme, bukan sinkretisme yang berarti bahwa Bhineka Tunggal Ika adalah paham yang mencoba untuk mengembangkan konsep baru dari unsur asli dengan unsur dari luar."
  },
  {
    id: 41,
    question: "Tujuan dilakukannya Petisi Soetardjo pada sidan Volsraad pada bulan Juli 1936 adalah …",
    options: [
      { key: "A", text: "Kesamaan hak antara pribumi dan bangsa Eropa" },
      { key: "B", text: "Pemberian kedaulatan atas Indonesia" },
      { key: "C", text: "Penerimaan Peranakan Eropa, Tionghoa, dan Arab sebagai anggota partai" },
      { key: "D", text: "Penerimaan peranakan Eropa, Tionghoa, dan Arab sebagai anggota Volksraad" },
      { key: "E", text: "Memperjuangkan kesejahteraan pribumi di bidang sosial ekonomi" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Petisi Soetarjo dicetuskan oleh Sutardjo Kartohadikusumo, Ketua Persatuan Pegawai Bestuur/ Pamongpraja Bumiputera. Petisi yang dikeluarkan dalam sidang Volksraad pada bulan Juli 1936 ini secara garis besar berisi tentang permohonan supaya diadakan suatu musyawarah antara wakil -wakil Indonesia dan Negeri Belanda di mana anggota-anggotanya mempunyai hak yang sama. Tujuannya adalah untuk menyusun suatu rencana yang isinya adalah pemberian kepada Indonesia suatu pemerintahan yang berdiri sendiri dalam batas pasal 1 Undang-undang Dasar Kerajaan Belanda."
  },
  {
    id: 42,
    question: "Setelah tahun 1923, asas perjuangan berbagai organisasi pergerakan nasional dalam melawan penjajahan berpedoman pada isi dari …",
    options: [
      { key: "A", text: "Petisi Soetardjo" },
      { key: "B", text: "Pembelaan Moh. Hatta yang berjudul Indonesia Vrij" },
      { key: "C", text: "Manifesto politik" },
      { key: "D", text: "Pidato Soekarno yang berjudul Indonesia Klaagtaan" },
      { key: "E", text: "Hasil Kongres GAPI I" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Setelah tahun 1923, rumusan Manifesto Politik yang dikeluarkan oleh Perhimpunan Indonesia dijadikan asas perju- angan berbagai organisasi pergerakan. Sebagai organisasi pertama yang mempopulerkan istilah Indonesia sebagai nama organisasi, asas ini dianggap sangat mewakili keadaan pergerakan nasional saat itu dan menjadi panutan bagi berbagai organisasi berikutnya."
  },
  {
    id: 43,
    question: "Terwujudnya masyarakat madani merupakan salah satu manfaat yang diperoleh jika masyarakat ikut andil dalam public policy. Diantara ciri-ciri masyarakat madani berikut ini, manakah yang tidak termasuk ciri masyarakat madani?",
    options: [
      { key: "A", text: "Terbentuk secara sukarela" },
      { key: "B", text: "Adanya ketergantungan satu sama lain" },
      { key: "C", text: "Tidak terikat nilai hukum yang ditetapkan" },
      { key: "D", text: "Bergantung pada negara, lembaga, atau organisasi tertentu" },
      { key: "E", text: "Berasal dari swasembada masyarakat" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Salah satu manfaat keikutsertaan masyarakat dalam kebijakan publik adalah terbentuknya masyarakat madani. Berikut ini yang merupakan ciri masyarakat madani adalah: a. Keswasembadaan. b. Keterikatan pada hukum/aturan yang telah disepakati bersama. c. Terbentuk secara sukarela. d. Memiliki kemandirian tinggi terhadap negara."
  },
  {
    id: 44,
    question: "Organisasi pergerakan buruh pertama di Indonesia, SS Bond didirikan untuk menggalang persatuan pegawai negeri di lingkungan …",
    options: [
      { key: "A", text: "guru dan sejawatnya" },
      { key: "B", text: "kedokteran" },
      { key: "C", text: "perkereta-apian" },
      { key: "D", text: "pekerjaan umum" },
      { key: "E", text: "pegadaian" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Organisasi pergerakan buruh pertama di Indonesia, SS Bond pada tahun 1905 didirikan untuk menggalang persatuan pegawai negeri di lingkungan perkerata-apian pemerintah."
  },
  {
    id: 45,
    question: "Berikut ini yang merupakan bentuk implementasi Bhineka Tunggal Ika dalam kehidupan masyarakat multikultural adalah …",
    options: [
      { key: "A", text: "Menghargai umat agama lain dengan mengikuti kegiatan hari besar agamanya" },
      { key: "B", text: "Berteman dengan orang-orang yang berbahasa sama dengan saya" },
      { key: "C", text: "Lebih berorientasi pada in-group daripada out-group" },
      { key: "D", text: "Mengembangkan sikap berkasih sayang diantara kelompok lain yang berbeda" },
      { key: "E", text: "Bersikap acuh pada kelompok lain yang berbeda  93" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Sikap yang sesuai dengan masyarakat multicultural yaitu memiliki pergaulan inklusif dengan kelompok lain yang berbeda, mengembangkan kebersamaan dan rasa kasih sayang pada kelompok lain yang berbeda, dan menghargai umat agama lain."
  },
  {
    id: 46,
    question: "Organisasi pergerakan nasional yang memiliki asas politik insidental dan dikenal karena berhasil mengganti istilah inlandeer menjadi Indonesier adalah …",
    options: [
      { key: "A", text: "Gerindo" },
      { key: "B", text: "GAPI" },
      { key: "C", text: "Partindo" },
      { key: "D", text: "Parindra" },
      { key: "E", text: "PNI" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Partai Indonesia Raya (Parindra) memiliki asas politik insidental yakni politik yang luwes, tidak berpegang pada asas kooperasi maupun nonkooperasi. Parindra berjuang agar wakil-wakil volksraad semakin bertambah sehingga suara yang berhubungan dengan upaya mencapai Indonesia merdeka semakin diperhatikan oleh pemerintah Belanda. Perjuangan Parindra dibuktikan dengan diubahnya istilah inlandeer menjadi Indonesier."
  },
  {
    id: 47,
    question: "Dengan diangkatnya Dirk Fock sebagai gubernur Hindia Belanda pada masa pergerakan nasional berbagai kebijakan yang bertujuan untuk meniadakan partai-partai radikal yang memiliki kegiatan-kegiatan perjuangan berikut, kecuali …",
    options: [
      { key: "A", text: "Menggembleng semangat nasionalisme melalui rapat umum dan surat kabar" },
      { key: "B", text: "Menuntut pemerintah kolonial agar memberikan kebebasan bergerak kepada partai" },
      { key: "C", text: "Mengecam pemerintah kolonial yang melakukan tindakan sewenang wenang" },
      { key: "D", text: "Menuntut pemerintah kolonial untuk mengijinkan pribumi duduk di parlemen" },
      { key: "E", text: "Melakukan aksi-aksi pemogokan di perusahan bentukan Belanda" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Dengan diangkatnya Dirk Fock sebagai gubernur Hindia Belanda pada masa pergerakan nasional berbagai kebijakan yang bertujuan untuk meniadakan partai-partai radikal yang memiliki kegiatan-kegiatan perjuangan berikut: a. Menggembleng semangat nasionalisme melalui rapat umum dan surat kabar b. Menuntut pemerintah kolonial agar memberikan kebebasan bergerak kepada partai c. Mengecam pemerintah kolonial yang melakukan tindakan sewenang wenang d. Melakukan aksi-aksi pemogokan di perusahan bentukan Belanda"
  },
  {
    id: 48,
    question: "Algemeene Studie Club di Bandung yang didirikan oleh Ir. Soekarno pada tahun 1925 telah mendorong para pemimpin lainnya untuk mendirikan partai politik dengan nama …",
    options: [
      { key: "A", text: "Perserikatan Nasional Indonesia" },
      { key: "B", text: "Partai Nasional Indonesia" },
      { key: "C", text: "Jong Java" },
      { key: "D", text: "Trikoro Dharmo" },
      { key: "E", text: "Indische Partij" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Algemeene Studie Club di Bandung yang didirikan oleh Ir. Soekarno pada tahun 1925 telah mendorong para pemimpin lainnya untuk mendirikan partai politik dengan nama Perserikatan Nasional Indonesia yang kemudian pada tahun 1928 Berganti nama dari Perserikatan Nasional Indonesia menjadi Partai Nasional Indonesia.  178"
  },
  {
    id: 49,
    question: "Akibat kegagalan Petisi Sutardjo, Parindra kemudian mengambil prakarsa untuk menggalang persatuan politik menuju pembentukan badan konsentrasi nasional yang disebut …",
    options: [
      { key: "A", text: "GAPI" },
      { key: "B", text: "Gerindo" },
      { key: "C", text: "KPI" },
      { key: "D", text: "PHI" },
      { key: "E", text: "Gaspi" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Akibat kegagalan Petisi Sutardjo, Parin-dra kemudian mengambil prakarsa untuk menggalang persatuan politik menuju pembentukan badan konsentrasi na-sional yang disebut Gabungan Politik Indonesia (GAPI)."
  },
  {
    id: 50,
    question: "Sikap menghormati dan keberagaman bangsa adalah sebagai berikut, kecuali …",
    options: [
      { key: "A", text: "Adanya kesadaran untuk menjaga keharmonisan keluarga" },
      { key: "B", text: "Penyelesaian permasalahan yang ada dengan musyawarah" },
      { key: "C", text: "Adanya kesadaran untuk mengutamakan kepentingan bersama diatas kepentingan pribadi" },
      { key: "D", text: "Terciptanya kerukunan seperti halnya dalam keluarga" },
      { key: "E", text: "Adanya semangat tolong menolong, kerjasama untuk menyelesaikan suatu masalah, dan kerja sama dalam memenuhi kebutuhan hidup 94" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Adanya kesadaran untuk menjaga keharmonisan keluarga bukan merupakan contoh sikap menghormati dan keberagaman bangsa."
  }
];

const nasionalismeSubtes2: PracticeQuestion[] = [
  {
    id: 1,
    question: "Berikut ini yang tidak termasuk karakteristik nasionalisme dari bangsa Indonesia adalah …",
    options: [
      { key: "A", text: "Adanya kesamaan asa keturunan" },
      { key: "B", text: "Adanya kesamaan nilai-nilai kepercayaan dan ketuhanan" },
      { key: "C", text: "Adanya kesamaan pola kebudayaan" },
      { key: "D", text: "Adanya kesamaan tempat tinggal" },
      { key: "E", text: "Adanya kesamaan cita-cita hidup bersama sebagai bangsa yang merdeka dan berdaulat" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Dilihat dari sejarahnya, menurut Risalah Sidang Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia (PPKI) bahwa karakteristik nasionalisme Indonesia antara lain: a. Persamaan asal keturunan bangsa (etnik), yaitu bangsa Indonesia berasal dari rumpun bangsa melayu yang merupakan bagian dari ras mongoloid dan kemudian diperkaya oleh variasi percampuran darah antar ras. b. Persamaan pola kebudayaan, terutama cara hidup sebagian sukusuku petani dan pelaut dengan segala adat istiadat dan lembaga sosialnya, manifestasi (perwujudan) persamaaan bahasa nasional, yaitu bahasa indonesia. c. Persamaan tempat tinggal yang disebut dengan nama khas tanah air, yakni tanah tumpah darah seluruh bangsa berwilayah dari sabang sampai merauke. d. Persaaan senasib kesejahteraanya, baik kejayaan bersama dimasa kejayankerajaan-kerajaaan besar jaman bahari sriwijaya dan majapahit, maupun penderitaan bersama dibawah dominasi penjajah asing. e. Persamaan cita-cita yakni persamaan cita-cita hidup bersama sebagai bangsa yang merdeka dan berdaulat serta mmembangun negara dalam ikatan persatuan indonesia yang berdasarkan pancasila dan UUD 1945."
  },
  {
    id: 2,
    question: "Rasa yang lahir secara alamiah karena adanya kebersamaan sosial yang tumbuh dari kebudayaan, sejarah, dan aspirasi perjuangan masa lampau, serta kebersamaan dalam menghadapi tantangan sejarah masa kini merupakan pengertian dari …",
    options: [
      { key: "A", text: "Kesadaran bernegara" },
      { key: "B", text: "Kesadaran berbangsa" },
      { key: "C", text: "Bhineka Tunggal Ika" },
      { key: "D", text: "Wawasan Nusantara" },
      { key: "E", text: "Wawasan kebangsaan" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Rasa kebangsaan adalah kesadaran berbangsa, yakni rasa yang lahir secara alamiah karena adanya kebersamaan sosial yang tumbuh dari kebudayaan, sejarah, dan aspirasi perjuangan masa lampau, serta kebersamaan dalam menghadapi tantangan sejarah masa kini."
  },
  {
    id: 3,
    question: "Faktor utama yang mempengaruhi pertumbuhan semangat nasionalisme di Indonesia sebelum kemerdekaan adalah …",
    options: [
      { key: "A", text: "Meningkatnya jumlah pendidik di wilayah Hindia Belanda" },
      { key: "B", text: "Berkembangnya bahasa Melayu sebagai bahasa persatuan" },
      { key: "C", text: "Munculnya berbagai dewandewan rakyat di daerah" },
      { key: "D", text: "Heterogenitas agama dan budaya" },
      { key: "E", text: "Pendidikan yang tersentralisasi" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Menurut Kahin terdapat beberapa faktor yang mempengaruhi pertumbuhan nasionalisme di Indonesia sebelum kemerdekaan yaitu: a. Homogenitas agama b. Perkembangan lingua franca (melayu) menjadi bahasa nasional yang dapat mempersatukan dan mampu merubah kecenderungan parochial menjadi nasional Indonesia c. Adanya dewan rakyat (Volksraad) di pusat  d. Berkembangnya media komunikasi massa e. Berkembangnya mobilitas penduduk di wilayah Hindia Belanda"
  },
  {
    id: 4,
    question: "Berikut ini dampak dari aksi-aksi perjuangan PNI Baru dan Partindo yang semakin agresif menyuarakan semangat nasionalismenya pada rakyat, kecuali …",
    options: [
      { key: "A", text: "Melarang adanya rapat partai secara nasional" },
      { key: "B", text: "Menangkap tokoh-tokoh pemimpin kedua partai" },
      { key: "C", text: "Meningkatkan pengawasan militer dalam rapat-rapat yang diadakan" },
      { key: "D", text: "Melarang pegawai negeri menjadi anggota kedua partai" },
      { key: "E", text: "Melarang penerbitan artikel-artikel yang berasal dari kedua partai" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Berikut ini dampak dari aksi-aksi perjuangan PNI Baru dan Partindo yang semakin agresif menyuarakan semangat nasionalismenya pada rakyat: a. Melarang adanya rapat partai secara nasional b. Menangkap tokoh-tokoh pemimpin kedua partai c. Meningkatkan pengawasan militer dalam rapat-rapat yang diadakan d. Melarang pegawai negeri menjadi anggota kedua partai"
  },
  {
    id: 5,
    question: "Prinsip nasionalisme yang diarahkan agar bangsa Indonesia senantiasa bangga sebagai bangsa Indonesia dan bertanah air Indonesia dan tidak merasa rendah diri merupakan nasionalisme yang berlandaskan pada …",
    options: [
      { key: "A", text: "Kepribadian bangsa Indonesia" },
      { key: "B", text: "Pancasila" },
      { key: "C", text: "Wawasan Kebangsaan" },
      { key: "D", text: "Pandangan Hidup Bangsa Indonesia" },
      { key: "E", text: "Sejarah Bangsa Indonesia" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Nasionalisme Pancasila adalah pandangan atau paham kecintaan manusia Indonesia terhadap bangsa dan tanah airnya yang didasarkan pada nilai-nilai Pancasila."
  },
  {
    id: 6,
    question: "Prinsip nasionalisme bangsa Indonesia dilandasi nilai-nilai Pancasila yang diarahkan agar bangsa Indonesia senantiasa menjunjung tinggi …",
    options: [
      { key: "A", text: "Sikap bangga pada kemajemukan dan saling mencintai antara manusia" },
      { key: "B", text: "Memiliki semangat patriotisme dan tribalisme yang kuat" },
      { key: "C", text: "Memandang bangsa sendiri sebagai bangsa terbaik dan tidak lebih rendah dari bangsa lainnya" },
      { key: "D", text: "Mengakui persamaan derajat, hak, dan kewajiban sesama manusia dalam kelompok yang sama 95" },
      { key: "E", text: "Sejarah kejayaan di masa lalu dan anti budaya asing" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Prinsip nasionalisme bangsa Indonesia dilandasi nilai-nilai Pancasila yang diarahkan agar bangsa Indonesia senantiasa menjunjung tinggi hal—hal berikut, a. Menempatkan persatuan kesatuan, kepentingan dan keselamatan bangsa dan negara di atas kepentingan pribadi atau kepentingan golongan b. Menunjukkan sikap rela berkorban demi kepentingan bangsa dan negara c. Bangga sebagai bangsa indonesia dan bertanah air indonesia serta tidak merasa rendah diri d. Mengakui persamaan derajat, persamaan hak dan kewajiban antara sesama manusia dan sesama bangsa e. Sikap bangga pada kemajemukan dan saling mencintai antara manusia"
  },
  {
    id: 7,
    question: "Semangat nasionalisme dengan berladaskan pada nilai-nilai penting Ketuhanan yang ditunjukkan pada sila pertama Pancasila dimasukkan dalam alinea ke … Pembukaan UUD 1945.",
    options: [
      { key: "A", text: "I" },
      { key: "B", text: "II" },
      { key: "C", text: "II dan III" },
      { key: "D", text: "III" },
      { key: "E", text: "IV" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Semangat nasionalisme dengan berladaskan pada nilai-nilai penting Ketuhanan yang ditunjukkan pada sila pertama Pancasila dibahas dalam sidang BPUPK yang diketuai oleh Soekarno. Panitia Sembilan (5 golongan kebagsaan dan 4 golongan Islam) yang dibentuk Soekarno bertugas untuk menyusun rancangan pembukaan Undang-Undang Dasar sebagai upaya mempertemukan pandangan antara dua golongan yang ada terkait dasar negara. Hal-hal mengenai nilai-nilai penting Ketuhanan dituangkan dalam alinea ketiga, “Atas berkat rahmat Allah Yang Maha Kuasa dan dengan didorongkan oleh keinginan luhur, supaya berkehidupan kebangsaan yang bebas…” Alinea ini mencerminkan pandangan kedua golongan tersebut."
  },
  {
    id: 8,
    question: "Prinsip-prinsip demokrasi yang dikembangkan di Indonesia adalah sebagai berikut, kecuali …",
    options: [
      { key: "A", text: "Pemerintahan berdasarkan konstitusi" },
      { key: "B", text: "Pembuatan kebijakan publik yang dibatasi" },
      { key: "C", text: "Peradilan yang bebas dari tekanan" },
      { key: "D", text: "Persamaan kedudukan di hadapan hukum" },
      { key: "E", text: "Terjaminnya hak asasi manusia" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Prinsip-prinsip demokrasi yang dikembangkan di Indonesia adalah sebagai berikut: a. Pemerintahan berdasarkan konstitusi b. Keterlibatan warga Negara dalam pembuatan public policy c. Peradilan yang bebas dan tidak memihak d. Kebebasan untuk berserikat dan mengajukan pendapat e. Pemilihan umum yang bebas, jujur, dan adil f. Terjaminnya hak asasi manusia g. Persamaan kedudukan di hadapan hukum h. Kebebasan media masa/ pers"
  },
  {
    id: 9,
    question: "Kegagalan dari Komisi Visman yang dibentuk oleh pemerintah Hindia Belanda untuk menjawab tuntutan GAPI salah satunya disebabkan oleh …",
    options: [
      { key: "A", text: "Komisi ini hanya menampung aspirasi masyarakat pro Belanda" },
      { key: "B", text: "Komisi ini hanya menjadi perantara antara Indonesia dengan Belanda" },
      { key: "C", text: "Komisi ini tidak mengakomodasi aspirasi masyarakat Peranakan" },
      { key: "D", text: "Komisi ini tidak menarik minat bangsawan pribumi" },
      { key: "E", text: "Komisi ini hanya fokus mengembangkan organisasi pro Belanda" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Gapi (Gabungan Politik Indonesia) yang dibentuk pada tanggal 21 Mei 1939 menuntut hak untuk menentukan nasib dan pemerintahan sendiri. Pada kongres yang pertama tanggal 4 Juli 1939 Gapi menuntut Indonesia berparlemen. Tuntutan GAPI dijawab Pemerintah dengan pembentukan Komisi Visman pada bulan Maret 1941. Komisi ini bertugas mengetahui keinginan kelompok masyarakat Indonesia dan perubahan pemerintahan yang diharapkan. Namun Komisi ini hanya menampung hasrat masayarakat Indonesia yang pro pemerintah dan masih menginginkan Indonesia tetapi dalam ikatan Kerajaan Belanda. Hasil penyelidikan Komisi Visman tidak memuaskan. Komisi hanya sekedar memberi angin atau berbasa-basi kepada kaum nasionalis Indonesia dan tidak sungguh-sungguh menanggapi perubahan ketatanegaraan Indonesia."
  },
  {
    id: 10,
    question: "Semangat nasionalisme yang dimiliki oleh setiap individu dengan disertai dengan demokrasi akan melahirkan tujuan dari negara bangsa itu sendiri yakni …",
    options: [
      { key: "A", text: "Terwujudnya masyarakat yang adil makmur materiil dan sprituil" },
      { key: "B", text: "Terwujudnya negara yang makmur sentosa sumber daya alamnya" },
      { key: "C", text: "Terwujudnya bangsa yang patriotik dan nasionalis" },
      { key: "D", text: "Terwujudnya negara yang aman sejahtera adil dan beradab" },
      { key: "E", text: "Terwujudnya ideologi Pancasila di setiap sendi kehidupan" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Ernest Gellner dalam bukunya Nations and Nationalism (1983) antara lain menulis bahwa ”nasionalisme melahirkan bangsa, sementara demokrasi melahirkan negara dan pemerintahan”, maka nasionalisme bersama demokrasi melahirkan negara bangsa (nation state) . Namun demokrasi bukan hanya sebagai alat tetapi sekaligus merupakan tujuan dari negara bangsa itu sendiri, yaitu mewujudkan masyarakat adil makmur material – spiritual bagi seluruh warga bangsa."
  },
  {
    id: 11,
    question: "Untuk mengukuhkan organisasinya, Budi Utomo menggelar kongres pada bulan Oktober 1908 di Yogyakarta dan menghasilkan kesepakatan sebagai berikut, kecuali …",
    options: [
      { key: "A", text: "Kegiatan organisasi difokuskan pada bidang pendidikan dan kebudayaan" },
      { key: "B", text: "Budi Utomo akan ikut berpartisipasi dalam kegiatan politik" },
      { key: "C", text: "Yogyakarta ditetapkan sebagai pusat organisasi" },
      { key: "D", text: "R.T. Tirtokusumo dipilih sebagai ketua Budi Utomo" },
      { key: "E", text: "Ruang gerak Budi Utomo dibatasi pada Pulau Jawa dan Madura" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Untuk menguatkan organisasinya, Budi Utomo menggelar kongres di Yogyakarta pada bulan Oktober 1908 dan menghasilkan kesepakatan sebagai berikut: a. Kegiatan Budi Utomo terutama difokuskan pada bidang pendidikan dan kebudayaan b. Budi Utomo tidak ikut dalam mengadakan kegiatan politik c. Yogyakarta ditetapkan sebagai pusat organisasi d. R.T. Tirtokusumo (Bupati Karanganyar) dipilih sebagai ketua Budi Utomo e. Ruang gerak Budi Utomo terbatas pada Pulau Jawa dan Madura"
  },
  {
    id: 12,
    question: "Dalam penerapan politik etis terkandung di dalamnya usaha memajukan pengajaran dan pendidikan bagi generasi muda di Indonesia mengalami berbagai kendala diantaranya adalah …",
    options: [
      { key: "A", text: "Kesadaran akan pentingnya pendidikan yang masih rendah" },
      { key: "B", text: "Kaum pribumi banyak yang menentang pendidikan gaya barat" },
      { key: "C", text: "Pendidikan hanya diprioritaskan untuk kaum priyayi 96" },
      { key: "D", text: "Terbatasnya sarana pendidikan di luar Jawa" },
      { key: "E", text: "Terbatasnya anggaran dana pendidikan" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Dalam penerapan politik etis terkandung di dalamnya usaha memajukan pengajaran dan pendidikan bagi generasi muda di Indonesia. Salah satu kendala dalam memajukan bidang pendidikan karena terbatasnya anggaran dana. Hal ini menimbulkan keprihatinan bagi dr.Wahidin Sudirohusodo sehingga melakukan kegiatan  menghimpun dana dengan melakukan propaganda berkeliling di Jawa tahun 1906."
  },
  {
    id: 13,
    question: "Usulan panitia Alting yang diketuai oleh Carpentier Alting untuk meninjau kembali susunan kenegaraan Hindia Belanda dianggap kurang tepat oleh pemerintah dengan alasan …",
    options: [
      { key: "A", text: "Pemberian otonomi yang luas pada Hindia Belanda akan meningkatkan peran pribumi di parlemen" },
      { key: "B", text: "Dilepaskannya urusan intern Hindia Belanda dari Netherland dapat mendorong pergerakan nasional yang lebih radikal dan nonkooperatif" },
      { key: "C", text: "Badan-badan perwakilan rakyat di daerah dianggap dapat membahayakan pemerintah" },
      { key: "D", text: "Masyarakat Indonesia belum mampu menerima perubahan ketatanegaraan yang akan dilakukan" },
      { key: "E", text: "Perubahan tatanan pimpinan Volksraad dianggap lebih menguntungkan pribumi dibanding pemerintah" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Usulan panitia Alting yang diketuai oleh Carpentier Alting untuk meninjau kem-bali susunan kenegaraan Hindia Belanda dianggap kurang tepat oleh pemerintah dengan alasan masyarakat Indonesia belum mampu menerima perubahan ketatanega-raan yang akan dilakukan."
  },
  {
    id: 14,
    question: "Kongres Pemuda Jawa pada tahun 1918 yang mengubah Tri Koro Darmo menjadi Jong Java dipimpin oleh…",
    options: [
      { key: "A", text: "Dr Wahidin Sudirohusodo" },
      { key: "B", text: "Dr Soetomo" },
      { key: "C", text: "Dr Satiman Wiryo Sutedjo" },
      { key: "D", text: "RM Soetomo Soerjokoesoemo" },
      { key: "E", text: "Radjiman Widyodiningrat" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Kongres Pemuda Jawa pada tahun 1918 yang mengubah Tri Koro Darmo menjadi Jong Java dipimpin oleh Dr Satiman Wiryo Sutedjo."
  },
  {
    id: 15,
    question: "Tujuan wawasan nusantara adalah menghendaki adanya persatuan dan kesatuan dalam segenap aspek kehidupan, baik sosial maupun alamiah, yang termasuk aspek alamiah adalah keadaan…",
    options: [
      { key: "A", text: "Ekonomi nasional" },
      { key: "B", text: "Politik demokrasi" },
      { key: "C", text: "Flora dan fauna" },
      { key: "D", text: "Sosial dan budaya" },
      { key: "E", text: "Keterampilan penduduk" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Tujuan wawasan nusantara adalah menghendaki adanya persatuan dan kesatuan dalam segenap aspek kehidupan, baik sosial maupun alamiah, yang termasuk aspek alamiah adalah keadaan SDA (flora dan fauna), SDM, dan letak geografis."
  },
  {
    id: 16,
    question: "Suatu rasa tanggungjawab kolektif yang hidup yang dibutuhkan dalam setiap bentuk kehidupan bersama, pada tingkat lokal dan internasional merupakan pengertian dari sikap …",
    options: [
      { key: "A", text: "Nasionalisme" },
      { key: "B", text: "Idealisme" },
      { key: "C", text: "Patriotisme" },
      { key: "D", text: "Sosialisme" },
      { key: "E", text: "Sinkretisme" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Suatu rasa tanggungjawab kolektif yang hidup (a lively sense of collective responsibility) yang tentunya dibutuhkan dalam setiap bentuk kehidupan bersama, pada tingkat lokal dan internasional merupakan pengertian dari sikap patriotisme."
  },
  {
    id: 17,
    question: "Salah satu dampak dari sikap Belanda yang lebih longgar dalam mengendalikan politik Indonesia pasca PD I mendorong Budi Utomo dan SI untuk menuntut …",
    options: [
      { key: "A", text: "Berkembangnya organisasi pergerakan yang moderat" },
      { key: "B", text: "Diadakannya milisi bagi bumiputera untuk menghadapi tantangan musuh" },
      { key: "C", text: "Dikeluarkannya Undang-Undang pembentukan parlemen" },
      { key: "D", text: "Pemberian otonomi yang lebih luas pada Hindia Belanda" },
      { key: "E", text: "Perluasan otonomi sampai ke desa-desa di luar Jawa" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Salah satu dampak dari sikap Belanda yang lebih longgar dalam mengendalikan politik Indonesia pasca PD I mendorong Budi Utomo dan SI untuk menuntut diadakannya miliki bagi bumiputera untuk menghadapi tantangan musuh."
  },
  {
    id: 18,
    question: "Berikut ini yang tidak termasuk faktor– faktor pendorong tercapainya integrasi nasional adalah…",
    options: [
      { key: "A", text: "Adanya rasa senasib dan seperjuangan" },
      { key: "B", text: "Adanya ideologi nasional yang tercermin dalam simbol negara  97" },
      { key: "C", text: "Adanya tekad serta keinginan untuk bersatu yang dinyatakan dalam Sumpah Pemuda" },
      { key: "D", text: "Adanya ancaman dari luar sehingga muncul semangat nasionalisme dalam masyarakat" },
      { key: "E", text: "Adanya kepribadian dan pandangan hidup kebangsaan yang sama, yaitu Pancasila" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Faktor–faktor pendorong tercapainya integrasi nasional, antara lain: a. Adanya rasa senasib seperjuangan akibat adanya faktor sejarah. b. Adanya ideologi nasional yang sama, yaitu Garuda Pancasila dan semboyan Bhinneka Tunggal Ika. c. Adanya tekad serta keinginan untuk bersatu dikalangan bangsa indonesia seperti yang dinyatakan dalam Sumpah Pemuda. d. Adanya ancaman dari luar yang menyebabkan muncul semangat nasionalisme dikalangan bangsa Indonesia."
  },
  {
    id: 19,
    question: "Meskipun dianggap sebagai salah satu pelopor gerakan nasionalisme, Budi Utomo mendapatkan pertentangan dari sebagian kaum priyayi karena …",
    options: [
      { key: "A", text: "Tidak adanya kebebasan mengemukakan pendapat" },
      { key: "B", text: "Dianggap tidak dapat menjamin kepentingan kaum ningrat" },
      { key: "C", text: "Dianggap akan mendorong tindakan agresif dari pemerintah" },
      { key: "D", text: "Tidak dapat memenuhi kepentingan politik kaum priyayi" },
      { key: "E", text: "Programnya hanya terbatas pada kegiatan sosial saja" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Meskipun dianggap sebagai salah satu pelopor gerakan nasionalisme, Budi Utomo mendapatkan pertentangan dari sebagian kaum priyayi karena gerakan tersebut dianggap dapat mengancam kedudukan kaum aristokrasi yang menginginkan situasi status quo, yaitu keadaan yang dapat menjamin kepentingan mereka. Gerakan kaum terpelajar tersebut akan membawa perubahan dalam struktur sosial sehingga kaum intelektual akan mengurangi ruang lingkup kekuasaan elite birokrasi. Meskipun kaum intelektual pada masa awal pergerakan nasional didominasi  kaum priyayi, namun Budi Utomo dapatmembahayakan kedudukan kaum feodal konservatif terkait status sosialnya."
  },
  {
    id: 20,
    question: "Cara pandang suatu bangsa tentang diri dan lingkungannya yang dijabarkan dari dasar falsafah dan sejarah bangsa itu sesuai dengan posisi dan kondisi geografis negaranya untuk mencapai tujuan nasional merupakan pengertian …",
    options: [
      { key: "A", text: "Geopolitik nasional" },
      { key: "B", text: "Wawasan nusantara" },
      { key: "C", text: "Wawasan nasional" },
      { key: "D", text: "Wawasan kebangsaan" },
      { key: "E", text: "Geostrategi Indonesia" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Cara pandang suatu bangsa tentang diri dan lingkungannya yang dijabarkan dari dasar falsafah dan sejarah bangsa itu sesuai dengan posisi dan kondisi geografis negaranya untuk mencapai tujuan nasional merupakan pengertian Wawasan Nasional."
  },
  {
    id: 21,
    question: "Organisasi politik pada masa pergerakan nasional yang bercita-cita untuk menyatukan semua golongan di Indonesia, baik pribumi maupun lainnya dalam semangat nasionalisme kebangsaan adalah …",
    options: [
      { key: "A", text: "Budi Utomo" },
      { key: "B", text: "PNI" },
      { key: "C", text: "Indische Partij" },
      { key: "D", text: "PKI" },
      { key: "E", text: "PNI" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Indische Partij merupakan organisasi politik pertama di Indonesia. Indische Partij (IP) didirikan di Bandung pada tanggal 25 Desember 1912 oleh Tiga Serangkai, yakni Douwes Dekker (Setyabudi Danudirjo), dr. Cipto Mangunkusumo, dan Suwardi Suryaningrat (Ki Hajar Dewantara). Organisasi ini mempunyai cita-cita untuk menyatukan semua golongan yang ada di Indonesia, baik golongan Indonesia asli maupun golongan Indo, Cina, Arab, dan sebagainya. Mereka akan dipadukan dalam kesatuan bangsa dengan membutuhkan semangat nasionalisme Indonesia."
  },
  {
    id: 22,
    question: "Salah satu syarat keberhasilan integrasi nasional adalah adanya norma-norma dan nilai-nilai sosial yang dijadikan … dalam melangsungkan proses integrasi sosial.",
    options: [
      { key: "A", text: "Cita-cita bersama" },
      { key: "B", text: "Dasar perilaku" },
      { key: "C", text: "Aturan baku" },
      { key: "D", text: "Pedoman hidup" },
      { key: "E", text: "Adat kebiasaan" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Syarat-syarat keberhasilan integrasi nasional antara lain: a. Anggota-anggota masyarakat merasa bahwa mereka berhasil saling mengisi kebutuhan-kebutuhan antara satu dan lainnya. b. Tercipta kesepakatan (consensus) bersama mengenai norma-norma dan nilai-nilai sosia yang dilestarikandan dijadikan pedoman. c. Norma-norma dan nilai-nilai sosial dijadikan aturan baku dalam melangsungkan proses integrasi sosial"
  },
  {
    id: 23,
    question: "Berikut ini yang bukan merupakan pengaruh negatif globalisasi ekonomi yang mengancam kedaulatan Indonesia adalah …",
    options: [
      { key: "A", text: "Pengurangan subsidi pada berbagai sektor ekonomi rakyat" },
      { key: "B", text: "Memperoleh modal yang lebih banyak dan teknologi yang lebih maju" },
      { key: "C", text: "Menyediakan dana tambahan untuk pembangunan ekonomi" },
      { key: "D", text: "Memperluas pasar produk dalam negeri" },
      { key: "E", text: "Meningkatkan prospek pertumbuhan ekonomi jangka panjang" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Dampak negatif globalisasi ekonomi yang dapat mengancam kedaulatan Indonesia khususnya dalam bidang ekonomi antara lain: a. Indonesia akan dibanjiri oleh barang impor sehingga barang lokal semakin terdesak b. Cepat atau lambat perekonomian negara Indonesia akan dikuasai oleh pihak asing c. Timbulnya kesenjangan sosial yang tajam d. Sektor-sektor ekonomi rakyat yang diberikan subsidi semakin berkurang sehingga sulit berkembang e. Memperburuk prospek pertumbuhan ekonomi jangka panjang"
  },
  {
    id: 24,
    question: "Salah satu faktor eksternal yang melatarbelakangi munculnya Pergerakan Nasional Indonesia adalah …",
    options: [
      { key: "A", text: "Kemenangan Jepang atas Rusia pada tahun 1905" },
      { key: "B", text: "Masuknya paham-paham baru dari Eropa 98" },
      { key: "C", text: "Perang kemerdekaan Amerika" },
      { key: "D", text: "Bangkitnya Nasionalisme India" },
      { key: "E", text: "Bangkitnya Nasionalisme Mesir dan Turki" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Faktor-faktor eksternal yang melatarbelakangi munculnya Pergerakan Nasional Indonesia adalah berikut ini, yaitu: ⇒ Kemenangan Jepang melawan Rusia pada tahun 1905 ⇒ Masuknya paham-paham baru ke Indonesia (Nasionalisme, Liberalisme, Sosialisme, Pan-Islamisme) ⇒ Perkembangan nasionalisme di kawasan Asia-Afrika khususnya di kawasan Asia Tenggara pada paruh pertama abad ke-20 (Myanmar, Filipina, Vietnam) 183"
  },
  {
    id: 25,
    question: "Proses yang menyatukan berbagai kelompok yang berbeda dari segi budaya maupun sosial ke dalam Negara Kesatuan Republik Indonesia, yang pada akhirnya akan membentuk suatu identitas nasional merupakan jenis integrasi nasional secara …",
    options: [
      { key: "A", text: "sosial" },
      { key: "B", text: "ideologis" },
      { key: "C", text: "antropologis" },
      { key: "D", text: "politis" },
      { key: "E", text: "integral" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Integrasi nasional dapat dibagi menjadi dua jenis, yakni: a. Secara antropologis dijelaskan sebagai sebuah proses yang menyesuaikan di antara banyaknya unsur kebudayaan yang majemuk sehingga menggapai cita-cita bersama yang bermasyarakat secara serasi. b. Secara politis integrasi nasional dijelaskan sebagai sebuah proses yang menyatukan berbagai kelompok yang berbeda dari segi budaya maupun sosial ke dalam Negara Kesatuan Republik Indonesia, yang pada akhirnya akan membentuk suatu identitas nasional."
  },
  {
    id: 26,
    question: "Masyarakat Indonesia dikenal sebagai masyarakat yang majemuk. Kemajemukan ini ditandai dengan …",
    options: [
      { key: "A", text: "Besarnya penduduk Indonesia" },
      { key: "B", text: "Wilayah Indonesia yang berada di persilangan samudera dan benua" },
      { key: "C", text: "Sebaran suku dan budaya Indonesia di dunia" },
      { key: "D", text: "Beragamnya suku, agama, dan budaya" },
      { key: "E", text: "Luasnya wilayah Indonesia" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Kemajemukan masyarakat Indonesia ditandai dengan adanya banyak suku bangsa, agama, dan budaya yang tersebar di seluruh wilayah Indonesia."
  },
  {
    id: 27,
    question: "Nasionalisme sangat penting dimiliki oleh setiap pegawai ASN karena dengan nasionalisme yang kuat setiap pegawai ASN diharapkan memiliki …",
    options: [
      { key: "A", text: "akuntabilitas dan etos kerja yang tinggi" },
      { key: "B", text: "kehidupan yang jujur dan berintegritas" },
      { key: "C", text: "orientasi berpikir mendahulukan kepentingan publik, negara, dan bangsa" },
      { key: "D", text: "semangat persatuan dan kesatuan yang kuat" },
      { key: "E", text: "komitmen mutu dan kemauan bela bangsa yang tinggi" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Nasionalisme sangat penting dimiliki oleh setiap pegawai ASN. Bahkan tidak sekedar wawasan saja tetapi kemampuan mengaktualisasikan nasionalisme dalam menjalankan fungsi dan tugasnya merupakan hal yang lebih penting. Diharapkan dengan nasionalisme yang kuat, maka setiap pegawai ASN memiliki orientasi berpikir mementingkan kepentingan publik, bangsa dan negara."
  },
  {
    id: 28,
    question: "Karena dianggap asas kebangsaan Jawa dari Budi Utomo sudah tidak relevan dengan perkembangan rasa kebangsaan yang menuju pada sifat nasional, maka Budi Utomo terpecah dan menjadi organisasi baru yang dikenal dengan nama …",
    options: [
      { key: "A", text: "PPPKI" },
      { key: "B", text: "Indonesische Studieclub" },
      { key: "C", text: "PBI" },
      { key: "D", text: "Inlandsche Militie" },
      { key: "E", text: "Gerindo" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Walaupun pada awalnya Budi Utomo tidak berperan sebagai organisasi politik, namun dalam perjalanannya Budi Utomo berubah haluan ke arah politik. Hal tersebut berdampak dikuranginya anggaran pendidikan Budi Utomo secara drastis oleh pemerintah. Situasi ini berakibat terjadinya perpecahan antara golongan radikal dan moderat di Budi Utomo. Pada tahun 1924, dr.Sutomo yang tidak puas dengan Budi Utomo mendirikan Indonesische Studieclub di Surabaya. Penyebabnya adalah asas kebangsaan Jawa dari Budi Utomo sudah tidak relevan dengan perkembangan rasa kebangsaan yang menuju pada sifat nasional. Indonesische Studieclub pada perkembangannya menjadi Persatuan Bangsa Indonesia. Pada tahun 1927, Budi Utomo masuk dalam PPPKI (Permufakatan Perhimpunan-Perhimpunan Politik Kebangsaan Indonesia) yang dipelopori Ir.Sukarno."
  },
  {
    id: 29,
    question: "Isi wawasan Nusantara mengandung cita-cita nasional bangsa Indonesia yang tertuang dalam pembukaan UUD 1945 alinea ke-…",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" },
      { key: "E", text: "1 dan 3" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Pokok-pokok cita-cita nasional bangsa Indonesia sebagaimana yang tertuang dalam pembukaan UUD 1945 alinea ke-2 antara lain, sebagai berikut: a. Negara Indonesia yang merdeka, bersatu, berdaulat, adil, dan makmur. b. Rakyat Indonesia yang berkehidupan kebangsaan yang bebas c. Pemerintah Negara Indonesia melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia dan untuk memajukan kesejahteraan umum, mencerdas- kan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia yang berdasarkan kemerdekaan, perdamaian abadi dan keadilan sosial."
  },
  {
    id: 30,
    question: "Sekolah Taman Siswa yang didirikan Ki Hajar Dewantara berbeda dengan sekolah lain pada masanya karena memiliki sistem among yaitu …",
    options: [
      { key: "A", text: "sistem pendidikan yang menjadikan guru sebagai satu-satunya sumber pengetahuan" },
      { key: "B", text: "sistem pendidikan yang hanya memperbolehkan anak-anak bersekolah setelah berusia 7 tahun" },
      { key: "C", text: "sistem pendidikan yang mengutamakan ilmu pengetahuan, keahlian praktik, dan kemampuan interpersonal 99" },
      { key: "D", text: "sistem pendidikan berlandaskan kasih sayang sesuai pertumbuhan dan perkembangana anak" },
      { key: "E", text: "sistem pendidikan yang menitikberatkan pada etika dan moral anak" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Sekolah Taman Siswa yang didirikan Ki Hajar Dewantara berbeda dengan sekolah lain pada masanya karena memiliki sistem among yang menjadikan sekolah mampu memberikan “tuntutan” bagi hidup anak-anak agar dapat berkembang dengan subur dan selamat. Sistem pendidikan ini berlandaskan pada kasih sayang sesuai pertumbuhan dan perkembangana anak. Oleh Melalui sistem pengajaran ini Ki Hajar Dewantara ingin melawan paradigma pendidikan kolonialisme yang mengutamakan intelektual, materialistis dan individualis. Sebaliknya, di Taman Siswa paradigma menekankan pada pendekatan Kodrat Alam dan Jaman Anak, yakni pendidikan tidak boleh menjauhkan anak dari alam dan keluarganya."
  },
  {
    id: 31,
    question: "Berkurangnya ketegangan dan bahaya pecahnya peperangan yang bersumber dari persengketaan masalah Taiwan antara RRC dan Amerika merupakan salah satu pengaruh positif dilaksanakannya ...",
    options: [
      { key: "A", text: "Liga Bangsa-Bangsa" },
      { key: "B", text: "PBB" },
      { key: "C", text: "KAA" },
      { key: "D", text: "IMF" },
      { key: "E", text: "APEC" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Konferensi Asia-Afrika yang resmi dibubarkan pada tanggal 24 April 1955 membawa pengaruh penting antara lain: a. Berkurangnya ketegangan dan bahaya pecahnya peperangan yang bersumber dari persengketaan masalah Taiwan antara RRC dan Amerika Serikat. b. Perjuangan bangsa-bangsa AsiaAfrika untuk mencapai kemerdekaan semakin meningkat. c. Politik luar negeri bebas aktif yang dijalankan Indonesia, India, Birma, dan Sri Lanka mulai diikuti negaranegara lain yang tidak masuk Blok Barat maupun Blok Timur. d. Disamping itu KAA memiliki arti penting karena merupakan cetusan rasa solidaritas bangsa-bangsa Asia-Afrika yang kemudian melahirkan Gerakan Non Blok."
  },
  {
    id: 32,
    question: "Prinsip nasionalisme yang mengutamakan martabat dan harga diri bangsa serta kebanggaan atas bangsanya merupakan prinsip …",
    options: [
      { key: "A", text: "Unity" },
      { key: "B", text: "Liberty" },
      { key: "C", text: "Individuality" },
      { key: "D", text: "Personality" },
      { key: "E", text: "Performance" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Manifestasi dari nasionalisme pada dasarnya mengandung prinsip-prinsip dasar sebagai berikut: a. Prinsip kesatuan (unity) sangatlah penting bagi integrasi nasional. Sehingga diperlukan adanya bentuk solidaritas yang mampu menyatukan berbagai hal dan dimensi pada suatu ide. b. Prinsip kebebasan (liberty) mempunyai arti setiap individu memiliki hak-hak asasinya, kebebasan berpendapat, berkelompok, kebebasan dihayati dengan penuh tanggung jawab sosial. c. Prinsip kesamaan (equality) berarti adanya kesamaan hak serta kewajiban yang dilindungi oleh undang-undang. d. Prinsip kepribadian (individuality) merupakan gambaran tentang personalitas nasional (suatu kompleks ciri-ciri yang telah melekat pada kepribadian suatu bangsa) yang dimiliki. e. Prinsip prestasi (performance) mengutamakan martabat dan harga diri bangsa serta kebanggaan atas bangsanya sendiri. 185"
  },
  {
    id: 33,
    question: "Berikut ini yang merupakan sikap kritis yang harus dikembangkan untuk menjaga persatuan dan kesatuan dalam masyarakat multikultural adalah …",
    options: [
      { key: "A", text: "Menegakkan supremasi hukum" },
      { key: "B", text: "Mengembangkan sikap chauvimisme melalui penghayatan wawasan berbangsa dan bernegara" },
      { key: "C", text: "Menyelesaikan semua konflik yang ada dengan cara kekerasan dan voting" },
      { key: "D", text: "Meninggalkan sikap etnosentrisme berlebihan" },
      { key: "E", text: "Mengembangkan sikap inklusif terhadap nilai dan norma sosial yang seragam dari anggota" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Beberapa sikap kritis yang harus kita kembangkan dalam menghadapi bentuk-bentuk konsekuensi sosial dari masyarakat multikultural di antaranya adalah sebagai berikut. ⇒ Mengembangkan sikap toleran ⇒ Meninggalkan sikap etnosentrisme dan primordialisme berlebihan ⇒ Mengembangkan sikap nasionalisme ⇒ Menyelesaikan konflik secara akomodatif ⇒ Menegakkan fungsi hukum ⇒ Mengembangkan kesadaran peranan"
  },
  {
    id: 34,
    question: "Ancaman nasionalisme dari dalam negara, berupa kesenjangan kesejahteraan rakyat serta peningkatan pembangunan banyak terjadi dalam kurun waktu tahun …",
    options: [
      { key: "A", text: "1930 - 1949" },
      { key: "B", text: "1945 – 1949" },
      { key: "C", text: "1950 - 1965" },
      { key: "D", text: "1966 – 1995" },
      { key: "E", text: "1995 - 1998" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — ETantangan nasionalisme NKRI dapat dibagi menjadi beberapa periode waktu sebagai berikut: No. Periode Tantangan dan Permasalahan 1. 1908-1945 Melawan kolonialisme bangsa asing. Menjadi bangsa merdeka adalah sasaran nasionalisme pada periode ini. 2. 1945-1949 Mempertahankan kemerdekaan dari ancaman kembalinya kolonialisme bangsa asing. 3. 1950-1965 Ancaman-ancaman terhadap keutuhan NKRI. Ancaman pada periode ini banyak datang dari dalam negeri. 4. 1966-1995 Kesenjangan kesejahteraan rakyat serta peningkatan pembangunan. 5. 1995-1998 Krisis multidimensi (utamanya pada sektor ekonomi) serta mencuatnya kasus-kasus integritas seperti KKN. 6. 1999-kini Bertumbuhnya sifat-sifat individualisme dan kebebasan yang berlebihan pada warga negara."
  },
  {
    id: 35,
    question: "Alasan utama organisasi Indische Partij dapat berkembang dengan cepat dalam waktu singkat adalah …",
    options: [
      { key: "A", text: "Semangat nasionalisme rakyat yang telah berkembang" },
      { key: "B", text: "Menurunya pengaruh pro-Hindia Belanda di pemerintahan" },
      { key: "C", text: "Keinginan rakyat untuk mendapatkan persamaan hak" },
      { key: "D", text: "Propaganda yang disebarkan sangat provokatif dan menarik hati rakyat" },
      { key: "E", text: "Merangkul semua golongan tanpa terkecuali" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Indische Partij adalah organisasi pergerakan nasional yang tidak lagi bersifat kedaerahan karena merangkul semua golongan tanpa membedakan keturunan, suku bangsa, agama, kebudayaan. Melihat tujuan dan cara-cara mencapai tujuan seperti tersebut di atas maka dapat diketahui bahwa Indische Partij berdiri di atas nasionalisme yang luas menuju Indonesia merdeka."
  },
  {
    id: 36,
    question: "Fungsi wawasan nusantara berdasarkan Pancasila dan UUD 1945 dalam rangka mencapai tujuan atau cita-cita nasionalnya salah satunya adalah sebagai …",
    options: [
      { key: "A", text: "penggerak" },
      { key: "B", text: "pembangun" },
      { key: "C", text: "pembimbing" },
      { key: "D", text: "filter" },
      { key: "E", text: "penyusun 100" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Wawasan nusantara adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya berdasarkan Pancasila dan UUD 1945 serta sesuai dengan geografi wilayah nusantara yang menjiwai kehidupan bangsa dalam mencapai tujuan atau cita–cita nasionalnya. Dengan demikian wawasan nusantara berperan untuk membimbing bangsa Indonesia dalam penyelenggaraan kehidupannya serta sebagai rambu–rambu dalam perjuangan mengisi kemerdekaan. Wawasan nusantara sebagai cara pandang juga mengajarkan bagaimana pentingnya membina persatuan dan kesatuan dalam segenap aspek kehidupan bangsa dan negara dalam mencapai tujuan dan cita – citanya. 186"
  },
  {
    id: 37,
    question: "Berikut ini yang merupakan sifat-sifat dari Wawasan Nusantara Negara Republik Indonesia adalah …",
    options: [
      { key: "A", text: "Asli dan permanen" },
      { key: "B", text: "Fleksibel dan inklusif" },
      { key: "C", text: "Manunggal dan utuh" },
      { key: "D", text: "Bulat dan absolut" },
      { key: "E", text: "Menyeluruh dan terpadu" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Wawasan nusantara mempunyai ciriciri atau sifat: a. Manunggal Keserasian dan keseimbangan yang dinamis dalam segenap aspek kehidupan, baik alami maupun sosial. b. Utuh Menyeluruh Utuh menyeluruh bagi nusantara dan rakyat Indonesia sehingga merupakan satu kesatuan yang utuh bulat dan tidak terpecah-pecah oleh apapun."
  },
  {
    id: 38,
    question: "Landasan dasar yang mengilhami setiap gerak langkah dan semangat bekerja setiap pegawai ASN adalah …",
    options: [
      { key: "A", text: "Semangat nasionalisme" },
      { key: "B", text: "Pancasila" },
      { key: "C", text: "UUD 1945" },
      { key: "D", text: "Pancasila dan UUD 1945" },
      { key: "E", text: "Wawasan nusantara" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Setiap pegawai ASN wajib memiliki jiwa nasionalisme Pancasila yang kuat dalam menjalankan fungsi dan tugasnya. Jiwa nasionalisme Pancasila ini harus menjadi dasar dan mengilhami setiap gerak langkah dan semangat bekerja untuk bangsa dan negara."
  },
  {
    id: 39,
    question: "Tokoh nasional pertama yang menyatakan bahwa tanggal 20 Mei adalah Hari Kebangkitan Nasional adalah …",
    options: [
      { key: "A", text: "Ir. Soekarno" },
      { key: "B", text: "Moh. Hatta" },
      { key: "C", text: "Dr. Cipto Mangunkusumo" },
      { key: "D", text: "Sutan Syahrir" },
      { key: "E", text: "Ki Hajar Dewantara" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Meskipun Boedi Oetomo bukan organisasi pergerakan nasional yang pertama di Indonesia, menurut Mohammad Hatta dalam tulisannya di majalah Star Weekly, pada 17 Mei 1958, Boedi Oetomo sudah mengandung ”kecambah semangat nasional”. Soewardi Soerjaningrat saat menjalani masa pembuangan di Belanda menulis sebuah artikel di Nederlandsch-Indie Oud & Nieuw terbitan tahun ketiga, 1918-1919. Di awal artikelnya Soewardi menulis, “Tanpa ragu kini saya berani menyatakan bahwa tanggal 20 Mei adalah Hari Indischnationaal (Indisch-nationale dag) atau Hari Kebangkitan Nasional.” Dengan demikian, Soewardi adalah orang pertama yang menyatakan bahwa hari lahir Boedi Oetomo adalah Hari Kebangkitan Nasional."
  },
  {
    id: 40,
    question: "Dalam kehidupan bernegara, terwujudnya persatuan dan kesatuan bangsa dapat ditunjukkan dalam perilaku-perilaku berikut ini, kecuali…",
    options: [
      { key: "A", text: "Mempertahankan daerah-daerah perbatasan di Indonesia" },
      { key: "B", text: "Tidak membatasi kritik dan keluhan masyarakat terhadap pemerintahan yang berjalan" },
      { key: "C", text: "Menumbuhan kembali semangat kekeluargaan di dalam kehidupan bertetangga" },
      { key: "D", text: "Menghindari diskriminasi atas kelompok lain yang berbeda" },
      { key: "E", text: "Menjaga adat istiadat dan menjunjung tinggi budaya daerah" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: B — Berdasarkan pilihan jawaban yang disediakan hanya pilihan B. Tidak membatasi kritik dan keluhan masyarakat terhadap pemerintahan yang berjalan yang tidak mencerminan pengamalan sikap persatuan dan kesatuan melainkan sikap kemanusiaan yang adil dan beradab."
  },
  {
    id: 41,
    question: "Sejak tahun 1930, organisasi-organisasi pergerakan Indonesia mengubah taktik perjuangannya dengan masuk ke dalam dewan-dewan parlemen yang dibentuk pemerintah Hindia Belanda salah satunya disebabkan oleh …",
    options: [
      { key: "A", text: "Terjadinya krisis malaise pada tahun 1920" },
      { key: "B", text: "Sikap pemerintah kolonial yang semakin moderat terhadap partaipartai yang ada" },
      { key: "C", text: "Penahanan terhadap tokoh-tokoh nasional" },
      { key: "D", text: "Semakin meningkatnya jumlah kaum terpelajar pribumi" },
      { key: "E", text: "Tidak mudahnya partai-partai yang ada untuk menyuarakan aspirasinya" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Sejak tahun 1930, organisasi-organisasi pergerakan Indonesia mengubah taktik perjuangannya dengan masuk ke dalam dewan-dewan parlemen yang dibentuk pemerintah Hindia Belanda salah satunya disebabkan oleh beberapa hal, yaitu: a. Terjadinya krisis malaise yang melanda dunia sejak tahun 1929 b. Sikap pemerintah kolonial yang makn tegas dank eras terhadap partai-partai yang ada sebagai dampak atas pemberontakan PKI yang gagal c. Penahanan terhadap tokoh-tokoh nasional seperti Soekarno, Moh. Hatta, dan Syahrir"
  },
  {
    id: 42,
    question: "Kebangkitan nasional kedaerahan Indonesia sebagai reaksi terhadap imperialisme Jepang dan kolonialisme bangsa Eropa bertujuan untuk …",
    options: [
      { key: "A", text: "menghentikan eksploitasi kekuasaan asing" },
      { key: "B", text: "menghancurkan negara asing" },
      { key: "C", text: "membangun pemerintahan nasional" },
      { key: "D", text: "mengantisipasi kekuasaan asing" },
      { key: "E", text: "menghentikan politik diskriminasi" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Pada masa lampau, nusantara telah dikenal sebagai negeri makmur dengan sumber daya alam melimpah yang ke- semuanya dimiliki dan diatur oleh sistem pemerintahan lokal berupa kerajaan-kerajaan. Karenanya, kedatangan bangsa Eropa untuk melakukan kolonialisasi adalah untuk mengeruk sebanyak mungkin kekayaan alam nusantara, sembari melakukan imperialisasi kekuasaan dengan mengubah sistem pemerintahan menjadi lebih modern, mengubah hukum adat menjadi hukum barat, mengurangi peranan elite kerajaan dalam politik, dll. Eksploitasi bangsa Eropa dan Jepang ini kemudian melahirkan kebangkitan nasional kedaerahan Indonesia yang bertujuan untuk menghentikan eksploitasi kekuasaan asing."
  },
  {
    id: 43,
    question: "Organisasi pergerakan nasional yang tujuan utama partainya adalah untuk mencapai Indonesia raya yang mulia dan sempurna adalah …",
    options: [
      { key: "A", text: "PNI" },
      { key: "B", text: "Partindo" },
      { key: "C", text: "Gerindo" },
      { key: "D", text: "Parindra" },
      { key: "E", text: "MIAI 101" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: D — Partai Parindra didirikan oleh dr. Sutomo tahun 1935. Parindra adalah partai peleburan antara Budi Utomo dan PBI. Tujuan Parindra adalah mencapai Indonesia Raya yang mulia dan sempurna."
  },
  {
    id: 44,
    question: "Berikut ini yang mencerminkan perilaku inklusif yang sejalan dengan kehidupan masyarakat Indonesia adalah …",
    options: [
      { key: "A", text: "Memilih pemimpin berdasarkan profesionalistas dan bukan atas dasar primordial" },
      { key: "B", text: "Menyekolahkan anak di lembaga pendidikan yang sesuai dengan agama yang dianut" },
      { key: "C", text: "Memajukan kesejahteraan anggota perkumpulan asal daerah yang masih aktif" },
      { key: "D", text: "Melayani warga mayoritas yang membutuhkan bantuan kesehatan secara gratis" },
      { key: "E", text: "Selalu mengagung-agungkan kesenian dari daerahnya" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Perilaku inklusif adalah perilaku yang terbuka terhadap kelompok luar atau kebudayaan luar. Misalnya, melayani semua warga yang membutuhkan bantuan secara tulus, menjaga ketentraman warga dalam mengamalkan ajaran agamanya, dan memilih pemimpin berdasarkan profesionalitas."
  },
  {
    id: 45,
    question: "Berdirinya Pakta Pertahanan Atlantik Utara (NATO) pada tahun 1949 dilatarbelakangi oleh…",
    options: [
      { key: "A", text: "Untuk membendung perkembangan dan penyebaran paham komunis" },
      { key: "B", text: "Untuk melakukan perbaikan terhadap negara-negara yang hancur setelah PD II" },
      { key: "C", text: "Untuk menata sistem perekonomian negara-negara di Eropa" },
      { key: "D", text: "Untuk membentuk persatuan antara negara di Eropa Barat dan Utara" },
      { key: "E", text: "Untuk membentuk kesatuan dalam bidang politik" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Organisasi ini (NATO) dibentuk dengan maksud dan tujuan untuk membendung gerakan komunis yang merajalela di negara-negara Eropa Barat setelah selesainya perang dunia ke 2. Untuk menghambat gerakan dan penyebaran ajaran komunis tersebut maka negaranegara seperti Amerika Serikat, Inggris, belanda, Belgia, Kanada, Perancis, Italia, Luksemburg, Norwegia, Denmark, Portugal, dan Eslandia bergabung dalam organisasi ini. Organisasi ini terbentuk setelah ditandatanganinya naskah perjanjian Atlantik Utara (North Atlantic Treaty) pada tanggal 4 April 1949."
  },
  {
    id: 46,
    question: "Salah satu pemicu dilaksanakannya politik purifikasi oleh Belanda pada masa bertahan adalah …",
    options: [
      { key: "A", text: "Pemberontakan PKI di Banten" },
      { key: "B", text: "Kegagalan pelaksanaan politik etis" },
      { key: "C", text: "Perjuangan pemuda di Volksraad semakin radikal" },
      { key: "D", text: "Pemberontakan Morotai" },
      { key: "E", text: "Berkurangnya pengaruh Belanda di dalam partai bentukan pribumi" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Gubernur Jenderal de Jonge (1931- 1936) secara konsekuen menjalankan politik “purifikasi” atau “pemurnian” artinya menumpas segaa kecenderungan ke arah ra dikalisasi dengan agitasi massa dan semua bentuk nonkooperasi karena terjadinya beberapa pemberontakan di daerah pada tahun 1926 dalam rangka menentang pemerintah kolonial Belanda. Salah satunya adalah pemberontakan PKI di Banten."
  },
  {
    id: 47,
    question: "Berikut ini yang merupakan tujuan disusunnya Wawasan Nusantara adalah …",
    options: [
      { key: "A", text: "Terwujudnya nasionalisme di segala bidang kehidupan" },
      { key: "B", text: "Terciptanya iklim penyelenggaraan negara yang sehat dan dinamis" },
      { key: "C", text: "Terciptanya kehidupan ekonomi yang sejahtera, makmur, adil dan merata" },
      { key: "D", text: "Terciptanya sikap saling menghargai dan menghormati semua perbedaan" },
      { key: "E", text: "Terciptanya kaidah-kaidah dasar yang berfungsi sebagai unsur pembentuk bangsa" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Wawasan Nusantara bertujuan, mewujudkan nasionalisme yang tinggi di segala bidang kehidupan rakyat Indonesia yang lebih mengutamakan kepentingan nasional daripada kepentingan orang perorang ataupun golongan."
  },
  {
    id: 48,
    question: "Perjuangan Partindo di bawah kepemimpinan Soekarno semakin menguat dan bersifat nonkooperatif. Untuk mencapai tujuannya langkah yang ditempuh organisasi ini antara lain …",
    options: [
      { key: "A", text: "Mengusakan peranan pribumi di dalam parlemen Hindia Belanda" },
      { key: "B", text: "Memperluas pengaruh politik sosial partai di kalangan priyayi" },
      { key: "C", text: "Meningkatkan pendidikan rakyat pribumi" },
      { key: "D", text: "Memperkokoh semangat persatuan kebangsaan" },
      { key: "E", text: "Memperluas hak-hak politik menuju pemerintahan yang demokratis" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: E — Partai Indonesia (Partindo) didirikan oleh Sartono. Partindo mempunyai tujuan perjuangan sama dengan PNI, yaitu mencapai Indonesia merdeka. Dasar perjuangan Partindo adalah non- kooperatif, tidak menggantungkan diri pada orang lain, serta aktif menentang penjajahan. Tujuan itu akan tercapai dengan cara memperluas hak-hak politik menuju pemerintahan yang demokratis dan perbaikan ekonomi rakyat."
  },
  {
    id: 49,
    question: "Corak perjuangan organisasi Partindo pada masa pergerakan nasional yang tepat berikut ini adalah …",
    options: [
      { key: "A", text: "Dominasi kaum priyayi sebagai anggota semakin tinggi 102" },
      { key: "B", text: "Dominasi kaum terpelajar yang semakin tinggi" },
      { key: "C", text: "Lebih mengutamakan pendidikan kader pribumi" },
      { key: "D", text: "Tidak bergantung pada yang lain dan non kooperatif" },
      { key: "E", text: "Mengutamakan agitasi politik yang ekspresif" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: C — Setelah dibubarkannya PNI lama pada tanggal 25 April 1931, maka Muh. Hatta dan Syahrir mendirikan partai PNI Baru dengan tujuan Indonesia merdeka serta berasaskan selfhelp dan nonkooperasi. Partai baru ini berbeda dengan parta PNI sebelumnya yang lebih mengutamakan memobilisasi massa atau agitasi politik yang ekspresif karena lebih mengutamakan pendidikan kader demokrat sejati."
  },
  {
    id: 50,
    question: "Berikut ini yang bukan termasuk fungsi dari semboyan Bhinneka Tunggal Ika dalam kehidupan masyarakat dan bangsa Indonesia adalah…",
    options: [
      { key: "A", text: "Mewujudkan perdamaian dan ketertiban internasional" },
      { key: "B", text: "Mewujudkan masyarakat Indonesia yang madani" },
      { key: "C", text: "Membantu mewujudkan cita-cita luhur bangsa Indonesia" },
      { key: "D", text: "Mempertahankan persatuan dan kesatuan Indonesia" },
      { key: "E", text: "Menghambat semua konflik yang didasari atas kepentingan pribadi dan kelompok" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Nasionalisme & Wawasan Kebangsaan | SIKAT: A — Berikut ini adalah fungsi dari semboyan Bhinneka Tunggal Ika dalam kehidupan masyarakat dan bangsa Indonesia: a. Mewujudkan perdamaian dan ketertiban nasional b. Mewujudkan masyarakat Indonesia yang madani c. Membantu mewujudkan cita-cita luhur bangsa Indonesia d. Mempertahankan persatuan dan kesatuan Indonesia e. Menghambat semua konflik yang didasari atas kepentingan pribadi dan kelompok f. Menjadi filter bagi masuknya budaya asing"
  }
];


const belaNegaraSubtes1: PracticeQuestion[] = [
  {
    id: 1,
    question: "Sikap dan perilaku warga negara yang timbul karena rasa cinta tanah air berdasarkan Pancasila dan UUD 1945 dalam menjamin kelangsungan hidup bangsa dan negara. Pernyataan tersebut merupakan pengertian … (Bela Negara)",
    options: [
      { key: "A", text: "Bela negara" },
      { key: "B", text: "Konsepsi ketahanan" },
      { key: "C", text: "Sinhankamrata" },
      { key: "D", text: "Sistem keamanan nasional" },
      { key: "E", text: "Sistem Integritas Nasional" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Sikap dan perilaku warga negara yang dijiwai kecintaannya terhadap Negara Kesatuan Republik Indonesia berdasar-kan Pancasila dan UUD 1945 dalam men-jamin kelangsungan hidup bangsa dan negara. Pernyataan tersebut merupakan pengertian Bela Negara."
  },
  {
    id: 2,
    question: "Cara aparatur negara dalam menjalankan tugas dan kewajibannya dengan Legal and Constitutional Approach sesuai dengan nilai Pancasila diwujudkan dengan … (Integritas)",
    options: [
      { key: "A", text: "Sumpah jabatan sesuai dengan agama dan keyakinan" },
      { key: "B", text: "Menjalankan tugas berlandasakan kode etik dan kode perilaku sesuai dengan sumpah jabatan yang melekat" },
      { key: "C", text: "Menjalankan kewenangan sesuai dengan perintah atasan atau pejabat berwenang lainnya" },
      { key: "D", text: "Meyakini Pancasila sebagai pedoman hidup berbangsa dan bernegara" },
      { key: "E", text: "Memberikan pelayanan publik yang transparan dan profesional serta menjaga kerahasiaan negara" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Bentuk pendekatan legal dan konstitusi (Legal and Constitutional Approach) sebagai seorang aparatur penyelenggara negara di Indonesia adalah dengan bersikap dan bertingkah laku sesuai dengan kode etik dan kode perilaku ASN serta menjamin kerahasiaan negara sesuai dengan sumpah jabatan yang melekat untuk menunjukkan integritas diri yang bermoral. Norma etika PNS atau cara aparatur pemerintah, yaitu PNS/ ASN, dalam menjalankan tugas dan kewajibannya tidak hanya terikat pada legal and constitutional approach, tetapi juga sociological approach, psychological approach, philosophical approach, religious approach, dan ethical approach/pendekatan etika."
  },
  {
    id: 3,
    question: "Berikut ini yang bukan termasuk tujuan bela negara adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Mempertahankan kelangsungan hidup bangsa dan negara" },
      { key: "B", text: "Merupakan panggilan sejarah dan kejayaan masa lalu" },
      { key: "C", text: "Menjalankan nilai-nilai pancasila dan UUD 1945" },
      { key: "D", text: "Berbuat yang terbaik bagi bangsa dan negara" },
      { key: "E", text: "Menjaga identitas dan integritas bangsa/ negara" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Berikut adalah beberapa tujuan dari dilangsungkannya bela negara: a. Mempertahankan kelangsungan hidup bangsa dan negara b. Melestarikan budayaMenjalankan nilai-nilai pancasila dan UUD 1945 c. Berbuat yang terbaik bagi bangsa dan negara d. Menjaga identitas dan integritas bangsa/ negara"
  },
  {
    id: 4,
    question: "Sistem etatisme yang dilakukan suatu negara merupakan salah satu bentuk ATHG (Ancaman Tantangan, Hambatan, dan Gangguan) yang mengancam bidang … suatu negara. (Bela Negara)",
    options: [
      { key: "A", text: "sosial" },
      { key: "B", text: "budaya" },
      { key: "C", text: "tata negara" },
      { key: "D", text: "politik" },
      { key: "E", text: "ekonomi" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Selain ancaman dalam bidang militer, kita juga harus mewaspadai adanya ancaman di bidang ekonomi, yaitu sebagai berikut. a. Sistem Free fight liberalism, sistem persaingan bebas yang saling menghancurkan dan dapat menumbuhkan eksploitasi masyarakat dan bangsa lain. b. Sistem etatisme, dalam arti negara beserta aparatur negara bersifat dominan dan mematikan potensi dan daya kreasi unit-unit ekonomi di luar sektor negara. c. Pemusatan kekuatan ekonomi pada suatu kelompok dalam bentuk monopoli yang merugikan masyarakat dan bertantangan dengan cita-cita keadilan sosial."
  },
  {
    id: 5,
    question: "Berikut ini yang bukan merupakan nilai-nilai dasar yang harus dipegang teguh oleh tiap pegawai ASN saat melaksanakan tugas dan kewajibannya dalam pemerintahan adalah … (Integritas)",
    options: [
      { key: "A", text: "Menciptakan lingkungan kerja yang nondiskriminatif" },
      { key: "B", text: "Memelihara dan menjunjung tinggi standar etika yang luhur" },
      { key: "C", text: "Setia dan mempertahankan norma-norma sosial serta pemerintahan yang sah" },
      { key: "D", text: "Memegang teguh ideologi Pancasila" },
      { key: "E", text: "Menjalankan tugas secara profesional dan tidak berpihak" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Berikut ini merupakan nilai-nilai dasar yang harus dipegang teguh oleh tiap pegawai ASN saat melaksanakan tugas dan kewajibannya dalam pemerintahan: a. Menciptakan lingkungan kerja yang nondiskriminatif b. Memelihara dan menjunjung tinggi standar etika yang luhur c. Setia dan mempertahankan UUD 1945 serta pemerintahan yang sah d. Memegang teguh ideologi Pancasila e. Menjalankan tugas secara profesional dan tidak berpihak f. Mengabdi kepada negara dan rakyat Indonesia"
  },
  {
    id: 6,
    question: "Menurut UU No. 31/1999 jo No. UU 20/2001 terdapat 7 kelompok tindak pidana korupsi. Berikut ini yang tidak termasuk kelompok tindak pidana korupsi tersebut adalah … (Integritas)",
    options: [
      { key: "A", text: "Kerugian keuangan negara" },
      { key: "B", text: "Pemerasan" },
      { key: "C", text: "Perbuatan curang" },
      { key: "D", text: "Penggelapan jabatan" },
      { key: "E", text: "Penipuan pembukuan" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Setiap negara memiliki undangundang yang berbeda terkait dengan Tindak Pidana Korupsi. Menurut UU No. 31/1999 jo No. UU 20/2001 terdapat 7 kelompok tindak pidana korupsi, yaitu: a. Kerugian keuangan negara b. Suap-menyuap c. Pemerasan d. Perbuatan curang e. Penggelapan jabatan f. Benturan kepentingan dan Pengadaan g. Gratifikasi"
  },
  {
    id: 7,
    question: "Dalam sistem pertahanan dan keamanan rakyat semesta, POLRI berfungsi sebagai … (Bela Negara)",
    options: [
      { key: "A", text: "Kekuatan utama sistem keamanan" },
      { key: "B", text: "Kekuatan utama sistem pertahanan" },
      { key: "C", text: "Kekuatan penting sistem pertahanan" },
      { key: "D", text: "Kekuatan pendukung sistem keamanan" },
      { key: "E", text: "Kekuatan pendukung sistem pertahanan" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Dalam sistem pertahanan dan keamanan semesta, TNI berfungsi sebagai kekuatan utama sistem pertahanan, POLRI berfungsi sebagai kekuatan utama sistem keamanan, dan rakyat berfungsi sebagai kekuatan pendukung."
  },
  {
    id: 8,
    question: "Dari pernyataan di bawah ini, manakah yang lebih tepat dan perlu menjadi pola pikir PNS yang anti korupsi … (Integritas)",
    options: [
      { key: "A", text: "Melakukan pengujian kesadaran anti korupsi pada tiap ASN terlebih dahulu sehingga timbul kesadaran untuk bersikap antikorupsi baru kemudian secara khusus mempelajari delik dan modus korupsi" },
      { key: "B", text: "Dengan memahami delik dan modus korupsi secara mendalam maka secara otomatis setiap ASN akan terhindari dari niat dan perilaku tindak pidana korupsi" },
      { key: "C", text: "Mempelajari contoh-contoh nyata dari tindak pidana korupsi di sekitar akan memudahkan ASN untuk menjauhkan diri dari perilaku tindak pidana korupsi" },
      { key: "D", text: "Meningkatkan pengetahuan mengenai dampak tindak pidana korupsi bagi diri dan lembaga akan menjauhkan ASN dari tindak pidana korupsi secara keseluruhan" },
      { key: "E", text: "Bekerja di lingkungan yang memiliki sistem integritas yang buruk dalam rangka meningkatkan kemampuan dan kekuatan integritas diri" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Dari pilihan jawaban yang disediakan, pernyataan yang lebih tepat dan perlu menjadi pola pikir PNS yang anti korupsi adalah memastikan adanya kesadaran anti korupsi terlebih dahulu hingga mun-cul niat memberantas atau antikor-upsi, baru kemudian mempelajari secara de-tail tentang delik dan modus korupsi."
  },
  {
    id: 9,
    question: "Setiap warga negara dalam keadaan tertentu dapat dipaksakan oleh negara untuk ikut serta dalam pembelaan negara, hal ini sesuai dengan makna yang terkandung dalam UUD 1945 Pasal … (Bela Negara)",
    options: [
      { key: "A", text: "27 ayat 1" },
      { key: "B", text: "29 ayat 2" },
      { key: "C", text: "27 ayat 3" },
      { key: "D", text: "27 ayat 2" },
      { key: "E", text: "29 ayat 1" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Setiap warga negara dalam keadaan ter-tentu dapat dipaksakan oleh negara un-tuk ikut serta dalam pembelaan negara, hal ini sesuai dengan makna yang ter-kandung dalam UUD 1945 Pasal 27 ayat (3) dan UU No. 3 Tahun 2002."
  },
  {
    id: 10,
    question: "Untuk menjamin kinerja pegawai maupun organisasi secara internal dan eksternal perlu dilakukan survei penilaian integritas organisasi dan jabatan secara berkala. Selain itu, pengadaan SPI ini juga dapat digunakan untuk … (Integritas) 105",
    options: [
      { key: "A", text: "Meningkatkan kesadaran resiko korupsi dan perbaikan sistem anti korupsi di suatu instansi" },
      { key: "B", text: "Menjamin akuntabilitas pengelolaan anggaran antar instansi yang berkaitan" },
      { key: "C", text: "Mengindentifikasi pegawai atau instansi mana yang rentan melakukkan korupsi" },
      { key: "D", text: "Indikator keberhasilan suatu institusi menjaga komitmen dan integritas lembaganya" },
      { key: "E", text: "Sebagai bahan evaluasi kerja untuk menghindari korupsi" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Untuk menjamin kinerja pegawai maupun organisasi secara internal dan eksternal perlu dilakukan survei penilaian integritas organisasi dan jabatan secara berkala. Selain itu, pengadaan SPI ini ju-ga dapat digunakan untuk meningkatkan kesadaran resiko korupsi dan perbaikan sistem anti korupsi di suatu instansi."
  },
  {
    id: 11,
    question: "Terdapat beragam fungsi bela negara, diantaranya adalah sebagai berikut, kecuali … (Bela Negara)",
    options: [
      { key: "A", text: "Menjaga keutuhan wilayah negara." },
      { key: "B", text: "Mempertahankan Negara dari berbagai ancaman." },
      { key: "C", text: "Menunjukkan kekuatan Indonesia kepada dunia internasional." },
      { key: "D", text: "Merupakan panggilan sejarah." },
      { key: "E", text: "Merupakan kewajiban setiap warga negara" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Terdapat beragam Fungsi bela negara, diantaranya adalah sebagai berikut: ⇒ Menjaga keutuhan wilayah negara. ⇒ Mempertahankan Negara dari berbagai ancaman. ⇒ Merupakan panggilan sejarah. ⇒ Merupakan kewajiban setiap warga negara."
  },
  {
    id: 12,
    question: "Berikut ini yang bukan merupakan sistem-sistem khusus untuk pengendalian korupsi dan standar etika adalah … (Integritas)",
    options: [
      { key: "A", text: "Peningkatan peran pengawasan internal" },
      { key: "B", text: "Post-employment" },
      { key: "C", text: "Integrity checking" },
      { key: "D", text: "Revitalisasi kode etik dan pedoman perilaku" },
      { key: "E", text: "Pengembangan Standar Operasional Prosedur" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Sistem-sistem khusus untuk pengendalian korupsi dan standar etika contohnya adalah: Peningkatan Peran Pengawasan Internal, Post Employment, Integrity checking, pengungkapan isu integritas, pengendalian gratifikasi, pelaporan harta kekayaan, analisis risiko terhadap integritas, revitalisasi kode etik dan pedoman perilaku, sistem dan kebijakan pengembangan SDM, seleksi dan keteladanan pimpinan puncak, serta evaluasi eksternal integritas."
  },
  {
    id: 13,
    question: "Pernyataan di bawah ini yang tidak termasuk kode etik dan kode perilaku ASN sebagaimana telah diatur dalam UU ASN adalah … (Integritas)",
    options: [
      { key: "A", text: "Melaksanakan tugasnya sesuai dengan perintah atasan atau pejabat yang berwenang sejauh tidak bertentangan dengan ketentuan peraturan perundang undangan dan etika pemerintahan" },
      { key: "B", text: "Menggunakan kekayaan dan barang milik negara secara bertanggung jawab, efektif, dan efisien" },
      { key: "C", text: "Mengaktualisasikan wawasan kebangsaan dan jiwa nasionalisme dalam menjalankan profesinya sebagai pelayan publik yang berintegritas" },
      { key: "D", text: "Memegang teguh nilai dasar ASN dan selalu menjaga reputasi dan integritas ASN" },
      { key: "E", text: "Melaksanakan ketentuan peraturan perundang-undangan mengenai disiplin pegawai ASN" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Bahwa ASN harus berintegritas tinggi adalah bagian dari kode etik dan kode perilaku yang telah diatur di dalam UU ASN. Berdasarkan pasal 5 UU ASN ada dua belas kode etik dan kode perilaku ASN itu, yaitu: a. Melaksanakan tugasnya dengan jujur, bertanggung jawab, dan berintegritas tinggi; b. Melaksanakan tugasnya dengan cermat dan disiplin; c. Melayani dengan sikap hormat, sopan, dan tanpa tekanan; d. Melaksanakan tugasnya sesuai dengan ketentuan peraturan perundang-undangan; e. Melaksanakan tugasnya sesuai dengan perintah atasan atau pejabat yang berwenang sejauh tidak bertentangan dengan ketentuan peraturan perundang undangan dan etika pemerintahan; f. Menjaga kerahasiaan yang menyangkut kebijakan negara; g. Menggunakan kekayaan dan barang milik negara secara bertanggung jawab, efektif, dan efisien; h. Menjaga agar tidak terjadi konflik kepentingan dalam melaksanakan tugasnya; i. Memberikan informasi secara benar dan tidak menyesatkan kepada pihak lain yang memerlukan informasi terkait kepentingan kedinasan; j. Tidak menyalahgunakan informasi intern negara, tugas, status, kekuasaan, dan jabatannya untuk mendapat atau mencari keuntungan atau manfaat bagi diri sendiri atau untuk orang lain; k. Memegang teguh nilai dasar ASN dan selalu menjaga reputasi dan integritas ASN; dan l. Melaksanakan ketentuan peraturan perundang-undangan mengenai disiplin pegawai ASN."
  },
  {
    id: 14,
    question: "Meskipun saat ini negara Indonesia tidak sedang dalam keadaan perang, semangat dan kesadaran bela negara harus tetap ada dan diwujudkan dalam bentuk lain dalam rangka … (Bela Negara)",
    options: [
      { key: "A", text: "menjaga kedaulatan NKRI" },
      { key: "B", text: "menolak paham dan budaya barat" },
      { key: "C", text: "meningkatkan kemajuan bangsa" },
      { key: "D", text: "mengawasi ancaman dari luar negeri" },
      { key: "E", text: "menguatkan solidaritas organis" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Meskipun saat ini negara Indonesia tidak sedang dalam keadaan perang, seman-gat dan kesadaran bela negara harus tetap ada dan diwujudkan dalam bentuk lain dalam rangka meningkatkan kemajuan bangsa."
  },
  {
    id: 15,
    question: "Dalam rangka meningkatkan etos kerja dan membentu karakter penyelenggara negara yang senantiasa tanggap, terbuka, dan berintegritas maka dalam hal ini diperlukan adanya … (Integritas) 106",
    options: [
      { key: "A", text: "Sumpah setia jabatan" },
      { key: "B", text: "Diklat prajabatan" },
      { key: "C", text: "Peraturan perundang-undangan" },
      { key: "D", text: "Seminar kepegawaian" },
      { key: "E", text: "Kode etik dan kode Perilaku" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Untuk membentuk karakter penyeleng-gara negara yang memiliki sikap  kritis, ra-sional, dan berintegritas tinggi maka da-lam hal ini diperlukan adanya Kode Etik dan Kode Perilaku Penyelenggara Negara sebagai pedoman sikap, tingkah laku, dan perbuatan pegawai dalam melaksanakan tugas pokok dan fungsi serta pergaulan hidup seharihari yang bertujuan untuk menjaga martabat dan kehormatan pegawai, bangsa, dan negara. Selain itu juga untuk mencegah terjadinya pelanggaran disiplin di ling-kungan kerja."
  },
  {
    id: 16,
    question: "Seorang pejabat publik yang Pancasilais akan senantiasa kompeten, berperilaku dengan cara yang etis dan dapat dipercaya dalam hubungan mereka dengan manajemen, rekan kerja, bawahan langsung, dan pihak luar. Dengan begitu, fungsi Pancasila dalam hal ini dijadikan sebagai … (Integritas)",
    options: [
      { key: "A", text: "Ideologi" },
      { key: "B", text: "Pedoman hidup" },
      { key: "C", text: "Filter tingkah laku" },
      { key: "D", text: "Parameter baik dan buruk" },
      { key: "E", text: "Kepribadian dan karakter diri" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Seorang pejabat publik yang Pancasilais akan senantiasa kompeten, berperilaku dengan cara yang etis dan dapat di-percaya dalam hubungan mereka dengan manajemen, rekan kerja, bawahan langsung, dan pihak luar. Dengan begitu, fungsi Pancasila dalam hal ini di-jadikan sebagai parameter untuk mem-bedakan yang benar dan yang salah, yang baik dan yang buruk di dalam ting-kah laku manusia (sebagai warga negara atau aparatur) dalam pergaualan hidup kemasyarakatan dan kenegaraan."
  },
  {
    id: 17,
    question: "Faktor yang menyebabkan korupsi meliputi dua faktor yaitu faktor internal dan eksternal. Berikut ini yang bukan termasuk faktor eksternal adalah … (Integritas)",
    options: [
      { key: "A", text: "Instabilitas politik" },
      { key: "B", text: "Pemimpin yang buruk" },
      { key: "C", text: "Gaji yang rendah" },
      { key: "D", text: "Lemahnya hukum" },
      { key: "E", text: "Gaya hidup konsumtif" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Faktor yang menyebabkan korupsi meliputi dua faktor yaitu faktor internal dan eksternal. Faktor internal berawal dari dalam diri pelaku dan faktor eksternal adalah penyebab dari luar. Faktor internal yang menyebabkan korupsi, yaitu: sifat tamak, moral yang rendah, dan gaya hidup konsumtif. Sedangkan, faktor eksternal yang menyebabkan korupsi dapat ditinjau dari 4 aspek, yaitu: a. Ekonomi  contoh: rendahnya gaji yang diterima b. Politik  contoh: Tidak stabilnya kondisi politik c. Organisasi  contoh: Kurang adanya sikap keteladanan dari pimpinan kepada bawahan d. Hukum  contoh: lemahnya hukum dan buruknya perundangundangan"
  },
  {
    id: 18,
    question: "Berikut ini merupakan asas pengembangan ketahanan nasional bangsa Indonesia, kecuali … (Bela Negara)",
    options: [
      { key: "A", text: "Individual" },
      { key: "B", text: "Mawas diri" },
      { key: "C", text: "Kesejahteraan dan keamanan" },
      { key: "D", text: "Memperkuat rasa keadilan" },
      { key: "E", text: "Kekeluargaan" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Berikut ini merupakan asas pengembangan ketahanan nasional bangsa Indonesia, yaitu: a. Mawas diri b. Kesejahteraan dan keamanan c. Memperkuat rasa keadilan d. Kekeluargaan"
  },
  {
    id: 19,
    question: "Setiap pegawai ASN tidak boleh mengejar keuntungan pribadi atau instansinya belaka, tetapi pelayanan harus diberikan dengan maksud memperdayakan masyarakat, menciptakan kesejahteraan masyarakat yang lebih baik merupakan peran pegawai ASN sebagai … (Integritas)",
    options: [
      { key: "A", text: "pelayan publik" },
      { key: "B", text: "pegawai negara" },
      { key: "C", text: "penyelenggara pembangunan nasional" },
      { key: "D", text: "pelaksana kebijakan publik" },
      { key: "E", text: "perekat dan pemersatu bangsa" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Sebagai pelayan publik, setiap pegawai ASN senantiasa bersikap adil dan tidak diskriminasi dalam memberikan pelayanan kepada masyarakat. Mereka harus bersikap profesional dan berintegritas dalam memberikan pelayanan. Tidak boleh mengejar keuntungan pribadi atau instansinya belaka, tetapi pelayanan harus diberikan dengan maksud memperdayakan masyarakat, menciptakan kesejahteraan masyarakat yang lebih baik. Untuk itu integritas menjadi penting bagi setiap pegawai ASN. Senantiasa menjunjung tinggi nilai-nilai kejujuran, keadilan, tidak korupsi, transparan, akuntabel, dan memuaskan publik. 193"
  },
  {
    id: 20,
    question: "Kesadaran keanggotaan dalam suatu bangsa yang secara potensial atau aktual bersama-sama mencapai, mempertahankan, dan mengabadikan identitas, integritas, kemakmuran, dan kekuatan bangsanya merupakan pengertian dari … (Bela Negara)",
    options: [
      { key: "A", text: "patriotisme" },
      { key: "B", text: "nasionalisme" },
      { key: "C", text: "bela negara" },
      { key: "D", text: "rasa kebangsaan" },
      { key: "E", text: "integrasi nasional" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Kesadaran keanggotaan dalam suatu bangsa yang secara potensial atau aktual bersama-sama mencapai, memper-tahankan, dan mengabadikan identitas, integritas, kemakmuran, dan kekuatan bangsanya merupakan pengertian dari rasa nasionalisme."
  },
  {
    id: 21,
    question: "Agar tidak terjadi konflik dengan negara-negara yang berbatasan langsung dengan Indonesia, maka diperlukan wawasan Nusantara sebagai pembatasan negara. Hal ini merupakan fungsi wawasan Nusantara sebagai wawasan … (Bela Negara)",
    options: [
      { key: "A", text: "pertahanan" },
      { key: "B", text: "keamanan" },
      { key: "C", text: "kewilayahan" },
      { key: "D", text: "pembangunan" },
      { key: "E", text: "politik" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Wawasan nusantara sebagai wawasan kewilayahan, sehingga berfungsi dalam pembatasan negara, agar tidak terjadi sengketa dengan negara tetangga."
  },
  {
    id: 22,
    question: "Korupsi Yang dilakukan oleh individu karena memiliki kesempatan untuk mendapat keuntungan dari pengetahuan dan pemahamannya atas sesuatu  yang hanya diketahui sendiri merupakan pengertian korupsi … (Integritas)",
    options: [
      { key: "A", text: "Oportunis" },
      { key: "B", text: "Nepotistik" },
      { key: "C", text: "Ekstroaktif" },
      { key: "D", text: "Autogenik" },
      { key: "E", text: "Investif" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Korupsi Yang dilakukan oleh individu karena memiliki kesempatan untukk mendapat keuntungan dari pengetahuan dan pemahamannya atas sesuatu yang hanya diketahui sendiri merupakan pengertian korupsi autogenik."
  },
  {
    id: 23,
    question: "Di era revolusi industri 4.0, Good governance saja tidak cukup melainkan saat ini tata kelola pemerintahan harus bertransformasi ke dynamic governance yang ditopang oleh … (Integritas)",
    options: [
      { key: "A", text: "Kepemimpinan berbasis kepedulian" },
      { key: "B", text: "ASN yang Pancasilais dan anti korupsi" },
      { key: "C", text: "Kepemimpinan yang bersih dan profesional" },
      { key: "D", text: "ASN yang memiliki jiwa nasionalisme dan wawasan kebangsaan" },
      { key: "E", text: "ASN yang berjiwa melayani bukan dilayani" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Era revolusi industri 4.0, yakni menekankan pada pola digital economy, artificial intelligence, big data, robotic, dan lain sebagainya atau dikenal dengan fenomena disruptive innovation. Di era industri 4.0, Good governance saja tidak cukup melainkan saat ini tata kelola pemerintahan harus bertransformasi ke dynamic governance yang ditopang oleh kepemimpinan yang berbasis kepedulian atau awarness based leadership."
  },
  {
    id: 24,
    question: "Usaha yang bersifat mengubah atau merombak kebijaksanaan yang dilakukan secara konsepsional melalui tindak kriminal dan politis adalah pengertian dari … (Bela Negara)",
    options: [
      { key: "A", text: "ancaman" },
      { key: "B", text: "hambatan" },
      { key: "C", text: "gangguan" },
      { key: "D", text: "tantangan" },
      { key: "E", text: "konflik" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Ancaman adalah usaha yang bersifat mengubah atau merombak kebijaksanaan yang dilakukan secara konsepsional melalui tindak kriminal dan politis."
  },
  {
    id: 25,
    question: "Pengarah dalam menyatukan pola pikir, pola tindak, dan cara kerja intersektor, antarsektor, dan multidisipliner. Cara kerja ini selanjutnya diterjemahkan dalam RJP yang dibuat oleh pemerintah yang mencakup kebijakan dan strategi pembangunan dalam setiap sektor untuk mencapai tujuan nasional mewujudkan masyarakat adil dan makmur merupakan salah satu … ketahanan nasional. (Bela Negara)",
    options: [
      { key: "A", text: "prinsip" },
      { key: "B", text: "fungsi" },
      { key: "C", text: "asas" },
      { key: "D", text: "ideologi" },
      { key: "E", text: "cita-cita" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Pengarah dalam menyatukan pola pikir, pola tindak, dan cara kerja intersektor, antarsektor, dan multidisipliner. Cara kerja ini selanjutnya diterjemahkan dalam RJP yang dibuat oleh pemerintah yang mencakup kebijakan dan strategi pembangunan dalam setiap sektor untuk mencapai tujuan nasional mewujudkan masyarakat adil dan makmur merupakan salah satu fungsi ketahanan nasional."
  },
  {
    id: 26,
    question: "Konsepsi ketahanan nasional merupakan prasyarat untuk mewujudkan … (Bela Negara)",
    options: [
      { key: "A", text: "Masyarakat madani" },
      { key: "B", text: "Pembangunan nasional" },
      { key: "C", text: "Geostrategi nasional" },
      { key: "D", text: "Geopolitik nasional" },
      { key: "E", text: "Sistem integritas nasional" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Geostrategi Indonesia dipengaruhi oleh kepemimpinan pemerintahan dalam mengembangkan kekuatan bangsa untuk dapat menjamin kelangsungan hidup bangsa dan negara untuk mencapai tujuan nasional. Untuk mewujudkannya diperlukan konsepsi yang dinamakan konsepsi ketahanan nasional. Konsepsi ketahanan nasional merupakan pengembangan kekuatan nasional melalui pengaturan dan penyelenggaraan serta keamanan yang seimbang, serasi, selaras dalam seluruh aspek kehidupan secara komprehensif dan integral serta terpadu berdasarkan Pancasila, UUD 1945, dan Wawasan Nusantara. 194"
  },
  {
    id: 27,
    question: "Agar setiap pegawai ASN memiliki karakter kepublikan yang kuat dan mampu melaksanakan fungsi dan tugasnya, sesuai bidangnya masing—masing, maka dalam diri setiap pegawai ASN haruslah … (Integritas)",
    options: [
      { key: "A", text: "Menanamkan kesadaran bahwa tugasnya adalah melayani bukan dilayani" },
      { key: "B", text: "Memahami dan mengaktualisasikan Pancasila, semangat nasionalisme, dan wawasan kebangsaan dalam kehidupannya" },
      { key: "C", text: "Mengetahui dan memahani nilainilai dasar ASN sebagai landasan kerja dan mengaktualisasikannya dalam kehidupan" },
      { key: "D", text: "Mengikuti perkembangan zaman dan terus mempelajari teknologi terbaru guna menghadapi era industri 4.0" },
      { key: "E", text: "Memahami dan mengaktualisasikan nilai-nilai dasar ASN yang berkomitmen, nasionalis, dan anti korupsi 108" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Nilai-nilai yang senantiasa berorientasi pada kepentingan publik (kepublikan) mejadi nilai dasar yang harus dimiliki oleh setiap pegawai ASN. Untuk itu pegawai ASN harus memahami dan mampu mengaktualisasikan Pancasila dan semangat nasionalisme serta wawasan kebangsaan dalam setiap pelaksanaan fungsi dan tugasnya, sesuai bidangnya masing-masing."
  },
  {
    id: 28,
    question: "Para Pejabat Publik baik pemerintah maupun pihak-pihak yang terlibat dapat mengetahui sekaligus mengawasi agar tidak terjadi penyimpangan maupun peluang korupsi. Para pejabat yang berperan tersebut harus memiliki pengetahuan dan kompetensi dalam hal … (Integritas)",
    options: [
      { key: "A", text: "Manajemen" },
      { key: "B", text: "Pelayanan publik" },
      { key: "C", text: "Perpajakan" },
      { key: "D", text: "Pengadaan barang dan jasa" },
      { key: "E", text: "Administrasi kepegawaian" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Para Pejabat Publik baik pemerintah maupun pihak-pihak yang terlibat dapat mengetahui sekaligus mengawasi agar tidak terjadi penyimpangan maupun peluang korupsi. Para pejabat yang ber-peran tersebut harus memiliki penge-tahuan dan kompetensi dalam masalah pengadaan barang dan jasa pemerintah, agar dana publik dan uang Negara dapat dipertanggungjawabkan dengan benar."
  },
  {
    id: 29,
    question: "Sebelum dibentuknya Tentara Nasional Indonesia (TNI) pada tanggal 3 Juni 1947, pada tanggal 26 Januari 1946 dibentuk … memelihara keselamatan dan keamanan rakyat. (Bela Negara)",
    options: [
      { key: "A", text: "BKR" },
      { key: "B", text: "TKR" },
      { key: "C", text: "TRI" },
      { key: "D", text: "KKR" },
      { key: "E", text: "ABRI" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Pada tanggal 5 Oktober 1945, pemerintah RI mengeluarkan maklumat tentang pembentukan Tentara Keamanan Rakyat (TKR). Pemimpin tertinggi TKR ialah Supriyadi (pemimpin pemberontakan PETA di Blitar), dan kepala staf umum ialah Oerip Soemohardjo. Berhubung Supriyadi tidak diketahui keberadaannya, maka jabatan pemimpin tertinggi TKR kosong. Pada bulan November 1945 diselenggarakan konferensi TKR yang dihadiri oleh wakil-wakil TKR. Akhirnya kolonel Soedirman, Panglima Divisi V / Bayumas, yang pada saat itu bertempur di Ambarawa terpilih sebagai pemimpin tertinggi TKR. Sesudah diangkatnya Soedirman sebagai Panglima Besar TKR, pada tanggal 1 Januari 1946 Tentara Keamanan Rakyat diubah manjadi Tentara Keselamatan Rakyat tanggal 26 Januari 1946 TKR diubah menjadi Tentera Republik Indonesia (TRI). Pada tannggal 3 Juni 1947 dikeluarkan penetapan presiden, yaitu : TRI, badan perjuangan dan laskar-laskar disatukan dalam organisasi yang disebut Tentara Nasional Indonesia (TNI), maka pada tanggal 3 Juni 1947 disahkan berdirinya TNI."
  },
  {
    id: 30,
    question: "Dengan mencermati adanya berbagai kondisi masa lalu dan masa kini serta tantangan masa depan, diperlukan pokok-pokok etika kehidupan berbangsa, salah satunya adalah dengan mengimplementasikan etika penegakan hukum yang berkeadilan dalam lembaga peradilan yang dimaksudkan untuk … (Bela Negara)",
    options: [
      { key: "A", text: "menghindarkan penggunaan hukum yang berpihak pada penguasa" },
      { key: "B", text: "terwujudnya ketaatan terhadap hukum dan seluruh peraturan perundang-undangan" },
      { key: "C", text: "menumbuhkan kesadaran bahwa tertib sosial, ketenangan dan keteraturan hidup bersama" },
      { key: "D", text: "menjamin tegaknya supremasi dan kepastian hukum" },
      { key: "E", text: "menjunjung tinggi nilai-nilai kemanusian agar warga mampu menjaga harkat dan martabatnya" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Dengan mencermati adanya berbagai kondisi masa lalu dan masa kini serta tan-tangan masa depan, diperlukan pokok-pokok etika kehidupan berbangsa, salah satunya adalah dengan mengimplemen-tasikan etika penegakan hukum yang berkeadilan dalam lembaga peradilan yang dimaksudkan untuk menumbuhkan kesadaran bahwa tertib sosial, ketenangan dan keteraturan hidup ber-sama hanya dapat diwujudkan dengan ketaatan terhadap hukum dan seluruh peraturan yang berpihak kepada keadi-lan. Keseluruhan aturan hukum yang menjamin tegaknya supremasi dan kepastian hukum sejalan dengan upaya pemenuhan rasa keadilan yang hidup dan berkembang di dalam masyarakat. 195"
  },
  {
    id: 31,
    question: "Dalam rangka mencapai tujuan nasional yang baik dan menciptakan good governance maka diperlukan norma etika PNS yang landasan konstitusionalnya adalah … (Integritas)",
    options: [
      { key: "A", text: "Pancasila" },
      { key: "B", text: "Pembukaan UUD 1945" },
      { key: "C", text: "UUD 1945" },
      { key: "D", text: "RENSTRANAS" },
      { key: "E", text: "RENJA" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Landasan konstitusional dari norma etika PNS/ASN yaitu UUD 1945 dan sumber tertib hukum lainnya (Tap MPRS No XX/1966 jo Tap MPR no. III/2000), sedang landasan operasionalnya adalah RENSTRANAS, RENSTRADA, dan RENJA. Ketiga landasan tersebut dijadikan norma etika PNS untuk mencapai tujuan na-sional dengan baik, dan menciptakan good governance (kepemerintahan yang baik)."
  },
  {
    id: 32,
    question: "Bentuk usaha pembelaan negara meliputi hal-hal berikut ini, kecuali… (Bela Negara)",
    options: [
      { key: "A", text: "Pelestarian budaya daerah dan bahasa daerah" },
      { key: "B", text: "Pendidikan Kewarganegaraan" },
      { key: "C", text: "Pelatihan Dasar Kemiliteran" },
      { key: "D", text: "Pengabdian sebagai Tentara Nasional Indonesia" },
      { key: "E", text: "Pengabdian sesuai dengan keahlian" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Bentuk usaha pembelaan negara meliputi hal-hal berikut : a. Pendidikan Kewarganegaraan b. Pelatihan Dasar Kemiliteran c. Pengabdian sebagai Tentara Nasional Indonesia (TNI) d. Pengabdian sesuai dengan Keahlian atau Profesi"
  },
  {
    id: 33,
    question: "Melakukan proteksi integritas sehingga pengaruh negatif dari lingkungan tidak masuk dalam diri seseorang dapat dilakukan dengan cara … (Integritas)",
    options: [
      { key: "A", text: "Melakukan disasosiasi lingkungan" },
      { key: "B", text: "Memperbanyak teman yang berperilaku positif" },
      { key: "C", text: "Memperbanyak pengetahuan akan dampak negatif dari perilaku negative" },
      { key: "D", text: "Membangun sistem integritas" },
      { key: "E", text: "Memperbaiki lingkungan dari dalam ke luar secara serempak  109" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Proteksi integritas agar pengaruh lingkungan negatif tidak dapat masuk dalam diri kita dapat dilakukan dengan: a. Melakukan simbolisasi yang dilengkapi dengan imajinasi, sugesti dan asosiasi bahwa pengaruh tersebut hanya ada diluar diri kita dan tidak pernah masuk ke dalam diri b. Melakukan dis-asosiasi, yaitu keluar dari lingkaran pengaruh negatif tersebut c. Melakukan Multi Protection of Integrity"
  },
  {
    id: 34,
    question: "Setiap pegawai ASN tidak boleh mengejar keuntungan pribadi atau instansinya belaka, namun memberikan pelayanan yang bermaksud untuk memberdayakan masyarakat adalah salah satu fungsi pegawai ASN sebagai … (Integritas)",
    options: [
      { key: "A", text: "pelayan publik" },
      { key: "B", text: "perekat dan pemersatu bangsa" },
      { key: "C", text: "pelaksana kebijakan publik" },
      { key: "D", text: "pegawai pemerintah" },
      { key: "E", text: "agen pemberdayaan" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Sebagai pelayan publik, setiap pegawai ASN senantiasa bersikap adil dan tidak diskriminasi dalam memberikan pelayanan kepada masyarakat. Mereka harus bersikap profesional dan berintegritas dalam memberikan pelayanan. Tidak boleh mengejar keuntungan pribadi atau instansinya belaka, tetapi pelayanan harus diberikan dengan maksud memperdayakan masyarakat, menciptakan kesejahteraan masyarakat yang lebih baik. Untuk itu integritas menjadi penting bagi setiap pegawai ASN. Senantiasa menjunjung tinggi nilai-nilai kejujuran, keadilan, tidak korupsi, transparan, akuntabel, dan memuaskan publik."
  },
  {
    id: 35,
    question: "Organisasi pemerintah yang memiliki kewenangan untuk menetapkan kebijakan tentang penyelenggaraan pertahanan negara adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Presiden" },
      { key: "B", text: "TNI" },
      { key: "C", text: "Menteri hankam" },
      { key: "D", text: "POLRI" },
      { key: "E", text: "Presiden dan Menteri hankam" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Presiden merupakan penanggung jawab dalam pengelolaan sistem pertahanan negara, sedangkan Menteri hankam memiliki kewenangan menetapkan kebijakan umum yang ditetapkna oleh presiden."
  },
  {
    id: 36,
    question: "Berikut yang merupakan contoh bentuk pelanggaran kode etik integritas di lingkungan kerja adalah … (Integritas)",
    options: [
      { key: "A", text: "Minum miras dan melakukan perjudian di tempat perjudian sehingga dimuat dalam media massa lokal" },
      { key: "B", text: "Menolak inovasi pihak lain secara agresif terkait aplikasi laporan kependudukan" },
      { key: "C", text: "Dengan sengaja tidak melayani mengacuhkan pertanyaan klien yang hendak berkonsultasi ke kantor" },
      { key: "D", text: "Menemui Wajib Pajak tanpa adanya surat tugas terkait pekerjaan di suatu restoran" },
      { key: "E", text: "Tidak mencatat tanda terima penyerahan berkas" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Berikut yang merupakan contoh bentuk pelanggaran kode etik integritas di lingkungan kerja adalah: a. Minum miras dan melakukan perjudian di tempat perjudian sehingga dimuat dalam media massa lokal (Pelanggaran Disiplin Integritas) b. Menolak inovasi pihak lain secara agresif terkait aplikasi laporan kependudukan (Pelanggaran Kode Etik Kesempurnaan) c. Dengan sengaja tidak melayani mengacuhkan pertanyaan klien yang hendak berkonsultasi ke kantor (Pelanggaran Kode Etik Pelayanan) d. Menemui Wajib Pajak tanpa adanya surat tugas terkait pekerjaan di suatu restoran (Pelanggaran Kode Etik Integritas) e. Tidak mencatat tanda terima penyerahan berkas (Pelanggaran Kode Etik Profesional)"
  },
  {
    id: 37,
    question: "Berikut ini yang tidak termasuk dari bentuk intervensi yang bisa dilakukan oleh negara dalam mendorong terwujudnya keadilan dan kesejahteraan sosial adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Pesangon bagi para orang tua" },
      { key: "B", text: "Kerja 10 jam bagi para pekerja" },
      { key: "C", text: "Perempuan hamil tidak boleh bekerja" },
      { key: "D", text: "Ada uang pengganti untuk ongkos berobat" },
      { key: "E", text: "Standar penghidupan minimum" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Ada beberapa bentuk intervensi yang bisa dilakukan oleh Negara dalam mendorong terwujudnya keadilan dan kesejahteraan sosial, yaitu; a. Standar penghidupan minimum. b. Upah untuk memenuhi keperluan hidup secara sederhana dan layak ditetapkan batas upahnya dengan peraturan yang bijaksana. c. Pesangon (pensiun) bagi para orang tua. d. Kebebasan dari kewajiban membayar pajak bagi mereka yang minim penghasilannya. e. Kerja 8 jam perhari bagi pekerja. f. Anak anak dibawah usia 15 tahun tidak boleh menjadi buruh. g. Perempuan hamil tidak boleh bekerja. h. Ada uang pengganti untuk ongkos berobat."
  },
  {
    id: 38,
    question: "Membangun integritas publik pejabat dan politisi harus didukung dengan modalitas etika publik agar bisa bertindak baik dan berperilaku sesuai standar etika. Salah satu unsur modalitas dalam etika publik adalah … (Integritas)",
    options: [
      { key: "A", text: "Efisiensi" },
      { key: "B", text: "Efektivitas" },
      { key: "C", text: "Netralitas" },
      { key: "D", text: "Profesional" },
      { key: "E", text: "Komunikatif" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Membangun integritas publik pejabat dan politisi harus disertai perbaikan sis-tem akuntabilitas dan transparansi yang didukung modalitas etika. Unsur-Unsur modalitas dalam etika publik yakni akuntabilitas, transparansi dan netralitas."
  },
  {
    id: 39,
    question: "Berikut ini yang bukan merupakan bentuk keikutsertaan warga negara dalam usaha pembelaan negara berdasarkan Pasal 9 ayat (2) UU No. 3 Tahun 2002 adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Pendidikan Kewarganegaraan" },
      { key: "B", text: "Keanggotaan perlindungan masyarakat secara sukarela atau wajib" },
      { key: "C", text: "Pengabdian sebagai TNI secara sukarela atau wajib" },
      { key: "D", text: "Pelatihan dasar kemiliteran secara wajib" },
      { key: "E", text: "Pengabdian sesuai dengan profesi" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Berikut ini merupakan bentuk-bentuk keikutsertaan warga negara dalam usaha pembelaan negara berdasarkan Pasal 9 ayat (2) UU No. 3 Tahun 2002: a. Pendidikan Kewarganegaraan b. Pelatihan dasar kemiliteran secara wajib c. Pengabdian sebagai TNI secara sukarela atau wajib d. Pengabdian sesuai dengan profesi"
  },
  {
    id: 40,
    question: "Salah satu fungsi ASN, yakni sebagai pelaksana kebijakan publik telah diatur dalam … (Integritas) 110",
    options: [
      { key: "A", text: "Pasal 10 Undang-Undang No. 5 Tahun 2014" },
      { key: "B", text: "Pasal 10 Undang-Undang No. 6 Tahun 2014" },
      { key: "C", text: "Pasal 12 Undang-Undang No. 7 Tahun 2014" },
      { key: "D", text: "Pasal 12 Undang-Undang No. 5 Tahun 2014" },
      { key: "E", text: "Pasal 12 Undang-Undang No. 6 Tahun 2015" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Salah satu fungsi ASN, yakni sebagai pelaksana kebijakan publik telah diatur dalam Pasal 10 UU No. 5 Tahun 2014."
  },
  {
    id: 41,
    question: "Rencana Jangka Panjang yang dibuat oleh pemerintah setiap lima tahun sekali merupakan fungsi nyata dari … (Bela Negara)",
    options: [
      { key: "A", text: "Bela negara" },
      { key: "B", text: "Integrasi nasional" },
      { key: "C", text: "Sistem keamanan nasional" },
      { key: "D", text: "Ketahanan nasional" },
      { key: "E", text: "Integritas nasional" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Ketahanan nasional mempunyai fungsi sebagai berikut: a. Pengarah dalam menyatukan pola pikir, pola tindak, dan cara kerja intersektor, antarsektor, dan multidisipliner. Cara kerja ini selanjutnya diterjemahkan dalam RJP (Rencana Jangka Panjang) yang dibuat oleh pemerintah setiap 5 tahun sekali yang mencakup kebijakan dan strategi pembangunan dalam setiap sektor untuk mencapai tujuan nasional mewujudkan masyarakat adil dan makmur. b. Pengarah bagi pengembangan potensi kekuatan bangsa dalam bidang ideologi, politik, ekonomi,  sosial budaya, dan pertahanan keamanan sehingga tercapai kesejahteraan rakyat. c. Daya tangkal, dalam kedudukannya sebagai konsepsi penangkalan, ketahanan nasional Indonesia ditujukan untuk menangkal segala bentuk ancaman, gangguan, hambatan, dan tantangan terhadap identitas, integritas, eksistensi bangsa, dan negara Indonesia dalam aspek: ideologi, politik, ekonomi, sosial budaya, dan pertahanan keamanan."
  },
  {
    id: 42,
    question: "Berdasarkan kamus kompetensi perilaku KPK, yang dimaksud dengan integritas adalah … (Integritas)",
    options: [
      { key: "A", text: "Bertindak secara konsisten antara apa yang dikatakan dengan tingkah lakunya sesuai nilai kode etik dan nilai moral pribadi" },
      { key: "B", text: "Mutu, sifat, dan keadaan yang menggambarkan kesatuan utuh sehingga memiliki potensi dan kemampuan memancarkan kewibawaan dan kejujuran" },
      { key: "C", text: "Tindakan kepengikutan dan ketundukan pada kode etik dan perilaku, serta keutuhan karakter moral dalam rangka terpenuhinya tugas pokok dan fungsi organisasi" },
      { key: "D", text: "Menyatunya pengetahuan moral, pikiran, serta perbuatan sehingga melahirkan kepercayaan" },
      { key: "E", text: "Hubungan keutuhan dan keefektifan seseorang sebagai insan manusia dalam mematuhi kode etik dan perilaku untuk menjaga nama baik dan integritas institusi" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Berdasarkan kamus kompetensi perilaku KPK, yang dimaksud dengan integritas adalah bertindak secara konsisten antara apa yang dikatakan dengan tingkah lakunya sesuai nilai-nilai yang dianut (nilai-nilai dapat berasal dari nilai kode etik di tempat dia bekerja, nilai masyara-kat atau nilai moral pribadi)."
  },
  {
    id: 43,
    question: "Ketahanan nasional bersifat percaya pada kemampuan dan kekuatan sendiri dengan keuletan dan ketangguhan yang mengandung prinsip tidak mudah menyerah serta bertumpu pada identitas, integritas, dan kepribadian bangsa merupakan makna dari sifat … (Bela Negara)",
    options: [
      { key: "A", text: "Manunggal" },
      { key: "B", text: "Kedaulatan" },
      { key: "C", text: "Mandiri" },
      { key: "D", text: "Wibawa" },
      { key: "E", text: "Mawas ke dalam" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Sifat manunggal ketahanan nasional mengandung makna bahwa ketahanan nasional memiliki sifat integratif yang diartikan terwujudnya kesatuan dan perpaduan yang seimbang, serasi, dan selaras di antara seluruh aspek kehidupan bermasyarakat, berbangsa dan bernegara."
  },
  {
    id: 44,
    question: "Berikut ini yang bukan termasuk nilainilai yang berkaitan dengan sistem pertahanan negara adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Nilai sebagai bangsa pejuang" },
      { key: "B", text: "Nilai yang terkandung dalam Sapta Marga" },
      { key: "C", text: "Nilai gotong royong" },
      { key: "D", text: "Nilai kekeluargaan" },
      { key: "E", text: "Nilai yang terkandung dalam Sumpah Prajurit" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Nilai-nilai yang berkaitan dengan sistem pertahanan negara antara lain sebagai berikut: a. Nilai yang terkandung dalam Pancasila dan UUD 1945. b. Nilai yang terkandung dalam Sapta Marga, Sumpah Prajurit, dan Doktrin TNI. c. Nilai sebagai bangsa pejuang. d. Nilai gotong royong. e. Nilai baru yang sesuai dengan kebutuhan bangsa Indonesia."
  },
  {
    id: 45,
    question: "Undang-Undang ASN yang memberikan jaminan kepada aparatur sipil (birokrat) bebas dari intervensi kepentingan politik dan bebas dari intervensi atasan yang memiliki kepentingan subjektif menunjukkan bahwa UU ASN dibangun atas dasar … (Integritas)",
    options: [
      { key: "A", text: "komitmen dan transparansi" },
      { key: "B", text: "keadilan dan integritas" },
      { key: "C", text: "profesionalisme dan kompetensi" },
      { key: "D", text: "nasionalisme dan keadilan 111" },
      { key: "E", text: "komitmen dan profesionalisme" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Undang-Undang ASN yang memberikan jaminan kepada aparatur sipil (birokrat) bebas dari intervensi kepentingan politik dan bebas dari intervensi atasan yang memiliki kepentingan subjektif menunjukkan bahwa UU ASN dibangun atas dasar kompetensi dan profesionalisme."
  },
  {
    id: 46,
    question: "Lembaga Ketahanan Nasional yang sebelumnya bernama Lembaga Pertahanan Nasional berdiri pada tanggal 20 Mei 1965 dan berada di bawah … (Bela Negara)",
    options: [
      { key: "A", text: "TNI" },
      { key: "B", text: "POLRI" },
      { key: "C", text: "Menhankam" },
      { key: "D", text: "Presiden" },
      { key: "E", text: "MPR" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Lembaga Ketahanan Nasional yang sebelumnya bernama Lembaga Pertahanan nasional berdiri pada tanggal 20 Mei 1965 berdasarkan Peraturan Pemerintah Nomor 37 Tahun 1964 dan berada langsung di bawah Presiden."
  },
  {
    id: 47,
    question: "Hakikat pemberantasan korupsi yang dilakukan oleh Indonesia berdasarkan sudut pandang Sistem Integritas Nasional mengandung makna … (Integritas)",
    options: [
      { key: "A", text: "Menghukum para koruptor dengan hukuman kurungan penjara selama mungkin atau hukuman seumur hidup" },
      { key: "B", text: "Menjadi contoh teladan bagi negara lain dalam hal pemberantasan korupsi" },
      { key: "C", text: "Membuat para koruptor dan keluarganya menjalani sanksi sosial" },
      { key: "D", text: "Dapat tercapainya cita-cita dan tujuan nasional" },
      { key: "E", text: "Memiliki sistem pemberantasan korupsi yang canggih dan dapat menjangkau semua kalangan tanpa terkecuali" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Berdasarkan sudut pandang Sistem Integritas Nasional, hakikat atau makna ideal pemberantasan korupsi yang dilakukan oleh Indonesia adala memastikan tujuan nasional dapat tercapai sepenuhnya."
  },
  {
    id: 48,
    question: "Akuntabilitas merujuk pada kewajiban setiap individu, kelompok atau institusi untuk memenuhi tanggung jawab yang menjadi amanahnya. Amanah seorang Pegawai Negeri Sipil (PNS) adalah menjamin terwujudnya nilainilai publik. Salah satunya adalah … (Integritas)",
    options: [
      { key: "A", text: "Memiliki pemahaman dan kesadaran untuk menghindari dan mencegah keterlibatan PNS dalam politik praktis" },
      { key: "B", text: "Mempertanggungjawabkan tindakan dan kinerjanya kepada public" },
      { key: "C", text: "Memberikan layanan kepada publik secara jujur, tanggap, cepat, tepat, akurat, berdaya guna, berhasil guna, dan santun" },
      { key: "D", text: "Menciptakan lingkungan kerja yang non diskriminatif" },
      { key: "E", text: "Memelihara dan menjunjung tinggi standar etika yang luhur" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Akuntabilitas merujuk pada kewajiban setiap individu, kelompok atau institusi untuk memenuhi tanggung jawab  yang menjadi amanahnya. Amanah seorang Pegawai Negeri Sipil (PNS) adalah menjamin terwujudnya nilai-nilai publik. Nilai-nilai publik tersebut antara lain adalah: a. Mampu mengambil pilihan yang tepat dan benar ketika terjadi konflik kepentingan, antara kepentingan publik dengan kepentingan sektor, kelompok, dan pribadi; b. Memiliki pemahaman dan kesadaran untuk menghindari dan mencegah keterlibatan PNS dalam politik praktis; c. Memperlakukan warga negara secara sama dan adil dalam penyelenggaraan pemerintahan dan pelayanan publik; d. Menunjukan sikap dan perilaku yang konsisten dan dapat diandalkan sebagai penyelenggara pemerintahan."
  },
  {
    id: 49,
    question: "Pelatihan dasar kemiliteran yang dilakukan dalam Menwa bertujuan untuk membentuk … (Bela Negara)",
    options: [
      { key: "A", text: "manusia Pancasilais" },
      { key: "B", text: "sikap dan jiwa patriotisme" },
      { key: "C", text: "semangat nasionalisme" },
      { key: "D", text: "warga negara yang baik" },
      { key: "E", text: "semangat kebangsaan" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Pelatihan dasar kemiliteran bertujuan untuk membentuk sikap dan jiwa patriotisme. Contohnya adalah Resimen Mahasiswa (Menwa), Pramuka, Patroli Keamanan Sekolah, PMR, Paskibra, dll."
  },
  {
    id: 50,
    question: "Dari model perubahan sikap dan perilaku dibawah ini, manakah yang memiliki tingkat permanensi perubahan tingkat integritas yang lebih tinggi … (Integritas)",
    options: [
      { key: "A", text: "Kesediaan seseorang untuk menerima pengaruh dari orang lain untuk berintegritas" },
      { key: "B", text: "Berintegritas dikarenakan integritas sesuai dengan apa yang ia percayai dan sesuai dengan sistem nilai yang dianutnya" },
      { key: "C", text: "Meniru integritas seseorang atau sekelompok orang sebagai bentuk hubungan yang menyenangkan" },
      { key: "D", text: "Bersedia berintegritas sebagai cara untuk memperoleh reaksi positif seperti pujian, dukungan dan simpati 112" },
      { key: "E", text: "Berlaku integritas sebagai bagian dari kepatuhan terhadap kode etik dank ode perilaku dalam berorganisasi" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Dari model perubahan sikap dan perilaku yang disajikan pada pilihan jawaban, pernyataan yang memiliki tingkat permanensi perubahan tingkat integritas yang lebih tinggi adalah berintegritas dikarenakan integritas sesuai dengan apa yang ia percayai dan sesuai dengan sistem nilai yang dianutnya."
  }
];

const belaNegaraSubtes2: PracticeQuestion[] = [
  {
    id: 1,
    question: "Pertahanan negara disusun dengan memperhatikan kondisi Indonesia sebagai … (Bela Negara)",
    options: [
      { key: "A", text: "negara kepulauan" },
      { key: "B", text: "negara majemuk" },
      { key: "C", text: "negara maritim" },
      { key: "D", text: "negara pluralis" },
      { key: "E", text: "negara berideologi Pancasila" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Berdasarkan Pasal 3 ayat (2) UU No. 3 Tahun 2002 tentang Pertahanan Negara, Pertahanan negara disusun dengan memperhatikan kondisi Indonesia sebagai negara kepulauan."
  },
  {
    id: 2,
    question: "Keselarasan elemen manusia dengan hati nurani merupakan pengertian dari integritas … (Integritas)",
    options: [
      { key: "A", text: "Moral" },
      { key: "B", text: "Etika" },
      { key: "C", text: "Individu" },
      { key: "D", text: "Sosial" },
      { key: "E", text: "Pribadi" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Integritas Individu adalah keselarasan elemenmanusia (pola pikir, pola sikap, dan polaperilaku) dengan hati nurani (standar kebaikanuniversal atau nilai– nilai yang disepakati)."
  },
  {
    id: 3,
    question: "Rencana aksi nasional bela negara Tahun 2018-2019 terdiri dari tiga tahap, dimana tahap kedua adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Asosiasi" },
      { key: "B", text: "Internalisasi" },
      { key: "C", text: "Sosialisasi" },
      { key: "D", text: "Visualisasi" },
      { key: "E", text: "Sinkronisasi" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Melaksanakan Rencana Aksi Nasional Bela Negara Tahun 2018-2019 yang terdiri dari 3 (tiga) tahap, sebagai berikut: a. Tahap Sosialisasi, Harmonisasi, Sinkronisasi, Koordinasi, dan Evaluasi; b. Tahap Internalisasi Nilai Nilai Dasar Bela Negara; dan c. Tahap Aksi Gerakan."
  },
  {
    id: 4,
    question: "Para penggerak integritas yang selain membangun integritas or-ganisasi juga mewakili organisasi untuk berperan aktif dalam pembangunan integritas di sektoral atau pilar bangsa adalah … (Integritas)",
    options: [
      { key: "A", text: "Duta Integritas" },
      { key: "B", text: "Duta Penggerak Integritas" },
      { key: "C", text: "Penggerak Integritas" },
      { key: "D", text: "Agen Integritas" },
      { key: "E", text: "Tunas Integritas" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Penjenjangan tunas integritas terdiri dari penggerak integritas, agen penggerak integritas dan duta integritas. a. Penggerak integritas adalah tunas integritas yang melakukan pembangunan integritas organisasi di masing-masing Kementrian/ Lembaga/ Organisasi lainnya/ Pemerintah Daerah) b. Agen Penggerak Integritas adalah para penggerak integritas yang selain membangun integritas organi- sasi juga mewakili organisasi untuk berperan aktif dalam pembangunan integritas di sektoral atau pilar bangsa. c. Duta Integritas adalah para agen penggerak integritas yang berperan aktif dalam pembangunan integritas nasional."
  },
  {
    id: 5,
    question: "Perhatikan daftar asas berikut ini! (1) Individual (2) Mawas diri (3) Kesejahteraan (4) Kekeluargaan (5) Gotong royong Yang termasuk asas pengembangan ketahanan nasional bangsa Indonesia ditunjukkan oleh nomor … (Bela Negara)",
    options: [
      { key: "A", text: "(1), (2), (3)" },
      { key: "B", text: "(1), (3), (5)" },
      { key: "C", text: "(2), (3), (4)" },
      { key: "D", text: "(2), (4), (5)" },
      { key: "E", text: "(3), (4), (5)" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Asas ketahanan nasional adalah tata laku yang didasari nilai-nilai yang tersusun berlandaskan Pancasila, UUD 1945 dan Wawasan Nusantara. Asas-asas tersebut adalah sebagai berikut: a. Asas Kesejahteraan dan Keamanan b. Asas Mawas ke dalam dan Mawas ke luar c. Asas kekeluargaan d. Asas Komprehensif integral"
  },
  {
    id: 6,
    question: "KPK bersama dengan para pakar telah melakukan identifikasi nilai-nilai dasar anti korupsi dan menghasilkan nilainilai korupsi di bawah ini, kecuali … (Integritas)",
    options: [
      { key: "A", text: "Sederhana" },
      { key: "B", text: "Disiplin" },
      { key: "C", text: "Pantang menyerah" },
      { key: "D", text: "Mandiri" },
      { key: "E", text: "Kerja Keras" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — KPK bersama dengan para pakar telah melakukan identifikasi nilai-nilai dasar anti korupsi, dan dihasilkan sebanyak 9 nilai anti korupsi sebagai berikut: 1) jujur, 2) peduli, 3) mandiri, 4) disiplin, 5) tanggung jawab, 6) kerja keras, 7) sederhana, 8) berani, 9) adil."
  },
  {
    id: 7,
    question: "Hal mengenai Komisi Pemberantasan Tindak Pidana Korupsi diatur oleh pemerintah dalam Undang-Undang Nomor … (Integritas)",
    options: [
      { key: "A", text: "22 Tahun 2002" },
      { key: "B", text: "32 Tahun 2002" },
      { key: "C", text: "30 Tahun 2002" },
      { key: "D", text: "28 Tahun 2002" },
      { key: "E", text: "31 Tahun 2002 113" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Undang-Undang yang mengatur tentang Komisi Pemberantasan Tindak Pidana Korupsi adalah Undang-Undang Nomor 30 Tahun 2002."
  },
  {
    id: 8,
    question: "Konsepsi yang mengandung makna sebagai konsekwensi dari kebutuhan dan lingkungan dalam rangka mewujudkan geopolitik Indonesia adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Konsepsi ruang" },
      { key: "B", text: "Konsepsi wilayah" },
      { key: "C", text: "Konsepsi politik" },
      { key: "D", text: "Konsepsi frontier" },
      { key: "E", text: "Konsepsi nusantara" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Teori Geopolitik Indonesia merupakan doktrin dasar bagi terbentuknya suatu negara nasional yang kuat dan tangguh. Sebagai doktrin, berikut ini adalah unsur yang harus diperhatikan a. Konsepsi Ruang, yang merupakan aktualisasi dari pemikiran negara sebagai organisasi hidup. b. Konsepsi Frontier, yang merupakan konsekwensi dari kebutuhan dan lingkungan. c. Konsepsi Politik Kekuatan, yang ingin menjelaskan tentang kehidupan bernegara. d. Konsepsi Keamanan Negara dan Bangsa, yang kemudian melahirkan konsepsi geostrategi."
  },
  {
    id: 9,
    question: "Dalam menjalankan tugasnya dalam pemerintahan, setiap pegawai wajib berpikir, berkata, berperilaku, dan bertindak dengan baik dan benar dan mengikuti kode etik dan kode perilaku integritas berikut ini, kecuali … (Integritas)",
    options: [
      { key: "A", text: "Tidak menunjukkan gaya hidup hedonisme di depan sesama pegawai" },
      { key: "B", text: "Tidak dengan sengaja bersikap, berkata, dan berperilaku yang tidak sesuai dengan identitas seksual yang bersangkutan" },
      { key: "C", text: "Senantiasa bijak dalam penggunaan media sosial" },
      { key: "D", text: "Tidak memasuki tempat yang dipandang tidak pantas secara etika dan moral yang berlaku di masyarakat" },
      { key: "E", text: "Menyelesaikan tugas secara bertanggung jawab hingga tuntas" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Dalam menjalankan tugasnya dalam pemerintahan, setiap pegawai wajib berpikir, berkata, berperilaku, dan bertindak dengan baik dan benar dan mengikuti kode etik dan prinsip-prinsip moral berikut ini: a. Tidak menunjukkan gaya hidup hedonisme di depan sesama pegawai b. Tidak dengan sengaja bersikap, berkata, dan berperilaku yang tidak sesuai dengan identitas seksual yang bersangkutan c. Senantiasa bijak dalam penggunaan media sosial d. Tidak memasuki tempat yang dipandang tidak pantas secara etika dan moral yang berlaku di masyarakat e. Tidak dengan sengaja menemui pihak-pihak yang berpotensi menimbulkan konflik kepentingan kecuali dengan penugasan f. Tidak bertindak sewenangwenang, melakukan bullying dan/ atau pelecehan terhadap pegawai/ pihak lain di dalam maupun di luar lingkungan kerja."
  },
  {
    id: 10,
    question: "Mencegah pelanggaran ketentuan peraturan perundang-undangan tentang bea cukai, fiskal, imigrasi, atau saniter di dalam wilayah atau laut teritorialnya merupakan salah satu hak yang dimiliki oleh Indonesia di … (Bela Negara)",
    options: [
      { key: "A", text: "Landas Kontinen" },
      { key: "B", text: "Zona Khusus" },
      { key: "C", text: "Zona Tambahan" },
      { key: "D", text: "ZEEI" },
      { key: "E", text: "Laut Teritorial" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Di Zona Tambahan Indonesia berhak untuk: a. mencegah pelanggaran ketentuan peraturan perundang-undangan tentang bea cukai, fiskal, imigrasi, atau saniter di dalam wilayah atau laut teritorialnya; dan b. menghukum pelanggaran terhadap ketentuan peraturan perundang-undangan yang dilakukan di dalam wilayah atau laut teritorialnya."
  },
  {
    id: 11,
    question: "Integritas sebagai suatu proses sosial yang ditujukan untuk mengatasi korupsi di Indonesia, dengan demikian salah satu upaya perubahannya dapat dilakukan melalui … (Integritas)",
    options: [
      { key: "A", text: "Kesediaan" },
      { key: "B", text: "Inisialisasi" },
      { key: "C", text: "Utilisasi" },
      { key: "D", text: "Reframing" },
      { key: "E", text: "Repetisi" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Kelman (1958) dan Brigham (1991) menyebutkan adanya tiga proses sosial yang berperan dalam proses perubahan sikap dan perilaku, yaitu kesediaan (compliance), identifikasi (identification), dan internalisasi (internalization). Integritas sebagai suatu proses sosial yang ditujukan untuk mengatasi korupsi di Indonesia, dengan demikian salah satu upaya perubahannya dapat dilakukan melalui tiga proses perubahan sosial dari Kelman dan Brigham tersebut."
  },
  {
    id: 12,
    question: "Upaya pencapaian tujuan nasional dilaksanakan melalui pembangunan nasional yang berkelanjutan, berwawasan lingkungan, dan berketahanan nasional berdasarkan … (Bela Negara)",
    options: [
      { key: "A", text: "Pancasila" },
      { key: "B", text: "Cita-cita nasional" },
      { key: "C", text: "Pancasila dan UUD 1945" },
      { key: "D", text: "Wawasan Nusantara" },
      { key: "E", text: "Integrasi Nasional" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Upaya pencapaian tujuan nasional dilaksanakan melalui pembangunan nasional yang berkelanjutan, berwawasan lingkungan, dan berketahanan nasional berdasarkan wawasan nusantara."
  },
  {
    id: 13,
    question: "Dalam melaksanakan tugas-tugasnya, seorang pegawai ASN harus selalu berbasis pada nilai dasar dan berperilaku sesuai kode etik berikut ini, kecuali … (Integritas)",
    options: [
      { key: "A", text: "Menggunakan kekayaan dan barang milik negara secara bertanggung jawab dan, efektif, dan fleksibel" },
      { key: "B", text: "Memberikan informasi secara benar dan akurat" },
      { key: "C", text: "Melaksanakan tugas sesuai perintah atasan atau pejabat berwenang selama tidak bertentangan dengan peraturan perundang-undangan 114" },
      { key: "D", text: "Melayani dengan sikap hormat, sopan, dan tanpa tekanan" },
      { key: "E", text: "Menjaga nama baik dan integritas ASN kapanpun dan dimanapun" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Dalam melaksanakan tugas-tugasnya, seorang pegawai ASN harus selalu berbasis pada nilai dasar dan berperilaku sesuai kode etik berikut ini: a. Selalu bersikap jujur, bertanggung jawab, dan berintegritas tinggi; b. Selalu cermat dan disiplin; c. Melayani dengan sikap hormat, sopan, dan tanpa tekanan; d. Selalu berlaku sesuai dengan ketentuan peraturan perundangundangan; e. Melaksanakan tugasnya sesuai dengan perintah atasan atau Pejabat yang Berwenang sejauh tidak bertentangan dengan ketentuan peraturan perundang-undangan dan etika pemerintahan; f. Menjaga kerahasiaan yang menyangkut kebijakan negara; g. Menggunakan kekayaan dan barang milik negara secara bertanggung jawab, efektif, dan efisien; h. Menjaga agar tidak terjadi konflik kepentingan dalam melaksanakan tugasnya; i. Memberikan informasi secara benar dan tidak menyesatkan kepada pihak lain yang memerlukan informasi terkait kepentingan kedinasan; j. Tidak menyalahgunakan informasi intern negara, tugas, status, kekuasaan, dan jabatannya untuk mendapat atau mencari keuntungan atau manfaat bagi diri sendiri atau untuk orang lain; k. Memegang teguh nilai dasar ASN dan selalu menjaga reputasi dan integritas ASN; dan l. Melaksanakan ketentuan peraturan perundang-undangan mengenai disiplin Pegawai ASN."
  },
  {
    id: 14,
    question: "Membuat konsep pembangunan nasional merupakan wujud salah satu contoh dari fungsi wawasan nusantara sebagai … (Bela Negara)",
    options: [
      { key: "A", text: "Wawasan keamanan negara" },
      { key: "B", text: "Wawasan kewilayahan" },
      { key: "C", text: "Konsepsi ketahanan politik" },
      { key: "D", text: "Wawasan pertahanan" },
      { key: "E", text: "Wawasan ketahanan nasional" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Wawasan Nusantara sebagai wawasan pertahanan dan keamanan negara merupakan pandangan geopolitik Indonesia dalam lingkup tanah air Indonesia sebagai satu kesatuan yang meliputi seluruh wilayah dan segenap kekuatan negara."
  },
  {
    id: 15,
    question: "Perubahan perilaku terkait integritas dengan tingkat permanensi perubahan sikap paling rendah adalah … (Integritas)",
    options: [
      { key: "A", text: "Identifikasi" },
      { key: "B", text: "Internalisasi" },
      { key: "C", text: "Pencitraan" },
      { key: "D", text: "Anchoring" },
      { key: "E", text: "Kesediaan" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Perubahan perilaku terkait integritas dengan tingkat permanensi perubahan sikap paling tinggi adalah Kesediaan. Karena kesediaan ketika individu bersedia menerima pengaruh untuk berintegritas dari orang lain atau dari kelompok lain, dikarenakan ia berharap untuk memperoleh reaksi atau tanggapan positif dari pihak lain tersebut. Kesediaan semacam ini biasanya tidak berasal dari hati kecil atau hati nurani seseorang, tetapi lebih merupakan cara untuk sekedar memperoleh reaksi positif seperti pujian, dukungan, simpati dan semacamnya sambil menghindari hal-hal yang dianggap negatif, atau sering disebut sebagai pencitraan."
  },
  {
    id: 16,
    question: "Perhatikan pernyataan berikut ini! (1) Modernisasi alutsista serta penggantian alutsista yang umur teknisnya sudah tua dan membahayakan keselamatan prajurit (2) Percepatan pembentukan Pam Swakarsa (3) Intensifikasi dan ekstensifikasi patrol keamanan laut oleh Badan Keamanan Laut yang didukung oleh efektifitas komando dan pengendalian (4) Peningkatan peran dan kepemimpinan Indonesia dalam kerjasama Internasional (5) Peningkatan kualitas dan kuantitas pos pertahanan dan keamanan di wilayah perbatasan dan pulau terdepan beserta penggelaran prajurit TNI dan POLRI (6) Meningkatkan perdagangan dalam negeri untuk mendorong transaksi perdagangan domestik dan meningkatkan kesempatan berusaha. Yang merupakan arah kebijakan pembangunan pertahanan dan keamanan Indonesia diantaranya adalah nomor… (Bela Negara)",
    options: [
      { key: "A", text: "1,2,3" },
      { key: "B", text: "1,3,5" },
      { key: "C", text: "2,3,4" },
      { key: "D", text: "2,3,5" },
      { key: "E", text: "4,5,6" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Arah kebijakan pembangunan bidang pertahanan dan keamanan pada dasarnya mengacu pada kebijakan pembangunan pertahanan dan keamanan yang tercantum dalam RPJMN 2010 – 2014. Adapun arah kebijakan pembangunan pertahanan dan keamanan antara lain: a. Modernisasi alutsista serta penggantian alutsista yang umur teknisnya sudah tua dan membahayakan keselamatan prajurit b. Intensifikasi dan ekstensifikasi patrol keamanan laut oleh Badan Keamanan Laut yang didukung oleh efektifitas komando dan pengendalian c. Peningkatan kualitas dan kuantitas pos pertahanan dan keamanan di wilayah perbatasan dan pulau terdepan beserta penggelaran prajurit TNI dan POLRI"
  },
  {
    id: 17,
    question: "Strategi dan kebijakan untuk meningkatkan integritas moral aparatur birokrasi dapat diimplementasikan dalam bentuk program yang secara simultan dilaksanakan melalui kegiatan-kegiatan berikut, kecuali … (Integritas)",
    options: [
      { key: "A", text: "Rekrutmen pegawai melalui sistem CAT" },
      { key: "B", text: "Pendidikan pelatihan fungsional" },
      { key: "C", text: "Penegakan disiplin melalui sistem reward and punishment" },
      { key: "D", text: "Peningkatan kesejahteraan yang sesuai dengan pemenuhan kebutuhan hidup" },
      { key: "E", text: "Pembuatan sistem antikorupsi" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Strategi dan kebijakan untuk meningkat-kan integritas moral aparatur birokrasi dapat diimplementasikan dalam bentuk program yang secara simultan dil-aksanakan melalui kegiatan-kegiatan berikut: a. Proses seleksi yang diadakan untuk merekruit SDM aparatur birokrasi dilaksanakan seobyektif mungkin, menggunakan standar tinggi dan ketat, serta pelaksanaan proses seleksi yang jujur (contoh: rekrutmen CPNS melalui sistem CAT) b. Dalam rangka meningkatkan integritas, aparatur birokrasi harus dapat menerapkan prinsip good governance c. Perbaikan-perbaikan sistem promosi aparatur birokrasi, pendidikan dan pelatihan, serta mekanisme pengawasan yang lebih membe- rikan peran serta yang besar bagi masyarakat terhadap perilaku aparatur birokrasi. d. Peningkatan kesejahteraan aparatur birokrasi yang sesuai dengan pemenuhan kebutuhan hidup. Sebagai bagian dari upaya penegakan supremasi hukum."
  },
  {
    id: 18,
    question: "Tujuan Nasional yang dianggap sebagai kepentingan nasional yang abadi dapat dipertahankan dan dipelihara apabila terwujud negara Indonesia yang … (Bela Negara)",
    options: [
      { key: "A", text: "makmur, adil, sejahtera 115" },
      { key: "B", text: "aman damai, makmur sejahtera, serta adil dan demokratis" },
      { key: "C", text: "berdaulat, merdeka, serta makmur sejahtera" },
      { key: "D", text: "adil demokratis, berdaulat, dan berkeTuhanan" },
      { key: "E", text: "berkeTuhanan, berkerakyatan, serta makmur sejahtera" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Bangsa Indonesia dalam wadah Negara Kesatuan Republik Indonesia yang berdaulat mempunyai cita-cita nasional dan Tujuan Nasional sebagaimana tercantum dalam Pembukaan UUD 1945. Tujuan Nasional disebut sebagai kepentingan nasional yang abadi. Kepentingan nasional tersebut dapat dipertahankan dan dipelihara apabila dapat diciptakan 3 (tiga) kondisi, yakni Indonesia yang Aman dan Damai; Indonesia yang Adil dan Demokratis; dan Indonesia yang Sejahtera."
  },
  {
    id: 19,
    question: "Salah satu kaidah pokok yang diperlukan untuk mewujudkan tegaknya NKRI berdasarkan Pancasila dan UUD 1945 serta terjaminnya kelancaran dan keamanan pembangunan dan tujuan nasional adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Sarana yang digunakan adalah seluruh potensi kekayaan alam yang didayagunakan secara menyeluruh dan terpadu" },
      { key: "B", text: "Tata kehidupan masyarakat, bangsa, dan negara Indonesia berdasarkan semangat Pancasila dan wawasan kebangsaan" },
      { key: "C", text: "Upaya pencapaian tujuan nasional dilaksanakan melalui pembangunan nasional yang berkelanjutan, berwawasan lingkungan, dan berketahanan nasional berdasarkan wawasan nusantara" },
      { key: "D", text: "Upaya membangun, memelihara, dan mengembangkan secara terpadu dan terarah segenap komponen kekuatan nasional" },
      { key: "E", text: "Upaya meningkatkan pertahanan dan keamanan negara dengan memperhatikan hak dan kewajiban masyarakat dan peraturan perundang-undangan" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Yang dimaksud denga kepentingan nasional adalah tetap tegaknya NKRI berdasarkan Pancasila dan UUD 1945, serta terjaminnya kelancaran keamanan pembangunan dan tujuan nasional. Kepentingan nasional dapat diwujudkan dengan memperhatikan 3 kaidah pokok, sebagai berikut: a. Tata kehidupan masyarakat, bangsa, dan negara Indonesia berdasarkan Pancasila dan UUD 1945 b. Upaya pencapaian tujuan nasional dilaksanakan melalui pembangunan nasional yang berkelanjutan, berwawasan lingkungan, dan berketahanan nasional berdasarkan wawasan nusantara c. Sarana yang digunakan adalah seluruh potensi dan kekuatan nasional yang didayagunakan secara menyeluruh dan terpadu"
  },
  {
    id: 20,
    question: "Untuk mencapai tujuan nasional, maka proses pembangunan integritas sebagai suatu budaya harus melibatkan 3 unsur penting, yaitu … (Integritas)",
    options: [
      { key: "A", text: "Budaya, nilai, metode" },
      { key: "B", text: "Metode, nilai, manusia" },
      { key: "C", text: "Nilai, budaya, manusia" },
      { key: "D", text: "Nilai, sistem, kepemimpinan" },
      { key: "E", text: "Sistem, nilai, budaya" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Pembangunan integritas nasional sebagai suatu budaya, maka proses pembangunannya melibatkan 3 (tiga) unsur penting yaitu Nilai, Sistem dan Kepemimpi-nan, yang dijalankan secara terpadu untuk mencapai tujuan nasional. Pembangunan integritas nasional tidak membawa budaya baru, tetapi menggunakan pendekatan budaya yang sebenarnya sudah ada di Indonesia."
  },
  {
    id: 21,
    question: "Cara berikut ini yang dapat digunakan untuk membangun budaya integritas melalui internalisasi integritas adalah … (Integritas)",
    options: [
      { key: "A", text: "Memperbanyak aktivitas baik secara sendiri maupun kelompok di lingkungan positif" },
      { key: "B", text: "Mencoba menerapkan sikap integritas sebaik mungkin di lingkungan kerja yang buruk" },
      { key: "C", text: "Melakukan perubahan sedikit demi sedikit dalam ide, cara berpikir, dan sistem nilai" },
      { key: "D", text: "Meningkatkan spritualitas diri sehingga selalu terhindar dari godaan melakukan korupsi" },
      { key: "E", text: "Membentuk lingkungan kondusif yang inklusif dan terisolasi sehingga mudah dikontrol" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Untuk membangun budaya integritas dapat dilakukan dengan internalisasi integritas. Internalisasi integritas akan maksimal ketika kita mampu menggabungkan pendekatan inside out dan inside in. Untuk terjadinya hal tersebut maka: a. Lingkungan yang berintegritas: perbanyak hidup dalam lingkungan yang positif b. Proteksi Integritas: pastikan pengaruh lingkungan yang negatif tidak masuk dalam pikiran (diri) c. Perubahan Sistem Nilai: jika pengaruh sudah masuk dalam pikiran (diri) segera lakukan teknik perubahan sistem nilai, ide, dan cara berpikir sehingga perilaku negatif dapat dihapuskan dan diubah dengan perilaku positif. 203"
  },
  {
    id: 22,
    question: "Berikut ini yang termasuk komponen pendukung pembangun sistem integritas nasional adalah … (Integritas)",
    options: [
      { key: "A", text: "Saluran pengaduan dan whistler blower" },
      { key: "B", text: "Pengukuran kinerja" },
      { key: "C", text: "Pelatihan/internalisasi integritas" },
      { key: "D", text: "Evaluasi eksternal integritas" },
      { key: "E", text: "Pengungkapan isu integritas" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Sistem Integritas Nasional (SIN) adalah sistem yang berlaku secara nasional dalam rangka pemberantasan korupsi secara terintegrasi yang melibatkan semua pilar penting bangsa akan berdampak pada tiga hal, yaitu: tatanan hukum (rule of law), pembangunan berkelanjutan (sustainable development), dan kualitas hidup (quality of life), yang mencerminkan tercapainya kesejahteraan rakyat yang menjadi cita-cita berbangsa dan bernegara."
  },
  {
    id: 23,
    question: "Berikut ini yang merupakan cerminan sikap dari nilai dasar Kesadaran Berbangsa dan Bernegara adalah … (Bela Negara) 116",
    options: [
      { key: "A", text: "Bangga terhadap bangsa dan negara sendiri" },
      { key: "B", text: "Mencintai, menjaga, dan melestarikan lingkungan hidup" },
      { key: "C", text: "Menjaga dan memahami seluruh ruang wilayah NKRI" },
      { key: "D", text: "Mengenal wilayah tanah air tanpa rasa fanatisme dan kedaerahan" },
      { key: "E", text: "Berpartisipasi aktif dan peduli dalam pembangunan masyarakat, bangsa, dan negara" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Berikut ini adalah cerminan sikap dari salah satu nilai dasar bela negara, kesadaran berbangsa dan bernegara: a. Disiplin dan bertanggung jawab terhadap tugas yang dibebankan b. Menghargai dan menghormati keanekaragaman suku, ras, agama, dan antar golongan c. Bangga terhadap bangsa dan negara sendiri d. Mendahulukan kepentingan umum di atas kepentingan pribadi dan golongan e. Menjalankan hak dan kewajiban sesuai dengan peraturan perundang-undangan yang berlaku f. Rukun dan berjiwa gotong royong dalam masyarakat"
  },
  {
    id: 24,
    question: "Dalam menjalankan tugas dan kewenangan yang diamanatkan undang-undang, pemerintah melakukan penguatan atas KPK dalam rangka memberantas KKN di Indonesia melalui … (Integritas)",
    options: [
      { key: "A", text: "Konsolidasi dan Afiliasi" },
      { key: "B", text: "Koordinasi dan Supervisi" },
      { key: "C", text: "Sinkronisasi dan Delegasi" },
      { key: "D", text: "Pembentukan Fraud Control" },
      { key: "E", text: "Aksi Sistem Integritas Nasional" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Dalam menjalankan tugas dan kewenangan yang diamanatkan undangundang, pemerintah melakukan membentuk Road Map KPK yang fokusnya dibagi menjadi 3 fase. Pada fase pertama (2011-2015) kegiatan yang dilakukan fokus pada: a. Penanganan Kasus Grand Corruption dan Penguatan Aparat Penegak Hukum (APGAKUM). b. Penguatan APGAKUM dilakukan melalui Koordinasi dan Supervisi. c. Perbaikan Sektor Strategis terkait kepentingan nasional (national interest). d. Pembangunan pondasi Sistem Integritas Nasional (SIN). e. Penguatan sistem politik berintegritas dan masyarakat (CSO) paham integritas. f. Persiapan Fraud Control."
  },
  {
    id: 25,
    question: "Permasalahan aktual dalam Penyelenggaraan Pertahanan Negara meliputi hal-hal berikut, kecuali … (Bela Negara)",
    options: [
      { key: "A", text: "Kebijakan dan Strategi Pertahanan masih bersifat parsial" },
      { key: "B", text: "Partisipasi masyarakat (civil society) dalam pembangunan pertahanan masih rendah" },
      { key: "C", text: "Kurang memadainya sarana dan prasarana anggota Tentara Nasional Indonesia (TNI)" },
      { key: "D", text: "Rendahnya kondisi dan jumlah Alat Utama Sistem Persenjataan (Alutsista)" },
      { key: "E", text: "Belum optimalnya pendayagunaan potensi TNI dan POLRI dalam bela negara" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Permasalahan aktual dalam Penyelenggaraan Pertahanan Negara meliputi: a. Kebijakan dan Strategi Pertahanan masih belum komprehensif, karena selama ini dilakukan masih bersifat parsial; b. Partisipasi masyarakat (civil society) dalam pembangunan pertahanan belum maksimal; c. Kurang memadainya sarana dan prasarana, rendahnya kesejahteraan anggota Tentara Nasional Indonesia (TNI), dan kebutuhan akan peningkatan profesionalisme TNI; d. Rendahnya kondisi dan jumlah Alat Utama Sistem Persenjataan (Alutsista), terkait dengan rendahnya pemanfaatan industri pertahanan nasional dan embargo senjata oleh negara-negara produsen utama; e. Belum tercukupinya anggaran pertahanan secara minimal; f. Belum optimalnya pendayagunaan potensi masyarakat dalam bela negara."
  },
  {
    id: 26,
    question: "Dari model perubahan sikap dan perilaku di bawah ini, manakah yang memiliki tingkat permanensi integritas paling tinggi … (Integritas)",
    options: [
      { key: "A", text: "Kesediaan seseorang untuk menerima pengaruh dari orang lain untuk berintegritas" },
      { key: "B", text: "Berlaku integritas karena hal tersebut sesuai dengan apa yang dipercaya dan sistem nilai yang dianutnya" },
      { key: "C", text: "Bersedia berintegritas sebagai cara untuk mendapatkan pujian, dukungan, atau simpati dari orang lain" },
      { key: "D", text: "Meniru integritas seseorang atau kelompok sebagai bentuk hubungan yang menyenangkan" },
      { key: "E", text: "Berlaku integritas kepada orang lain atau sekelompok orang karena dirasa sama-sama menguntungkan" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Perubahan perilaku terkait integritas dengan tingkat permanensi perubahan sikap paling tinggi adalah Kesediaan seseorang untuk menerima pengaruh dari orang lain untuk berintegritas. Karena internalisasi integritas terjadi apabila individu menerima pengaruh dan bersedia bersikap dan berperilaku dengan penuh integritas dikarenakan integritas tersebut sesuai dengan apa yang ia percayai dan sesuai dengan sistem nilai yang dianutnya."
  },
  {
    id: 27,
    question: "Tingginya tendensi pertumbuhan penduduk yang tidak terkendali dan persebaran penduduk yang timpang merupakan salah satu bentuk ancaman di bidang … (Bela Negara)",
    options: [
      { key: "A", text: "fisik" },
      { key: "B", text: "geografi" },
      { key: "C", text: "sosial" },
      { key: "D", text: "demografi" },
      { key: "E", text: "sosial-budaya" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Ancaman factual yang dihadapi dalam bidang demografi adalah kembalinya tendensi pertumbuhan penduduk yang tidak terkendali dan persebaran penduduk yang timpang, termasuk kualitas penduduk terutama dari segi kesehatan yang rentan."
  },
  {
    id: 28,
    question: "Sistem Integritas Nasional (SIN) adalah sistem yang berlaku secara nasional dalam rangka pemberantasan korupsi secara terintegrasi yang melibatkan semua pilar penting bangsa akan berdampak pada tiga hal, salah satunya adalah … (Integritas)",
    options: [
      { key: "A", text: "Pembangunan berkelanjutan 117" },
      { key: "B", text: "Profesionalisme kerja" },
      { key: "C", text: "Budaya organisasi" },
      { key: "D", text: "Tingkat leader risk" },
      { key: "E", text: "Manajemen SDM" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — AMengantisipasi tantangan ke depan yang semakin kompleks, diperlukan upaya pemberantasan korupsi yang komprehensif dan sistematis, dengan pelibatan seluruh potensi komponen bangsa, sehingga KPK perlu memiliki suatu perencanaan strategis jangka panjang dalam bentuk Road Map KPK dalam Pemberantasan Korupsi di Indonesia dimulai dari tahun 2011 hingga tahun 2023 (12 tahun)."
  },
  {
    id: 29,
    question: "Tidak berputus asa ketika menghadapi persoalan kehidupan bermasyarakat berbangsa dan bernegara merupakan cerminan dari salah satu nilai dasar bela negara, yakni nilai … (Bela Negara)",
    options: [
      { key: "A", text: "Cinta tanah air" },
      { key: "B", text: "Kesadaran berbangsa dan bernegara" },
      { key: "C", text: "Rela berkorban bagi bangsa dan negara" },
      { key: "D", text: "Setia kepada Pancasila" },
      { key: "E", text: "Semangat mewujudkan negara yang berdaulat, adil, dan makmur" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Berikut ini adalah cerminan sikap dari salah satu nilai dasar bela negara, semangat mewujudkan negara yang berdaulat, adil, dan makmur: a. Tidak berputus asa ketika menghadapi persoalan kehidupan bermasyarakat berbangsa dan bernegara b. Bekerja keras untuk kesejahteraan diri dan masyarakat c. Memperjuangkan kedaulatan rakyat dan HAM d. Mempraktikkan Clean and Good Governance dalam bermasyarakat, berbangsa, dan bernegara e. Menerapkan jiwa, semangat, dan nilai kejuangan 1945 f. Memanfaatkan kearifan lokal untuk kesejahteraan rakyat"
  },
  {
    id: 30,
    question: "Berdasarkan Perpres No. 54 Tahun 2018, fokus strategi Pencegahan Korupsi pemerintah Indonesia meliputi hal-hal berikut, kecuali … (Integritas)",
    options: [
      { key: "A", text: "Penegakan hukum" },
      { key: "B", text: "Perizinan tata niaga" },
      { key: "C", text: "Keuangan negara" },
      { key: "D", text: "Reformasi birokrasi" },
      { key: "E", text: "Pendidikan prajabatan ASN" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Berdasarkan Perpres No. 54 Tahun 2018, fokus strategi Pencegahan Korupsi pemerintah Indonesia terbagi menjadi tiga kelompok, yakni: a. Perizinan tata niaga b. Keuangan negara c. Penegakan hukum dan reformasi birokrasi"
  },
  {
    id: 31,
    question: "Kumpulan elemen manakah yang keseluruhannya adalah elemen organisasi pada pembangunan sistem integritas terkait penyelarasan? (Integritas)",
    options: [
      { key: "A", text: "Keuangan, SDM, Strategi, Nilai, Kegiatan" },
      { key: "B", text: "Visi-Misi, Stakeholder, Program, Kegiatan, Keuangan" },
      { key: "C", text: "Nilai, Visi-Misi, Strategi-Kebijakan, Program, Kegiatan" },
      { key: "D", text: "SDM, Informasi, Visi-Misi, Strategi, Program" },
      { key: "E", text: "Keuangan, Nilai, StrategiKebijakan, SDM" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Kumpulan elemen yang keseluruhannya adalah elemen organisasi pada pembangunan sistem integritas terkait penyelarasan adalah Nilai, Visi-Misi, Strategi-Kebijakan, Program, Kegiatan. 205"
  },
  {
    id: 32,
    question: "Sikap yang berkaitan dengan kualitas nasionalisme yang cegah awal, tangkal awal, dan tanggap awal terhadap berbagai bentuk AGHT merupakan makna dari … (Bela Negara)",
    options: [
      { key: "A", text: "Kesiapsiagaan nasional" },
      { key: "B", text: "Kesiapan nasioanal" },
      { key: "C", text: "Kewaspadaan nasional" },
      { key: "D", text: "Kesiagaan nasional" },
      { key: "E", text: "Aksi Bela Negara" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Sikap yang berkaitan dengan kualitas nasionalisme yang cegah awal, tangkal awal, dan tanggap awal terhadap berbagai bentuk AGHT merupakan mak-na dari kewaspadaan nasional."
  },
  {
    id: 33,
    question: "Dalam rangka tercapainya target pembangunan nasional, maka pemerintah Indonesia menitikberatkan pencegahan korupsi pada sisi … (Integritas)",
    options: [
      { key: "A", text: "Penyelenggaraan kekuasaan" },
      { key: "B", text: "Penegakan hukum" },
      { key: "C", text: "Birokrasi" },
      { key: "D", text: "Expenditure dan Revenue" },
      { key: "E", text: "Perizinan bea cukai" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Demi tercapainya target penerimaan negara, maka pemerintah Indonesia menitikberatkan pencegahan korupsi pada sisi penerimaan negara atau keuangan negara yang menyangkut dua sisi yakni revenue dan expenditure."
  },
  {
    id: 34,
    question: "Berikut ini yang bukan merupakan contoh ketahanan sosial dalam kehidupan sehari-hari adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Adanya geopolitik dan geografis" },
      { key: "B", text: "Pengelolaan lingkungan dengan baik dan optimal" },
      { key: "C", text: "Menangani masalah kependudukan" },
      { key: "D", text: "Memperkuat karakter generasi muda" },
      { key: "E", text: "Mengutamakan musyawarah mufakat dalam pengambilan keputusan" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Berdasarkan pilihan jawaban yang telah disediakan, yang bukan merupakan con-toh ketahanan sosial dalam kehidupan sehari-hari adalah pilihan E. Mengutamakan musyawarah mufakat dalam pengambilan keputusan."
  },
  {
    id: 35,
    question: "Dalam gelombang demokratisasi yang juga terjadi akibat atau implikasi dari globalisasi, kian meningkat pula tuntutan warga di masing-masing negara bagi terwujudnya good  governance, ‘tata kelola pemerintahan yang baik’, yang terutama ditandai tiga karakter pokok, yakni … (Integritas)",
    options: [
      { key: "A", text: "Integritas, akuntabilitas, transparansi" },
      { key: "B", text: "Integritas, profesionalisme, efektivitas" },
      { key: "C", text: "Integritas, kapasitas, kualitas" },
      { key: "D", text: "Integritas, proporsionalitas, kepastian hukum" },
      { key: "E", text: "Integritas, transparansi, kepentingan umum" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Dalam gelombang demokratisasi yang juga terjadi akibat atau implikasi dari globalisasi, kian meningkat pula tuntutan warga di masing-masing negara bagi terwujudnya good governance, ‘tata kelola pemerintahan yang baik’, yang terutama ditandai tiga karakter pokok: integritas, transparansi, dan akuntabilitas dalam pemerintahan dan kepejabatan publik."
  },
  {
    id: 36,
    question: "Sebagai doktrin strategis, Ketahanan Nasional dikukuhkan pertama kali melalui TAP MPR No. IV/MPR/1978 tentang GBHN hingga seterunya dalam GBHN 1988 yang keseluruhannya bagi segenap regulasi dan kebijakan pembangunan dan pencapaian tujuan nasional di segala bidang bersifat … (Bela Negara)",
    options: [
      { key: "A", text: "yuridis konstitusional" },
      { key: "B", text: "konstitusional" },
      { key: "C", text: "quasi yudisial" },
      { key: "D", text: "quasi konstitusional" },
      { key: "E", text: "yuridis normatif" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Sebagai doktrin strategis, Ketahanan Na-sional dikukuhkan pertama kali melalui TAP MPR No. IV/MPR/1978 tentang GBHN hingga seterunya dalam GBHN 1988 yang keseluruhannya bagi segenap regulasi dan kebijakan pembangunan dan pencapaian tujuan nasional di segala bidang bersifat quasi konstitusional."
  },
  {
    id: 37,
    question: "Berikut ini yang tidak termasuk tantangan pelaksanaan pencegahan korupsi di bidang tata niaga di Indonesia adalah … (Integritas)",
    options: [
      { key: "A", text: "Belum diberlakukannya standar layanan perizinan di tingkat pusat dan daerah" },
      { key: "B", text: "Menguatnya praktik kartel dan monopoli di sektor-sektor strategis" },
      { key: "C", text: "Rendahnya pelibatan pelaku usaha dalam pencegahan korupsi" },
      { key: "D", text: "Terlalu banyak regulasi yang mengatur tentang kewenangan perizinan" },
      { key: "E", text: "Belum optimalnya kerjasama pertukaran data keuangan negara dan perpajakan" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Berikut ini adalah beberapa tantangan pelaksanaan pencegahan korupsi di bidang tata niaga di Indonesia: a. Kewenangan menerbitkan izin belum sepenuhnya dilimpahkan dari instansi teknis ke PTSP baik di pusat maupun daerah. b. Belum diberlakukannya standar layanan perizinan yang sama di seluruh daerah. c. Masih terbatasnya pelibatan masyarakat untuk mengawasi perizinan di tingkat pusat dan daerah. d. Menguatnya praktik kartel dan monopoli dalam tata niaga sektor strategis pertanian, perkebunan, kehutanan, kelautan dan energi. e. Rendahnya pelibatan pelaku usaha dalam pencegahan korupsi. f. Belum berkembangnya budaya pencegahan korupsi pada sektor swasta. g. Terlalu banyak regulasi yang mengatur tentang perizinan."
  },
  {
    id: 38,
    question: "Aktualisasi kepemimpinan bela negara salah satunya dapat dilakukan dengan cara … (Bela Negara)",
    options: [
      { key: "A", text: "Kesediaan membantu kesulitan masyarakat dan kelompok" },
      { key: "B", text: "Kemampuan untuk menjadi wadah aspirasi warga negara" },
      { key: "C", text: "Mewujudkan situasi bermasyarakat, berbangsa, dan bernegara yang kondusif" },
      { key: "D", text: "Mengawal upaya pencapaian tujuan nasional" },
      { key: "E", text: "Menjamin keselamatan dan keberlangsungan hidup bangsa dan NKRI" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Aktualisasi kepemimpinan bela negara dapat dilakukan dengan cara-cara berikut, yaitu: a. Kesediaan membantu kesulitan masyarakat dan kelompok b. Menjadi teladan warga negara dalam menjaga NKRI c. Mempengaruhi dan mengarahkan kecintaan warga negara kepada NKRI"
  },
  {
    id: 39,
    question: "Dalam rangka menjaga suatu organisasi dapat mencapai tujuannya secara berintegritas, maka dapat dilakukan melalui kegiatan berikut, kecuali … (Integritas)",
    options: [
      { key: "A", text: "Laporan harta kekayaan penyelenggara negara" },
      { key: "B", text: "Program pengendalian gratifikasi" },
      { key: "C", text: "Sistem dan kebijakan pengembangan SDM" },
      { key: "D", text: "Kebijakan perekrutan dan promosi" },
      { key: "E", text: "Pelatihan kepemimpinan secara berkala" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Beragam jenis dan bentuk sistem ntegritas untuk menjaga suatu organisasi mencapai tujuannya secara berintegritas, diantaranya: a. Kebijakan perekrutan dan promosi b. Pengukuran Kinerja c. Sistem dan Kebijakan Pengembangan SDM d. Pengadaan Barang dan Jasa e. Kode Etik dan Pedoman Perilaku f. Laporan Harta Kekayaan Penyelengara Negara g. Program Pengendalian Gratifikasi, dan lain-lain"
  },
  {
    id: 40,
    question: "Salah satu hal yang berkaitan dengan masalah kewaspadaan nasional adalah potensi konflik. Konflik bisa terjadi dalam bentuk-bentuk berikut ini, kecuali … (Bela Negara)",
    options: [
      { key: "A", text: "Konflik terselubung" },
      { key: "B", text: "Konflik tersembunyi" },
      { key: "C", text: "Konflik terbuka 119" },
      { key: "D", text: "Konflik tertutup" },
      { key: "E", text: "Konflik politik" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Menghadirkan kembali negara untuk melindungi segenap bangsa dan memberikan rasa aman pada seluruh warga negara Indonesia, melalui politik luar negeri bebas aktif, keamanan nasional yang terpercaya dan pembangunan per-tahanan negara Tri Matra terpadu yang dilandasi kepentingan nasional dan memperkuat jati diri sebagai negara maritime merupakan salah satu isi Nawacita Pertahanan Negara Tahun 2015-2019."
  },
  {
    id: 41,
    question: "Selain memiliki kemampuan (soft skill dan hard skill) yang mumpuni, seorang pegawai ASN juga harus memiliki empat nilai dasar yang harus dimiliki dan melekat pada diri setiap ASN sebagai wujud keutuhan dan landasan berorganisasi. Berikut ini yang tidak termasuk nilai dasar bagi ASN adalah … (Integritas)",
    options: [
      { key: "A", text: "Akuntabilitas" },
      { key: "B", text: "Nasionalisme" },
      { key: "C", text: "Profesionalisme" },
      { key: "D", text: "Etika Publik" },
      { key: "E", text: "Komitmen mutu" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Selain memiliki kemampuan (soft skill dan hard skill) yang mumpuni, seorang pegawai ASN juga harus memiliki empat nilai dasar yang harus dimiliki dan melekat pada diri setiap ASN sebagai wujud keutuhan dan landasan berorganisasi, yaitu akuntabilitas, nasionalisme, etika public, komitmen mutu, dan anti korupsi."
  },
  {
    id: 42,
    question: "Berikut ini yang bukan termasuk perilaku yang mengindikasikan tumbuh kembang dan kuatnya jiwa bela negara berbasis kearifan dan keunggulan lokal adalah … (Bela Negara)",
    options: [
      { key: "A", text: "Identitas" },
      { key: "B", text: "Integritas" },
      { key: "C", text: "Ketangguhan" },
      { key: "D", text: "Keseimbangan" },
      { key: "E", text: "Kebanggaan" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Salah satuh hal yang berkaitan dengan masalah kewaspadaan nasional adalah potensi konflik. Konflik bisa terjadi dalam bentuk-bentuk berikut ini: a. Konflik terbuka yang teramati atau diketahui b. Konflik tertutup yang sama-samar atau tidak transparan c. Konflik tersebunyi atau laten yan biasanya terjadi dalam alam bawah sadar d. Konflik terselubung yang berupa interkasi konflik tertutup Sementara dari jenisnya, konflik dapat dibagi menjadi: e. Konflik realitas yang terjadi karena alasan-alasan rasional f. Konflik irasiobal yang bisa terbuka atau tertutup yang muncul dengan alasan-alasan irasional atau diciptakannya scape goat yang dituding sebagai sebab munculnya konflik tersebut"
  },
  {
    id: 43,
    question: "Jenis pengetahuan, keterampilan, dan sikap/perilaku yang dapat diamati, diukur, dikembangkan untuk memimpin dan/ atau mengelola unit organisasi sehingga perilaku integritas dalam organisasi dapat tercipta merupakan jenis kompetensi … (Integritas)",
    options: [
      { key: "A", text: "fungsional" },
      { key: "B", text: "manajerial" },
      { key: "C", text: "material" },
      { key: "D", text: "sosial" },
      { key: "E", text: "teknis" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Kompetensi Manajerial adalah pengetahuan, keterampilan, dan sikap/perilaku yang dapat diamati, diukur, dikembangkan untuk memimpin dan/ atau mengelola unit organisasi. 207"
  },
  {
    id: 44,
    question: "Sistem pertahanan negara dalam menghadapi ancaman militer menempatkan warga negara, sumber daya alam, sumberdaya buatan, serta sarana dan prasarana nasional sebagai komponen …. untuk menjaga keamanan dan kedaulatan NKRI. (Bela Negara)",
    options: [
      { key: "A", text: "utama" },
      { key: "B", text: "tambahan" },
      { key: "C", text: "sekunder" },
      { key: "D", text: "cadangan" },
      { key: "E", text: "pendukung" },
    ],
    correctAnswer: "D",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Berikut ini adalah perilaku-perilaku yang mengindikasikan tumbuh kembang dan kuatnya jiwa bela negara berbasis kearifan dan keunggulan lokal: ketangguhan, keuletan, identitas, integritas, dan kebanggaan."
  },
  {
    id: 45,
    question: "Selain sebagai perwujudan kesadaran, Aksi Nasional Bela Negara memiliki elemen-elemen pemaknaan yang mencakup hal-hal berikut, kecuali … (Bela Negara)",
    options: [
      { key: "A", text: "Tekad untuk menentukan nasib nusa, bangsa dan negaranya sendiri" },
      { key: "B", text: "Mengikutsertakan peran masyarakat dan pelaku usaha" },
      { key: "C", text: "Sesuai dengan peraturan perundang-undangan berlandaskan Pancasila dan UUD 1945" },
      { key: "D", text: "Selalu didasari oleh keinsafan akan anugerah kemerdekaan" },
      { key: "E", text: "Kebanggaan akan kebhinekaan dan bangsa Indonesia" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Selain sebagai perwujudan kesadaran, Aksi Nasional Bela Negara memiliki elemen-elemen pemaknaan yang mencakup: a. Rangkaian upaya-upaya bela negara dalam rangka menghadapi segala macam AGHT (Ancaman, Gangguan, Hambatan, dan Tantangan) dalam menjamin kelangsungan hidup bangsa dan negara b. Upaya bela negara yang diselenggarakan secara selaras, mantap, sistematis, terstruktur, terstandarisasi, dan massif c. Upaya bela negara dengan mengikutsertakan seluruh masyarakat dan pelaku usaha di segenap aspek kehidupan nasional d. Upaya bela negara sesuai dengan ketentuang perundang-undangan yang berdasarkan Pancasila dan UUD 1945 e. Upaya bela negara yang didasari oleh Semangat Mewujudkan Negara yang Berdaulat, Adil, dan Makmur sebagai penggenap nilainilai dasar bela negara f. Upaya bela negara yang dilandasi oleh keinsafan akan anugerah kemerdekaan g. Upaya bela negara yang disertai keharusan bersatu dalam wadah bangsa dan negara Indonesia h. Upaya bela negara disertai tekad untuk menentukan nasib busa, bangsa, dan negaranya sendiri."
  },
  {
    id: 46,
    question: "Setiap aparatur birokrasi harus memiliki sifat-sifat kepribadian yang mandiri, tangguh, bertanggung jawab, tekun dan rajin, mencintai pekerjaannya, berdisiplin dan berdedikasi yang tinggi merupakan hakikat integritas aparatur negara yang terkandung dalam aspek … (Integritas)",
    options: [
      { key: "A", text: "Personal" },
      { key: "B", text: "Fungsional 120" },
      { key: "C", text: "Potensial" },
      { key: "D", text: "Profesionalisme" },
      { key: "E", text: "Vokasional" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Aspek Personal, bahwa setiap ASN harus memiliki sikap mandiri dan tangguh, bertanggung jawab, tekun dan rajin, mencintai pekerjaannya, berdisiplin dan berdedikasi yang tinggi."
  },
  {
    id: 47,
    question: "Salah satu contoh wadah berekspresi, beraktivitas, berorganisasi bagi pemuda yang secara yuridis pernah diamanatkan sebagai salah satu tahap awal Pendidikan Pendahuluan Bela Negara adalah … (Bela Negara)",
    options: [
      { key: "A", text: "BEM" },
      { key: "B", text: "Gerakan Pramuka" },
      { key: "C", text: "Taman Siswa" },
      { key: "D", text: "Pemuda Pancasila" },
      { key: "E", text: "Budi Utomo" },
    ],
    correctAnswer: "B",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Salah satu contoh wadah berekspresi, beraktivitas, berorganisasi bagi pemuda yang secara yuridis pernah diamanatkan sebagai salah satu tahap awal Pendidikan Pendahuluan Bela Negara adalah Gerakan Pramuka. Hal tersebut diatur dalam UU No. 20 Tahun 1982 tentang Ketentuan-Ketentuan Pokok Pertahanan Keamanan Negara RI."
  },
  {
    id: 48,
    question: "Manakah pernyataan dibawah ini yang paling sesuai dengan penyelarasan nilai organisasi dan nilai dasar anti korupsi? (Integritas)",
    options: [
      { key: "A", text: "Organisasi dimana nilai-nilai kode etiknya telah terinternalisasi dengan kuat tetap perlu melakukan penyelarasan nilai-nilai anti korupsi ke dalam lembaganya" },
      { key: "B", text: "Organisasi dimana nilai-nilai organisasinya sudah terintenalisasi dengan kuat tidak perlu melakukan penyelarasan lagi dengan nilainilai dasar anti korupsi ke dalam lembaganya" },
      { key: "C", text: "Organisasi dimana kode etiknya telah terintenalisasi pada individu dengan kuat lebih memprioritaskan penyelarasan terhadap nilainilai organisasi dibandingkan dengan nilai-nilai dasar anti korupsi dan prioritas" },
      { key: "D", text: "Organisasi yang berintegritas perlu memisahkan nilai-nilai organisasi dan nilai-nilai dasar anti korupsi agar pengendalian organisasi berjalan dengan baik" },
      { key: "E", text: "Organisasi dimana kode etiknya telah terintenalisasi pada individu dengan kuat lebih memprioritaskan penyelarasan nilai-nilai anti korupsi dibandingkan nilai-nilai dasar organisasinya" },
    ],
    correctAnswer: "A",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Dari pernyataan yang disediakan pada kunci jawaban, pernyataan yang paling tepat terkait penyelarasan nilai organisasi dan nilai dasar anti korupsi adalah Organisasi yang telah memiliki nilainilai organisasi tetap perlu melakukan penyelarasan nilai-nilai organisasi dengan nilai-nilai anti korupsi.  208"
  },
  {
    id: 49,
    question: "Dalam kehidupan PNS sebagai abdi negara pelayan masyarakat mengembangkan sikap berdedikasi, loyal, dan rela berkorban melalui peran dan pekerjaanya sebagai aparatur Negara dengan persfektif WoG dalam memberikan pelayanan publik sehingga tercipta rasa untuk melakukan dengan sadar sesuai dengan arahan kebijakan pembangunan nasional guna mewujud daya saing bangsa menuju Negara Indonesia yang bersatu, berdaulat, adil dan makmur merupakan salah satu contoh sikap … (Bela Negara)",
    options: [
      { key: "A", text: "nasionalisme" },
      { key: "B", text: "Pancasilais" },
      { key: "C", text: "profesionalisme" },
      { key: "D", text: "patriotisme" },
      { key: "E", text: "integritas pribadi" },
    ],
    correctAnswer: "C",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Dalam kehidupan PNS sebagai abdi negara pelayan masyarakat mengembangkan sikap berdedikasi, loyal, dan rela berkorban melalui peran dan peker-jaanya sebagai aparatur Negara dengan persfektif WoG dalam memberikan pe-layanan publik sehingga tercipta rasa un-tuk melakukan dengan sadar sesuai dengan araha kebijakan pembangunan nasional guna mewujud daya saing bangsa menuju Negara Indonesia yang bersatu, berdaulat, adil dan makmur merupakan salah satu contoh sikap patriotisme."
  },
  {
    id: 50,
    question: "Dalam upaya sistem mampu memastikan organisasi mencapai tujuannya dan menjaga individu dalam organisasi, maka kematangan pelaksanaan programnya dilaksanakan secara optimal lewat tahapan-tahapan berikut, kecuali … (Integritas)",
    options: [
      { key: "A", text: "ADhoc" },
      { key: "B", text: "Optimized" },
      { key: "C", text: "Planned" },
      { key: "D", text: "Evaluated" },
      { key: "E", text: "Amplify" },
    ],
    correctAnswer: "E",
    explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Dalam upaya sistem mampu memastikan organisasi mencapai tujuannya dan menjaga individu dalam organisasi, maka kematangan pelaksanaan programnya dilaksanakan secara optimal lewat tahapan: a. Not Performance (belum ada kinerja) b. Adhoc, (sementara, reaktif, mendadak) c. Planned (terencana dan teroganisasi dengan baik) d. Institutionalized (menyatu dengan sistem organisasi e. Evaluated (telah dapat dievaluasi) f. Optimized (dapat di optimalkan)"
  }
];

// Export TWK Subsections with full structure
export const twkSubsections: TWKSubsection[] = [
  {
    id: "pilar-negara",
    title: "Pilar Negara",
    description: "Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika",
    questionCount: 100,
    subtests: [
      {
        id: "pilar-negara-1",
        title: "Subtes 1",
        questions: pilarNegaraSubtes1
      },
      {
        id: "pilar-negara-2",
        title: "Subtes 2",
        questions: pilarNegaraSubtes2
      }
    ]
  },
  {
    id: "nasionalisme",
    title: "Nasionalisme",
    description: "Wawasan kebangsaan dan semangat nasionalisme",
    questionCount: 100,
    subtests: [
      {
        id: "nasionalisme-1",
        title: "Subtes 1",
        questions: nasionalismeSubtes1
      },
      {
        id: "nasionalisme-2",
        title: "Subtes 2",
        questions: nasionalismeSubtes2
      }
    ]
  },
  {
    id: "bela-negara-integritas",
    title: "Bela Negara & Integritas",
    description: "Kesadaran bela negara dan integritas ASN",
    questionCount: 100,
    subtests: [
      {
        id: "bela-negara-1",
        title: "Subtes 1",
        questions: belaNegaraSubtes1
      },
      {
        id: "bela-negara-2",
        title: "Subtes 2",
        questions: belaNegaraSubtes2
      }
    ]
  },
  {
    id: "bahasa-indonesia",
    title: "Bahasa Indonesia",
    description: "Pemahaman bacaan dan tata bahasa",
    questionCount: 50,
    subtests: [
      {
        id: "bahasa-indonesia-1",
        title: "Latihan Bahasa Indonesia",
        questions: [
          // Soal 1-4: Wacana Asian Games 2018
          {
            id: 1,
            passage: "Merdeka.com - Sesmenpora Gatot S Dewa Broto berpikir panjang terkait wacana Indonesia menjadi tuan rumah Olimpiade 2032. Demi persiapan itu semua, ia berharap komplek Jakabaring Sport City (JSC) terus digunakan menggelar event internasional. Hal itu Gatot utarakan saat menjadi narasumber Dialog Nasional Mengelola Event Olahraga Indonesia dengan tema \"Mengangkat Prestasi Lewat Event Olahraga\" di Graha Sriwijaya Universitas Sriwijaya, Palembang, Kamis (21/2) siang. Memang seperti diketahui JSC telah sukses menjadi salah satu venue Asian Games 2018 Agustus lalu. Pada dialog tersebut, Gatot sebelumnya menceritakan bagaimana proses ketika Indonesia mendapat kepercayaan menjadi tuan rumah Asian Games pada tahun 1962 dan 2018 yang lalu. Tahun 1962 Indonesia pertama kalinya menyelenggarakan Asian Games dan berhasil mencapai prestasi luar biasa berada di peringkat kedua setelah Jepang. Tapi pada saat kembali ke Indonesia pada tahun 2018, banyak keraguan yang muncul untuk mencapai seperti tahun 1962. Apalagi saat di Asian Games di Incheon, Korea, Indonesia hanya di peringkat 17 dengan 4 medali emas.\n\n\"Tapi alhamdulillah, berkat doa masyarakat Indonesia kita bisa mendapatkan peringkat ke 4 dengan 31 medali emas. Padahal pemerintah menargetkan 16 emas. Dalam hal ini yang ingin saya sampaikan kepada adik-adik bahwa, kalau punya target harus diukur baik-baik. Kedua, selama semangat itu ada, apa yang kita ingin pasti bisa,\" ucap Gatot.\n\nSelanjutnya, Gatot menegaskan untuk menjadi tuan rumah tidak boleh sembarangan untuk memasukan cabang olahraga. \"Jadi rumusnya adalah cabang olahraga berbasis Olimpiade ada 32. Total cabang olahraga yang di pertandingan ada 40. Sisanya diambil dari cabang olahraga perwilayah seperti Asia Selatan dan Asia Barat.\" \"Sekarang ini pemerintah sangat memanjakan atlet. Atlet peraih medali emas mendapatkan Rp 1,5 miliar tanpa dipotong pajak. Baru era sekarang ini, bonus diberikan sebelum penutupan Asian Games. Ini dilakukan agar orang tua punya keinginan anaknya jadi atlet,\" tambahnya.",
            question: "Fakta dalam teks tersebut adalah …",
            options: [
              { key: "A", text: "Sesmenpora Gatot S Dewa Broto berharap komplek Jakabaring Sport City (JSC) dapat menjadi tuan rumah Olimpiade 2032." },
              { key: "B", text: "Sejak tahun ini, semua atlet olimpiade akan mendapatkan bonus atas prestasinya sebelum penutupan Asian Games dilakukan." },
              { key: "C", text: "Setelah gagal mendapatkan peringkat lima besar olimpiade Asian Games selama bertahun-tahun, akhirnya pada tahun 2018 lalu Indonesia berhasil menduduki peringkat ke-4 dengan perolehan medali emas 31 buah." },
              { key: "D", text: "Meskipun event Asia Games memiliki 40 cabang olahraga pilihan, hanya 32 cabang olahraga yang diperbolehkan untuk dipertandingkan dalam olimpiade tahun 2018." },
              { key: "E", text: "Indonesia memperoleh medali emas terbanyak saat tampil dalam olimpiade Asian Games pada tahun 1992 dan 2018." }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Fakta merupakan hal yang berupa kenyataan atau sesuatu yang benar-benar ada, terjadi, dan ada buktinya. Dalam wacana tersebut, kalimat fakta ditunjukkan oleh kalimat: Setelah gagal mendapatkan peringkat lima besar olimpiade Asian Games selama bertahun-tahun, akhirnya pada tahun 2018 lalu Indonesia berhasil menduduki peringkat ke-4 dengan perolehan medali emas 31 buah."
          },
          {
            id: 2,
            passage: "Merdeka.com - Sesmenpora Gatot S Dewa Broto berpikir panjang terkait wacana Indonesia menjadi tuan rumah Olimpiade 2032. Demi persiapan itu semua, ia berharap komplek Jakabaring Sport City (JSC) terus digunakan menggelar event internasional. Hal itu Gatot utarakan saat menjadi narasumber Dialog Nasional Mengelola Event Olahraga Indonesia dengan tema \"Mengangkat Prestasi Lewat Event Olahraga\" di **Graha** Sriwijaya Universitas Sriwijaya, Palembang, Kamis (21/2) siang. JSC telah sukses menjadi salah satu venue Asian Games 2018 Agustus lalu. Tahun 1962 Indonesia pertama kalinya menyelenggarakan Asian Games dan berhasil mencapai prestasi luar biasa berada di peringkat kedua setelah Jepang. Pada tahun 2018, Indonesia berhasil menduduki peringkat ke-4 dengan perolehan medali emas 31 buah.",
            question: "Kata yang bercetak tebal pada teks di atas (Graha) memiliki kemiripan makna dengan kata …",
            options: [
              { key: "A", text: "stadion" },
              { key: "B", text: "sasana" },
              { key: "C", text: "gelanggang" },
              { key: "D", text: "arena" },
              { key: "E", text: "kantor" }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Menurut KBBI, kata graha atau gerha memiliki makna yang sama dengan kata tempat tinggal atau kantor. Sehingga, pilihan yang tepat adalah pilihan E. kantor."
          },
          {
            id: 3,
            passage: "Merdeka.com - Sesmenpora Gatot S Dewa Broto berpikir panjang terkait wacana Indonesia menjadi tuan rumah Olimpiade 2032. Demi persiapan itu semua, ia berharap komplek Jakabaring Sport City (JSC) terus digunakan menggelar event internasional. JSC telah sukses menjadi salah satu venue Asian Games 2018 Agustus lalu. Gatot menceritakan bagaimana proses ketika Indonesia mendapat kepercayaan menjadi tuan rumah Asian Games pada tahun 1962 dan 2018. Tahun 1962 Indonesia pertama kalinya menyelenggarakan Asian Games dan berhasil mencapai prestasi luar biasa berada di peringkat kedua setelah Jepang. Pada tahun 2018, Indonesia berhasil menduduki peringkat ke-4 dengan perolehan medali emas 31 buah.",
            question: "Teks di atas menyoroti tentang …",
            options: [
              { key: "A", text: "bonus prestasi atlet olimpiade Asian Games" },
              { key: "B", text: "harapan Sesmenpora Gatot S Dewa Broto terhadap JSC" },
              { key: "C", text: "harapan Sesmenpora Gatot S Dewa Broto terhadap atlet Indonesia" },
              { key: "D", text: "hasil perolehan emas olimpiade Asian Games tahun 2018" },
              { key: "E", text: "Olimpiade Asian Games 2018" }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Topik adalah keseluruhan ide yang melatarbelakangi karangan dan masih bersifat umum, terdiri dari satu dua kata yang singkat. Jadi, topik yang mencakup keseluruhan ide wacana di atas adalah Olimpiade Asian Games 2018."
          },
          {
            id: 4,
            passage: "Merdeka.com - Sesmenpora Gatot S Dewa Broto berpikir panjang terkait wacana Indonesia menjadi tuan rumah Olimpiade 2032. Demi persiapan itu semua, ia berharap komplek Jakabaring Sport City (JSC) terus digunakan menggelar event internasional. JSC telah sukses menjadi salah satu venue Asian Games 2018 Agustus lalu. Tahun 1962 Indonesia pertama kalinya menyelenggarakan Asian Games dan berhasil mencapai prestasi luar biasa berada di peringkat kedua setelah Jepang. Pada tahun 2018, Indonesia berhasil menduduki peringkat ke-4 dengan perolehan medali emas 31 buah. Atlet peraih medali emas mendapatkan Rp 1,5 miliar tanpa dipotong pajak. Bonus diberikan sebelum penutupan Asian Games agar orang tua punya keinginan anaknya jadi atlet.",
            question: "Tanggapan logis yang sesuai dengan isi teks di atas adalah ...",
            options: [
              { key: "A", text: "Meskipun telah mendapatkan peringkat lima besar pada event Olimpiade Asian Games tahun 2018, Indonesia masih harus berjuang keras untuk mempertahankan posisinya pada olimpiade berikutnya." },
              { key: "B", text: "Mengingat kerasnya perjuangan para atlet untuk berlatih pada olimpiade Asian Games pada tahun 2018, adalah hal yang lumrah jika pemerintah memberikan bonus sebelum berakhirnya event." },
              { key: "C", text: "Semakin baik kinerja pemerintah dalam memberikan fasilitas dan bonus bagi para atlet akan menarik minat lebih banyak anak bangsa untuk berjuang lebih keras di even olahraga selanjutnya." },
              { key: "D", text: "Sudah seharusnya pemerintah lebih serius lagi dalam menggarap event-event olahraga Internasional seperti Olimpiade Asian Games agar Indonesia dapat menjadi juara umum pada olimpiade selanjutnya." },
              { key: "E", text: "Harapan Sesmenpora Gatot S Dewa Broto akan keberlangsungan penggunaan JSC dan peningkatan kualitas atlet Indonesia bukanlah hal yang tidak mungkin dilakukan." }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Tanggapan logis adalah kritik, komentar, dan sebagainya yang sesuai logika atau masuk akal. Teks tersebut membahas tentang Olimpiade Asian Games 2018. Tanggapan logis yang sesuai adalah: Semakin baik kinerja pemerintah dalam memberikan fasilitas dan bonus bagi para atlet akan menarik minat lebih banyak anak bangsa untuk berjuang lebih keras di even olahraga selanjutnya."
          },
          // Soal 5: Wacana Perang Dagang Amerika-China (tema/pokok bahasan)
          {
            id: 5,
            passage: "Merdeka.com - Perang dagang antara Amerika Serikat (AS) dan China dinilai memberikan dampak positif bagi Indonesia. (1) Akibat perang dagang itu, Indonesia punya potensi untuk mengekspor barang ke kedua negara itu. (2) Pasar ekspor kayu dari Indonesia justru mengalami peningkatan, apalagi AS menjadi negara paling besar menerima ekspor kayu dari Indonesia. Hal ini dikatakan oleh Tio I Huat, Head of Corporate Log Procurement PT Sumber Graha Sejahtera (Sampoerna Kayoe). Menurutnya, ada peningkatan ekspor signifikan dari perang dagang kedua negara, apalagi China merupakan negara pesaing yang diperhitungkan. Akibat perang dagang yang masih berlangsung ini, secara general memang terjadi peningkatan yang signifikan pada sektor tersebut. (3) Tetapi pemerintah juga harus waspada, karena Vietnam, Kamboja dan Myanmar juga memiliki basis ekspor kayu yang kuat. Kendati dibayangi Vietnam, Kamboja dan Myanmar, namun Tio menjamin di pasar Asia Tenggara, Indonesia masih menjadi produsen terkuat. (4) Dengan mengandalkan kayu sengon dan kayu karet, minat pasar untuk kayu Indonesia tergolong tinggi. (5) Sementara untuk produk, hingga saat ini pasar ekspor Indonesia masih fokus pada interior, baik untuk hotel maupun rumah.",
            question: "Pokok bahasan teks di atas membicarakan tentang ...",
            options: [
              { key: "A", text: "Peningkatan pasar ekspor kayu Indonesia" },
              { key: "B", text: "Perang dagang Amerika-China yang semakin meningkat" },
              { key: "C", text: "Keuntungan akibat naiknya pasar ekspor kayu di Indonesia" },
              { key: "D", text: "Efek positif meningkatnya perang dagang Amerika-China bagi Indonesia" },
              { key: "E", text: "Kondisi pasar ekspor Indonesia saat ini" }
            ],
            correctAnswer: "D",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Tema adalah ide pokok suatu paragraf atau wacana yang bersifat khusus atau lebih spesifik. Teks tersebut secara umum membicarakan tentang perang dagang Amerika-China. Jadi, tema yang sesuai keseluruhan isi wacana di atas adalah: Efek positif meningkatnya perang dagang Amerika-China bagi Indonesia."
          },
          // Soal 6-8: Wacana Perang Dagang Amerika-China
          {
            id: 6,
            passage: "Merdeka.com - Perang dagang antara Amerika Serikat (AS) dan China dinilai memberikan dampak positif bagi Indonesia. (1) Akibat perang dagang itu, Indonesia punya potensi untuk mengekspor barang ke kedua negara itu. (2) Pasar ekspor kayu dari Indonesia justru mengalami peningkatan, apalagi AS menjadi negara paling besar menerima ekspor kayu dari Indonesia. Hal ini dikatakan oleh Tio I Huat, Head of Corporate Log Procurement PT Sumber Graha Sejahtera (Sampoerna Kayoe). Menurutnya, ada peningkatan ekspor signifikan dari perang dagang kedua negara, apalagi China merupakan negara pesaing yang diperhitungkan. Akibat perang dagang yang masih berlangsung ini, secara general memang terjadi peningkatan yang signifikan pada sektor tersebut. (3) Tetapi pemerintah juga harus waspada, karena Vietnam, Kamboja dan Myanmar juga memiliki basis ekspor kayu yang kuat. Kendati dibayangi Vietnam, Kamboja dan Myanmar, namun Tio menjamin di pasar Asia Tenggara, Indonesia masih menjadi produsen terkuat. (4) Dengan mengandalkan kayu sengon dan kayu karet, minat pasar untuk kayu Indonesia tergolong tinggi. (5) Sementara untuk produk, hingga saat ini pasar ekspor Indonesia masih fokus pada interior, baik untuk hotel maupun rumah.",
            question: "Hubungan sebab-akibat yang dapat menggambarkan wacana di atas adalah ...",
            options: [
              { key: "A", text: "Akibat adanya perang dagang antara Amerika dan China, pasar ekspor kayu di Indonesia terutama untuk kayu sengon dan kayu karet semakin meningkat." },
              { key: "B", text: "Kenaikan pasar ekspor kayu di Indonesia telah memberikan dampak positif bagi para pengusaha kayu di Indonesia." },
              { key: "C", text: "Meskipun komposisi ekspor kayu di Indonesia masih belum seimbang, perang dagang Amerika dan China telah banyak memberikan keuntungan bagi keuangan negara." },
              { key: "D", text: "Dengan meningkatnya persaingan dagang antara Amerika dan China, beberapa negara produsen kayu seperti Indonesia, Vietnam, Kamboja, dan Myanmar mengalami peningkatan ekspor kayu yang signifikan." },
              { key: "E", text: "Seiring dengan meningkatnya kebutuhan kayu di Amerika dan China, maka produksi kayu untuk interior dan decking dari Indonesia juga semakin tinggi." }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Hubungan sebab-akibat yang dapat disimpulkan dari teks tersebut adalah: Akibat adanya perang dagang antara Amerika dan China, pasar ekspor kayu di Indonesia terutama untuk kayu sengon dan kayu karet semakin meningkat."
          },
          {
            id: 7,
            passage: "Merdeka.com - Perang dagang antara Amerika Serikat (AS) dan China dinilai memberikan dampak positif bagi Indonesia. (1) Akibat perang dagang itu, Indonesia punya potensi untuk mengekspor barang ke kedua negara itu. (2) Pasar ekspor kayu dari Indonesia justru mengalami peningkatan, apalagi AS menjadi negara paling besar menerima ekspor kayu dari Indonesia. Akibat perang dagang yang masih berlangsung ini, secara general memang terjadi peningkatan yang signifikan pada sektor tersebut. (3) Tetapi pemerintah juga harus waspada, karena Vietnam, Kamboja dan Myanmar juga memiliki basis ekspor kayu yang kuat. (4) Dengan mengandalkan kayu sengon dan kayu karet, minat pasar untuk kayu Indonesia tergolong tinggi. (5) Sementara untuk produk, hingga saat ini pasar ekspor Indonesia masih fokus pada interior, baik untuk hotel maupun rumah.",
            question: "Kalimat sumbang pada teks di atas dapat ditemukan pada kalimat nomor …",
            options: [
              { key: "A", text: "1" },
              { key: "B", text: "2" },
              { key: "C", text: "3" },
              { key: "D", text: "4" },
              { key: "E", text: "5" }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Kalimat sumbang adalah kalimat yang tidak sesuai dengan topik pembicaraan. Kalimat sumbang ditemukan pada kalimat nomor 1: 'Akibat perang dagang itu, Indonesia punya potensi untuk mengekspor barang ke kedua negara itu.' Kalimat ini tidak sesuai karena teks membahas peningkatan ekspor kayu, bukan ekspor barang secara umum."
          },
          {
            id: 8,
            passage: "Merdeka.com - Perang dagang antara Amerika Serikat (AS) dan China dinilai memberikan dampak positif bagi Indonesia. Pasar ekspor kayu dari Indonesia justru mengalami peningkatan, apalagi AS menjadi negara paling besar menerima ekspor kayu dari Indonesia. Hal ini dikatakan oleh Tio I Huat, Head of Corporate Log Procurement PT Sumber Graha Sejahtera (Sampoerna Kayoe). Menurutnya, ada peningkatan ekspor signifikan dari perang dagang kedua negara, apalagi China merupakan negara pesaing yang diperhitungkan. Tetapi pemerintah juga harus waspada, karena Vietnam, Kamboja dan Myanmar juga memiliki basis ekspor kayu yang kuat. Tio menjamin di pasar Asia Tenggara, Indonesia masih menjadi produsen terkuat. Dengan mengandalkan kayu sengon dan kayu karet, minat pasar untuk kayu Indonesia tergolong tinggi. Sementara untuk produk, pasar ekspor Indonesia masih fokus pada interior, baik untuk hotel maupun rumah.",
            question: "Manakah pertanyaan berikut yang jawabannya tidak dapat ditemukan dalam bacaan?",
            options: [
              { key: "A", text: "Mengapa perang dagang yang terjadi antara Amerika dan China malah menguntungkan Indonesia?" },
              { key: "B", text: "Apa saja keuntungan dari peningkatan ekspor kayu bagi Indonesia?" },
              { key: "C", text: "Siapa saingan utama ekspor kayu Indonesia?" },
              { key: "D", text: "Mengapa ekspor kayu di Indonesia difokuskan pada interior dan pembuatan decking?" },
              { key: "E", text: "Mengapa Tio I Huat yakin bahwa pasar ekspor kayu Indonesia masih yang terkuat di Asia Tenggara?" }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Berdasarkan informasi dalam teks, hanya pertanyaan B 'Apa saja keuntungan dari peningkatan ekspor kayu bagi Indonesia?' yang jawabannya tidak ditemukan dalam teks tersebut."
          },
          // Soal 9-12: Wacana Konflik India-Pakistan (New York Times)
          {
            id: 9,
            passage: "Merdeka.com - Koran berpengaruh di Amerika Serikat, the New York Times dalam kolom tajuk rencananya memperingatkan, bukan Korea Utara yang menjadi ancaman nuklir paling nyata saat ini, tapi konflik India-Pakistan. Ketegangan antara India dan Pakistan memang kini mereda namun ancaman perang nuklir masih menghantui. Editorial New York Times mengatakan India dan Pakistan akan menghadapi konsekuensi tak terduga dan mungkin mengerikan terkecuali keduanya mampu menyelesaikan sengketa soal Kashmir. 'Kedua negara sudah saling melanggar batas wilayah. India menyerang Pakistan dan terlibat dalam pertempuran udara. Bentrokan selanjutnya bisa jadi jauh lebih tak terduga,' kata tajuk rencana The Times. 'Situasinya sangat mudah tersulut mengingat kedua negara sudah mengalami tiga kali perang selama 70 tahun. Militer kedua negara senantiasa bersiaga di perbatasan dan kedua pemerintah jarang sekali menggelar dialog.' Menurut The Times, solusi dari konflik yang berdampak kepada banyak umat beragama dan nasionalis ini harus diselesaikan dengan dialog antara India, Pakistan, dan rakyat Kashmir. Pada 14 Februari lebih dari 40 tentara India tewas dalam serangan bom bunuh diri di Pulwama, Kashmir yang masuk wilayah India. Peristiwa itu membuat India dan Pakistan berada dalam situasi nyaris perang total.",
            question: "Teks di atas membicarakan tentang …",
            options: [
              { key: "A", text: "Konflik India-Pakistan yang makin memanas" },
              { key: "B", text: "Solusi bagi Konflik India-Pakistan Menurut Koran The New York Times" },
              { key: "C", text: "Liputan Koran The New York Times terkait ancaman nuklir di wilayah India-Pakistan" },
              { key: "D", text: "Kondisi wilayah India-Pakistan akibat perang dingin di kedua negara" },
              { key: "E", text: "Mewaspadai terjadinya perang nuklir antara India-Pakistan" }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Tema adalah ide pokok suatu paragraf atau wacana yang bersifat khusus atau lebih spesifik. Jadi, tema yang mencakup keseluruhan ide wacana di atas adalah 'Solusi bagi Konflik India-Pakistan Menurut Koran The New York Times'."
          },
          {
            id: 10,
            passage: "Merdeka.com - Koran berpengaruh di Amerika Serikat, the New York Times dalam kolom tajuk rencananya memperingatkan, bukan Korea Utara yang menjadi ancaman nuklir paling nyata saat ini, tapi konflik India-Pakistan. Ketegangan antara India dan Pakistan memang kini mereda namun ancaman perang nuklir masih menghantui. Editorial New York Times mengatakan India dan Pakistan akan menghadapi konsekuensi tak terduga dan mungkin mengerikan terkecuali keduanya mampu menyelesaikan sengketa soal Kashmir. Menurut The Times, solusi dari konflik ini harus diselesaikan dengan dialog antara India, Pakistan, dan rakyat Kashmir. Pada 14 Februari lebih dari 40 tentara India tewas dalam serangan bom bunuh diri di Pulwama, Kashmir.",
            question: "Komentar yang sesuai dengan isi teks di atas adalah …",
            options: [
              { key: "A", text: "Semakin tingginya ancaman perang nuklir yang dapat terjadi maka pertikaian di antara kedua negara harus diselesaikan segera." },
              { key: "B", text: "Pemerintah dari kedua negara sebaiknya tidak saling keras kepala dan hanya memikirkan keuntungan pribadi." },
              { key: "C", text: "Meskipun solusi yang ditawarkan oleh Koran The New York Times cukup baik, hal tersebut tidak akan terlaksana selama kedua negara tidak melakukan dialog yang seimbang." },
              { key: "D", text: "Perang yang terjadi antara India dan Pakistan harus segera dihentikan karena telah memakan banyak korban dari kedua belah pihak." },
              { key: "E", text: "Berdasarkan hasil observasi di lapangan, sepertinya perdamaian untuk kedua negara adalah hal yang mustahil terjadi." }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Teks tersebut membahas tentang solusi yang ditawarkan oleh Koran The New York Times terkait konflik India-Pakistan. Komentar logis yang sesuai adalah: Semakin tingginya ancaman perang nuklir yang dapat terjadi maka pertikaian di antara kedua negara harus diselesaikan segera."
          },
          {
            id: 11,
            passage: "Merdeka.com - Koran berpengaruh di Amerika Serikat, the New York Times dalam kolom tajuk rencananya memperingatkan, bukan Korea Utara yang menjadi ancaman nuklir paling nyata saat ini, tapi konflik India-Pakistan. Ketegangan antara India dan Pakistan memang kini mereda namun ancaman perang nuklir masih menghantui. Editorial New York Times mengatakan India dan Pakistan akan menghadapi konsekuensi tak terduga dan mungkin mengerikan terkecuali keduanya mampu menyelesaikan sengketa soal Kashmir. Menurut The Times, solusi dari konflik ini harus diselesaikan dengan dialog antara India, Pakistan, dan rakyat Kashmir.",
            question: "Tujuan penulisan teks tersebut adalah agar …",
            options: [
              { key: "A", text: "pemerintah dapat mengimbau kedua negara untuk menghentikan perang sesegera mungkin" },
              { key: "B", text: "pemerintah dapat menjelaskan apa yang terjadi jika pertikaian India-Pakistan terus berlangsung" },
              { key: "C", text: "pemerintah dapat ikut serta menentang pertikaian di kedua negara" },
              { key: "D", text: "pemerintah memahami bagaimana kondisi di wilayah India-Pakistan saat ini" },
              { key: "E", text: "pemerintah dapat mempertimbangkan solusi perdamaian bagi kedua negara" }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Tujuan penulis dalam wacana tersebut adalah agar pemerintah dapat mempertimbangkan solusi perdamaian bagi kedua negara."
          },
          {
            id: 12,
            passage: "Merdeka.com - Koran berpengaruh di Amerika Serikat, the New York Times dalam kolom tajuk rencananya memperingatkan, bukan Korea Utara yang menjadi ancaman nuklir paling nyata saat ini, tapi konflik India-Pakistan. Ketegangan antara India dan Pakistan memang kini mereda namun ancaman perang nuklir masih menghantui. Editorial New York Times mengatakan India dan Pakistan akan menghadapi konsekuensi tak terduga dan mungkin mengerikan terkecuali keduanya mampu menyelesaikan sengketa soal Kashmir. Menurut The Times, solusi dari konflik ini harus diselesaikan dengan dialog antara India, Pakistan, dan rakyat Kashmir.",
            question: "Saran berikut ini yang sesuai berdasarkan isi wacana tersebut adalah ...",
            options: [
              { key: "A", text: "Seharusnya kedua negara memahami bahwa perang bukanlah solusi terbaik bagi permasalahan mereka." },
              { key: "B", text: "Pemerintah dari kedua negara sebaiknya mulai menurunkan ketegangan dan mencari solusi damai terkait konflik di wilayah Kashmir." },
              { key: "C", text: "Solusi perdamaian yang dianjurkan oleh Koran The New York Times adalah yang terbaik untuk menghentikan peperangan di antara kedua negara." },
              { key: "D", text: "Dengan meningkatnya jumlah korban jiwa dan kemungkinan terjadinya krisis kemanusiaan, sebaiknya PBB segera memberikan sanksi tegas bagi kedua negara jika tidak segera menghentikan perang." },
              { key: "E", text: "Perang antara India dan Pakistan sejatinya tidak akan memberikan pengaruh besar bagi Indonesia." }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Saran yang tepat bagi wacana tersebut adalah: Pemerintah dari kedua negara sebaiknya mulai menurunkan ketegangan dan mencari solusi damai terkait konflik di wilayah Kashmir."
          },
          // Soal 13-16: Wacana Jembatan Kediri
          {
            id: 13,
            passage: "Merdeka.com - Amerika Serikat memiliki jembatan suspensi tertua yakni Jembatan Brooklyn yang selesai dibangun tahun 1883. Namun ternyata jembatan tersebut kalah tua dengan jembatan lama Kediri 'Brug Over den Brantas te Kediri', jembatan dengan konstruksi besi pertama di Jawa yang diresmikan pada 18 Maret 1869. Jembatan Brooklyn adalah karya insinyur John Augustus Roebling, dan 'Brug Over Den Brantas te Kediri' adalah karya Sytze Westerbaan Muurling. Desain Jembatan Brooklyn merupakan campuran suspensi/kabel topang, sedangkan Jembatan Lama Kota Kediri adalah jembatan konstruksi besi pertama di Jawa. Jembatan besi tertua di dunia yang diakui saat ini adalah jembatan Eads yang berada di kota St. Louis, dibangun pada tahun 1874. Usianya lima tahun lebih muda daripada jembatan lama Kediri. Jembatan Lama Kediri dalam waktu dekat akan dijadikan cagar budaya oleh Pemkot Kediri. Pada tanggal 18 Maret 2019, Wali Kota Kediri akan meresmikan Jembatan Lama sebagai cagar budaya sekaligus meresmikan Jembatan Brawijaya di sampingnya. Jembatan bersejarah ini juga menjadi saksi pernikahan Putri Juliana dan Pangeran Bernhard pada 7 Januari 1937.",
            question: "Manakah komentar di bawah ini yang tidak sesuai dengan isi teks di atas?",
            options: [
              { key: "A", text: "Jembatan tertua di Amerika tidak lebih tua dibandingkan 'Brug Over den Brantas te Kediri' yang telah berdiri sejak 18 Maret 1869." },
              { key: "B", text: "Jembatan tertua di Kediri tidak hanya menjadi saksi perjuangan perebutan kemerdekaan Indonesia atas para penjajah, namun juga sebagai saksi pernikahan Ratu Juliana." },
              { key: "C", text: "Jembatan tertua di dunia ditemukan di negara Yunani yang dikenal dengan nama jembatan lengkung Arkadiko." },
              { key: "D", text: "Baik jembatan 'Brooklyn' maupun jembatan 'Brug Over den Brantas te Kediri' dibangun dengan menggunakan teknologi tercanggih di masanya meskipun komposisi pembangunnya berbeda." },
              { key: "E", text: "Dikenal sebagai jembatan besi pertama di Jawa, jembatan 'Brug Over Den Brantas te Kediri' karya John Augustus Roebling ini akhirnya dijadikan cagar budaya oleh Pemkot Kediri pada 18 Maret 2019." }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Di antara pilihan jawaban yang ada, hanya informasi pada pilihan E yang salah atau tidak sesuai dengan informasi dalam teks. Karena jembatan 'Brug Over Den Brantas te Kediri' adalah karya Sytze Westerbaan Muurling, bukan John Augustus Roebling."
          },
          {
            id: 14,
            passage: "Merdeka.com - Amerika Serikat memiliki jembatan suspensi tertua yakni Jembatan Brooklyn yang selesai dibangun tahun 1883. Namun ternyata jembatan tersebut kalah tua dengan jembatan lama Kediri 'Brug Over den Brantas te Kediri', jembatan dengan konstruksi besi pertama di Jawa yang diresmikan pada 18 Maret 1869. Jembatan Brooklyn adalah karya insinyur John Augustus Roebling, dan 'Brug Over Den Brantas te Kediri' adalah karya Sytze Westerbaan Muurling. Jembatan Lama Kediri dalam waktu dekat akan dijadikan cagar budaya oleh Pemkot Kediri. Jembatan bersejarah ini juga menjadi saksi pernikahan Putri Juliana dan Pangeran Bernhard pada 7 Januari 1937.",
            question: "Tajuk berita di atas membicarakan tentang …",
            options: [
              { key: "A", text: "Jembatan 'Brug Over Den Brantas te Kediri'" },
              { key: "B", text: "Sejarah jembatan 'Brug Over Den Brantas te Kediri'" },
              { key: "C", text: "Peresmian cagar budaya baru di Kediri, jembatan 'Brug Over Den Brantas te Kediri'" },
              { key: "D", text: "Perbandingan usia jembatan-jembatan di dunia" },
              { key: "E", text: "Alasan dijadikannya jembatan 'Brug Over Den Brantas te Kediri' sebagai cagar budaya" }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Topik adalah ide karangan yang bersifat umum, terdiri dari satu atau dua kata yang singkat. Jadi, topik yang mencakup keseluruhan ide wacana di atas adalah Jembatan 'Brug Over Den Brantas te Kediri'."
          },
          {
            id: 15,
            passage: "Merdeka.com - Amerika Serikat memiliki jembatan suspensi tertua yakni Jembatan Brooklyn yang selesai dibangun tahun 1883. Namun ternyata jembatan tersebut kalah tua dengan jembatan lama Kediri 'Brug Over den Brantas te Kediri', jembatan dengan konstruksi besi pertama di Jawa yang diresmikan pada 18 Maret 1869. Jembatan Brooklyn adalah karya insinyur John Augustus Roebling, dan 'Brug Over Den Brantas te Kediri' adalah karya Sytze Westerbaan Muurling. Jembatan Lama Kediri dalam waktu dekat akan dijadikan cagar budaya oleh Pemkot Kediri. Jembatan bersejarah ini juga menjadi saksi pernikahan Putri Juliana dan Pangeran Bernhard pada 7 Januari 1937.",
            question: "Kelemahan teks di atas adalah …",
            options: [
              { key: "A", text: "Tidak adanya gagasan utama" },
              { key: "B", text: "Gagasan utama terletak di tengah teks" },
              { key: "C", text: "Tidak diberikan penjelasan mengenai peresmian Jembatan Lama Kediri." },
              { key: "D", text: "Terdapat lebih dari satu gagasan utama" },
              { key: "E", text: "Terdapat kalimat sumbang dalam teks" }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Kelemahan suatu teks dapat dilihat dari kelengkapan unsur-unsur pembangun paragraf. Dari pengertian tersebut, dapat diketahui kelemahan teks tersebut adalah terdapat kalimat sumbang dalam teks."
          },
          {
            id: 16,
            passage: "Merdeka.com - Amerika Serikat memiliki jembatan suspensi tertua yakni Jembatan Brooklyn yang selesai dibangun tahun 1883. Namun ternyata jembatan tersebut kalah tua dengan jembatan lama Kediri 'Brug Over den Brantas te Kediri', jembatan dengan konstruksi besi pertama di Jawa yang diresmikan pada 18 Maret 1869. Jembatan Brooklyn adalah karya insinyur John Augustus Roebling, dan 'Brug Over Den Brantas te Kediri' adalah karya Sytze Westerbaan Muurling. Jembatan Lama Kediri dalam waktu dekat akan dijadikan cagar budaya oleh Pemkot Kediri. Pada tanggal 18 Maret 2019, Wali Kota Kediri akan meresmikan Jembatan Lama sebagai cagar budaya. Jembatan bersejarah ini juga menjadi saksi pernikahan Putri Juliana dan Pangeran Bernhard pada 7 Januari 1937.",
            question: "Rangkuman yang sesuai dengan isi teks di atas berikut ini yang benar adalah ...",
            options: [
              { key: "A", text: "Jembatan 'Brug Over Den Brantas te Kediri' dulunya adalah bagian dari jalan raya pos atau groote postweg. Jembatan karya Sytze Westerbaan Muurling ini telah berdiri kokoh selama 150 tahun lamanya dan telah menjadi saksi dari sejarah kemerdekaan bangsa Indonesia." },
              { key: "B", text: "Jembatan Lama Kediri merupakan salah satu saksi sejarah yang berharga dan harus kita lestarikan bersama. Jembatan yang bernama asli 'Brug Over Den Brantas te Kediri' ini dibangun pada tahun 1869 oleh Sytze Westerbaan Muurling dengan menggunakan komposisi utama kabel topang." },
              { key: "C", text: "Dibangun dengan menggunakan teknologi tercanggih di masanya, jembatan 'Brug Over Den Brantas te Kediri' karya Sytze Westerbaan Muurling ini diklaim sebagai jembatan besi tertua di Pulau Jawa dan telah diresmikan sebagai salah satu cagar budaya oleh Pemkot Kediri pada tanggal 18 Maret 2019." },
              { key: "D", text: "Jembatan lama Kediri diresmikan pada tanggal 18 Maret 1869 dan dirancang Sytze Westerbaan Muurling. Jembatan yang disebut 'Brug Over den Brantas te Kediri' adalah bagian dari jalan raya pos atau groote postweg dan merupakan jembatan besi pertama di Jawa. Usia Jembatan Lama Kediri tepat 150 tahun pada 18 Maret 2019 dan diresmikan sebagai benda Cagar Budaya karena dalam usianya yang panjang, jembatan ini telah banyak menyaksikan sejarah berdirinya bangsa ini." },
              { key: "E", text: "Di usianya yang hampir 150 tahun, jembatan 'Brug Over den Brantas te Kediri' karya Styze Westerbaan Muurling akhirnya akan segera diresmikan sebagai cagar budaya oleh Pemkot Kediri. Jembatan ini dulunya dibangun sebagai bagian dari jalan raya pos atau groote postweg pada masa penjajahan Belanda di Indonesia." }
            ],
            correctAnswer: "D",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Rangkuman yang tepat sesuai dengan isi wacana tersebut adalah: Jembatan lama Kediri diresmikan pada tanggal 18 Maret 1869 dan dirancang Sytze Westerbaan Muurling. Jembatan 'Brug Over den Brantas te Kediri' adalah jembatan besi pertama di Jawa dan bagian dari groote postweg. Di usia 150 tahunnya pada 2019, jembatan ini diresmikan sebagai Cagar Budaya."
          },
          // Soal 17-20: Wacana Venezuela Pemadaman Listrik
          {
            id: 17,
            passage: "Pemerintah Venezuela meminta kepada semua pekerja dan pelajar agar tinggal di rumah karena negara itu mengalami pemadaman listrik yang sudah memasuki hari kedua. Rumah sakit, transportasi umum, air dan layanan umum lainnya terdampak langsung akibat pemadaman listrik tersebut. Ibu kota Venezuela, Caracas, untuk pertama kalinya terlihat gelap gulita pada hari Senin. Daya listrik sempat pulih empat jam kemudian, namun pemadaman kedua terjadi. Pemadaman listrik berskala nasional telah mendorong aksi penjarahan dan melahirkan frustasi di kebanyakan warga di sebagian wilayah negara itu. Presiden Venezuela, Nicolás Maduro menyatakan terjadinya pemadaman listrik akibat 'serangan' kubu oposisi, yang dipimpin Juan Guaido. Sebaliknya, kubu oposisi mengatakan terjadinya pemadaman listrik akibat minimnya investasi dan praktik korupsi selama dua dekade oleh pemerintahan sosialis. Sejak Januari lalu, pemimpin oposisi telah terjebak dalam perebutan kekuasaan dengan pemerintahan Maduro, yang bergulat menghadapi krisis ekonomi yang parah. Pekan lalu, anak buah Guaido ditangkap atas tuduhan terorisme yang makin meningkatkan eskalasi krisis politik di negeri itu.",
            question: "Apa yang menjadi gagasan utama teks di atas?",
            options: [
              { key: "A", text: "Pemadaman listrik besar-besaran di Venezuela" },
              { key: "B", text: "Efek pemadaman listrik di Venezuela" },
              { key: "C", text: "Tudingan Maduro terhadap oposisi di balik pemadaman listrik di negara tersebut" },
              { key: "D", text: "Kondisi Venezuela saat ini setelah listrik dipadamkan secara terus menerus" },
              { key: "E", text: "Krisis keuangan Venezuela menyebabkan pemadaman listrik besar-besaran di negara tersebut" }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Teks tersebut secara umum memaparkan tentang tudingan Maduro terhadap partai oposisi pimpinan Juan Guaido atas peristiwa pemadaman listrik besar-besaran di Venezuela. Dengan demikian, ide pokok wacana ini yang tepat adalah: Tudingan Maduro terhadap oposisi di balik pemadaman listrik di negara tersebut."
          },
          {
            id: 18,
            passage: "Pemerintah Venezuela meminta kepada semua pekerja dan pelajar agar tinggal di rumah karena negara itu mengalami pemadaman listrik yang sudah memasuki hari kedua. Rumah sakit, transportasi umum, air dan layanan umum lainnya terdampak langsung akibat pemadaman listrik tersebut. Pemadaman listrik berskala nasional telah mendorong aksi penjarahan dan melahirkan frustasi di kebanyakan warga. Presiden Venezuela, Nicolás Maduro menyatakan terjadinya pemadaman listrik akibat 'serangan' kubu oposisi, yang dipimpin Juan Guaido. Sebaliknya, kubu oposisi mengatakan terjadinya pemadaman listrik akibat minimnya investasi dan praktik korupsi selama dua dekade oleh pemerintahan sosialis.",
            question: "Kelemahan teks di atas adalah …",
            options: [
              { key: "A", text: "Tidak adanya gagasan utama" },
              { key: "B", text: "Gagasan utama lebih dari satu" },
              { key: "C", text: "Terdapat kalimat sumbang dalam teks" },
              { key: "D", text: "Tidak dijelaskan alasan pelarangan warga untuk keluar rumah saat pemadaman listrik terjadi" },
              { key: "E", text: "Tidak dijelaskan bagaimana kronologi pemadaman listrik di Venezuela" }
            ],
            correctAnswer: "D",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Kelemahan teks tersebut adalah Tidak dijelaskan alasan pelarangan warga untuk keluar rumah saat pemadaman listrik terjadi."
          },
          {
            id: 19,
            passage: "Pemerintah Venezuela meminta kepada semua pekerja dan pelajar agar tinggal di rumah karena negara itu mengalami pemadaman listrik yang sudah memasuki hari kedua. Rumah sakit, transportasi umum, air dan layanan umum lainnya terdampak langsung akibat pemadaman listrik tersebut. Pemadaman listrik berskala nasional telah mendorong aksi penjarahan dan melahirkan frustasi di kebanyakan warga. Presiden Venezuela, Nicolás Maduro menyatakan terjadinya pemadaman listrik akibat 'serangan' kubu oposisi, yang dipimpin Juan Guaido.",
            question: "Tanggapan yang logis sesuai dengan isi teks di atas adalah …",
            options: [
              { key: "A", text: "Seharusnya pemadaman listrik di Venezuela dapat dihindari jika krisis politik dalam negeri tidak terjadi." },
              { key: "B", text: "Maraknya penjarahan akibat pemadaman listrik di negara tersebut membuat masyarakat menjadi takut untuk keluar rumah." },
              { key: "C", text: "Dibandingkan dengan saling tuduh atas penyebab pemadaman di Venezuela, seharusnya pemerintah lebih fokus pada kondisi sosial masyarakatnya." },
              { key: "D", text: "Komitmen Brazil untuk terus memasok cadangan listriknya ke Venezuela patut mendapatkan apresiasi." },
              { key: "E", text: "Tuduhan Maduro kepada partai oposisi atas pemadaman listrik di Venezuela tidaklah benar tanpa adanya bukti-bukti yang konkrit." }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Teks tersebut membahas tentang pemadaman listrik besar-besaran di Venezuela. Di antara pilihan jawaban yang ada, tanggapan logis yang sesuai dengan informasi dalam teks adalah: Maraknya penjarahan akibat pemadaman listrik di negara tersebut membuat masyarakat menjadi takut untuk keluar rumah."
          },
          {
            id: 20,
            passage: "Pemerintah Venezuela meminta kepada semua pekerja dan pelajar agar tinggal di rumah karena negara itu mengalami pemadaman listrik yang sudah memasuki hari kedua. Pemadaman listrik berskala nasional telah mendorong aksi penjarahan dan melahirkan frustasi di kebanyakan warga. Presiden Venezuela, Nicolás Maduro menyatakan terjadinya pemadaman listrik akibat 'serangan' kubu oposisi, yang dipimpin Juan Guaido.",
            question: "Kritik yang tepat sesuai dengan isi teks di atas adalah …",
            options: [
              { key: "A", text: "Pemadaman listrik berskala nasional di Venezuela telah terjadi selama berhari-hari." },
              { key: "B", text: "Sebaiknya masyarakat di seluruh dunia mulai melakukan penghematan besar-besaran dalam penggunaan listrik agar tidak mengalami hal serupa." },
              { key: "C", text: "Pemadaman listrik tidak akan terjadi jika masyarakat lebih hemat dalam menggunakan listrik sehari-hari." },
              { key: "D", text: "Krisis politik di Venezuela yang tak kunjung usai sebaiknya mulai ditanggapi secara serius oleh pemerintah." },
              { key: "E", text: "Masalah mengembalikan pasokan listrik di Venezuela sebaiknya segera ditangani secara serius mengingat pemadaman listrik yang terjadi telah menaikkan tingkat kriminalitas di negara itu." }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Kalimat kritik yang sesuai dengan wacana tersebut adalah: Masalah mengembalikan pasokan listrik di Venezuela sebaiknya segera ditangani secara serius mengingat pemadaman listrik yang terjadi telah menaikkan tingkat kriminalitas di negara itu."
          },
          // Soal 21-24: Wacana Trans Papua
          {
            id: 21,
            passage: "Jakarta, CNN Indonesia -- Presiden Joko Widodo menyampaikan infrastruktur menjadi penting untuk mengurangi ketimpangan antara Jawa dan Papua yang disebut bagai bumi dan langit. Pada 2014, Jokowi mengetahui bahwa warga harus menempuh empat hari empat malam untuk bepergian dari Wamena ke Nduga. Ketika naik helikopter, Jokowi melihat kondisi aspal jalan yang minim di Nduga. Dia akhirnya memutuskan untuk membangun jalan di Papua. Dengan pembangunan jalan, jarak Wamena-Nduga bisa ditempuh dalam waktu 6 jam saja. Sepanjang 2015-2019, pemerintahan Jokowi menargetkan penyelesaian Trans Papua sepanjang 1.066 km. Dengan demikian, jalan Trans Papua sepanjang 4.330 km di Provinsi Papua Barat dan Papua ditargetkan tembus pada 2019. Meski belum seluruhnya beraspal, terbukanya sebagian besar jalan diharapkan akan membuka keterisoliran dan menurunkan harga barang-barang. Jalan Trans Papua yang telah dibangun sejak kepresidenan BJ Habibie itu direncanakan menghubungkan provinsi Papua Barat dan Papua dengan target total panjang 4330,07 kilometer. Proyek Trans Papua itu sempat mengalami kendala keamanan oleh Kelompok Kriminal Bersenjata.",
            question: "Paragraf kedua teks di atas membahas tentang ...",
            options: [
              { key: "A", text: "Perbedaan infrastruktur Pulau Jawa dan Papua" },
              { key: "B", text: "Pembangunan jalan trans di Papua" },
              { key: "C", text: "Kondisi alam daerah Papua" },
              { key: "D", text: "Efek positif pembangunan jembatan trans Papua" },
              { key: "E", text: "Alasan pembangunan jalan trans Papua" }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Gagasan utama suatu wacana terdapat pada kata kunci yang sering diulang-ulang. Teks tersebut secara umum memaparkan tentang jembatan trans Papua. Dengan demikian, ide pokok wacana ini yang tepat adalah Pembangunan jalan trans di Papua."
          },
          {
            id: 22,
            passage: "Jakarta, CNN Indonesia -- Presiden Joko Widodo menyampaikan infrastruktur menjadi penting untuk mengurangi ketimpangan antara Jawa dan Papua yang disebut bagai bumi dan langit. Dia menuturkan pembangunan tak hanya berpusat di Jawa saja, namun juga Sumatra hingga Papua. Sepanjang 2015-2019, pemerintahan Jokowi menargetkan penyelesaian Trans Papua sepanjang 1.066 km. Meski belum seluruhnya beraspal, terbukanya sebagian besar jalan diharapkan akan membuka keterisoliran dan menurunkan harga barang-barang.",
            question: "Hubungan perbandingan dalam teks di atas menjelaskan tentang …",
            options: [
              { key: "A", text: "Perbandingan jalan trans di Papua dan di Jawa yang bagaikan bumi dan langit." },
              { key: "B", text: "Perbandingan kondisi masyarakat di Jawa dan Papua yang bagaikan bumi dan langit" },
              { key: "C", text: "Perbedaan fasilitas infrastruktur di Jawa dan Papua yang bagaikan bumi dan langit" },
              { key: "D", text: "Perbedaan fasilitas transportasi di Jawa dan Papua yang bagaikan bumi dan langit" },
              { key: "E", text: "Perbandingan kondisi sosial dan keamanan di Jawa dan Papua yang bagaikan bumi dan langit" }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Hubungan kalimat perbandingan yang dapat disimpulkan dari teks tersebut adalah: Perbedaan fasilitas infrastruktur di Jawa dan Papua yang bagaikan bumi dan langit."
          },
          {
            id: 23,
            passage: "Jakarta, CNN Indonesia -- Presiden Joko Widodo menyampaikan infrastruktur menjadi penting untuk mengurangi ketimpangan antara Jawa dan Papua. Sepanjang 2015-2019, pemerintahan Jokowi menargetkan penyelesaian Trans Papua sepanjang 1.066 km. Jalan Trans Papua sepanjang 4.330 km di Provinsi Papua Barat dan Papua ditargetkan tembus pada 2019. Jalan Trans Papua yang telah dibangun sejak kepresidenan BJ Habibie itu direncanakan menghubungkan provinsi Papua Barat dan Papua dengan target total panjang 4330,07 kilometer. Proyek Trans Papua itu sempat mengalami kendala keamanan oleh Kelompok Kriminal Bersenjata. Meski belum seluruhnya beraspal, terbukanya sebagian besar jalan diharapkan akan membuka keterisoliran dan menurunkan harga barang-barang.",
            question: "Pernyataan berikut yang tidak dijelaskan dalam wacana adalah ...",
            options: [
              { key: "A", text: "Jalan Trans Papua yang telah dibangun sejak masa pemerintahan Presiden BJ Habibie telah mencapai 4330,07 kilometer." },
              { key: "B", text: "Pembangunan jalan trans Papua dilakukan agar jarak antarkabupaten di Papua ditempuh dengan waktu yang lebih singkat." },
              { key: "C", text: "Banyak kendala yang dialami selama pembangunan jalan terjadi, salah satunya adalah kendala keamanan oleh Kelompok Kriminal Bersenjata." },
              { key: "D", text: "Diharapkan dengan meningkatnya fasilitas infrastruktur di Papua, akan menurunkan harga barang-barang di Papua." },
              { key: "E", text: "Fasilitas infrastruktur, menurut Presiden Jokowi haruslah adil dan dapat dirasakan manfaatnya oleh seluruh masyarakat Indonesia." }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Berdasarkan informasi pada teks, pilihan A tidak sesuai dengan informasi dalam teks. Kutipan teks menyebutkan: 'Jalan Trans Papua yang telah dibangun sejak kepresidenan BJ Habibie itu direncanakan menghubungkan provinsi Papua Barat dan Papua dengan target total panjang 4330,07 kilometer.' Artinya, 4330,07 km adalah target, bukan yang sudah dicapai."
          },
          {
            id: 24,
            passage: "Jakarta, CNN Indonesia -- Presiden Joko Widodo menyampaikan infrastruktur menjadi penting untuk mengurangi ketimpangan antara Jawa dan Papua. Dengan pembangunan jalan, jarak Wamena-Nduga bisa ditempuh dalam waktu 6 jam saja. Infrastruktur menjadi penting untuk keadilan bagi warga Indonesia. Sepanjang 2015-2019, pemerintahan Jokowi menargetkan penyelesaian Trans Papua sepanjang 1.066 km. Meski belum seluruhnya beraspal, terbukanya sebagian besar jalan diharapkan akan membuka keterisoliran dan menurunkan harga barang-barang. Proyek Trans Papua itu sempat mengalami kendala keamanan oleh Kelompok Kriminal Bersenjata.",
            question: "Simpulan yang tepat berdasarkan isi wacana di atas adalah …",
            options: [
              { key: "A", text: "Semoga pembangunan jalan trans Papua dapat dilaksanakan tanpa kendala yang berarti." },
              { key: "B", text: "Penyelesaian pembangunan jalan trans Papua tidak hanya menguntungkan masyarakat Papua tapi juga akan mengurangi ketimpangan infrastruktur antara Papua dan Jawa." },
              { key: "C", text: "Jalan trans Papua yang ditargetkan rampung pada tahun 2019 telah dimulai sejak masa Presiden BJ Habibie namun terus mengalami kendala dalam penyelesaiannya karena konflik antardaerah sering terjadi." },
              { key: "D", text: "Ambisi presiden Jokowi untuk merampungkan jalan trans Papua bukan hanya untuk mengurangi waktu tempuh antardaerah di Papua tapi juga menurunkan harga barang dan sebagai bentuk keadilan sosial bagi masyarakat Papua." },
              { key: "E", text: "Jalan trans Papua akan sulit dirampungkan jika konflik sosial dan keamanan masih terus terjadi." }
            ],
            correctAnswer: "D",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Simpulan yang tepat sesuai dengan wacana di atas adalah: Ambisi presiden Jokowi untuk merampungkan jalan trans Papua bukan hanya untuk mengurangi waktu tempuh antardaerah di Papua tapi juga menurunkan harga barang dan sebagai bentuk keadilan sosial bagi masyarakat Papua."
          },
          // Soal 25-26: Wacana Penjualan Bayi Instagram
          {
            id: 25,
            passage: "Liputan6.com, Surabaya - Lagi, aparat kepolisian kembali mengungkap jaringan penjualan bayi secara online. Kali ini, Polrestabes Surabaya berhasil menguak penjualan bayi berusia tiga hari yang diperjual belikan melalui sebuah akun Instagram. 'Bayi ini dilahirkan oleh pasangan di luar nikah,' ujar Kepala Polrestabes Surabaya Kombes Rudi Setiawan. Polisi juga menetapkan seorang tersangka lainnya berinisial YV berusia 32 tahun warga Sumedang, Jawa Barat, yang bertindak sebagai perantara penjualan bayi tersebut. 'Bayi ini diperdagangkan seharga Rp3,5 juta,' ucap Rudi. Rudi menjelaskan, Al mengaku kepada polisi sudah menjual tiga orang bayi melalui akun Instagramnya. Polisi sejauh ini berhasil mengungkap dua di antaranya, serta seluruhnya telah menetapkan delapan tersangka. Para tersangka dalam kasus ini dijerat Pasal 83 Undang-undang Nomor 35 Tahun 2014 tentang Perlindungan Anak, dengan ancaman hukuman 15 tahun penjara.",
            question: "Manakah berikut ini yang merupakan topik teks di atas?",
            options: [
              { key: "A", text: "Jaringan penjualan bayi di media sosial Instagram" },
              { key: "B", text: "Perdagangan bayi" },
              { key: "C", text: "Terbongkarnya jaringan penjual bayi di Instagram oleh polisi" },
              { key: "D", text: "Lingkaran setan penjualan bayi di Indonesia" },
              { key: "E", text: "Kronologi penangkapan pelaku penjualan bayi di Indonesia" }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Topik adalah ide karangan yang bersifat umum. Jadi, topik yang mencakup keseluruhan ide wacana di atas adalah Terbongkarnya jaringan penjual bayi di Instagram oleh polisi."
          },
          {
            id: 26,
            passage: "Liputan6.com, Surabaya - Lagi, aparat kepolisian kembali mengungkap jaringan penjualan bayi secara online. Kali ini, Polrestabes Surabaya berhasil menguak penjualan bayi berusia tiga hari yang diperjual belikan melalui sebuah akun Instagram. 'Bayi ini dilahirkan oleh pasangan di luar nikah,' ujar Kepala Polrestabes Surabaya Kombes Rudi Setiawan. Polisi juga menetapkan seorang tersangka lainnya berinisial YV berusia 32 tahun warga Sumedang, Jawa Barat, yang bertindak sebagai perantara penjualan bayi tersebut. 'Bayi ini diperdagangkan seharga Rp3,5 juta,' ucap Rudi. Para tersangka dijerat Pasal 83 Undang-undang Nomor 35 Tahun 2014 tentang Perlindungan Anak, dengan ancaman hukuman 15 tahun penjara.",
            question: "Tujuan tajuk rencana di atas adalah ...",
            options: [
              { key: "A", text: "agar pembaca lebih berhati-hati dalam menjaga bayinya" },
              { key: "B", text: "agar pembaca mengetahui bagaimana jaringan penjualan bayi di instagram dapat terbongkar" },
              { key: "C", text: "agar pembaca dapat menjelaskan bagaimana pelaku penjualan bayi tertangkap" },
              { key: "D", text: "agar pembaca mengetahui bagaimana penjualan bayi di instagram dapat dilakukan" },
              { key: "E", text: "agar pembaca dapat menyimpulkan proses penangkapan pelaku penjualan bayi di instagram" }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Tujuan penulis dalam wacana tersebut adalah agar pembaca mengetahui bagaimana jaringan penjualan bayi di instagram dapat terbongkar."
          },
          // Soal 27-29: Wacana Paspor Lippo Mall Puri
          {
            id: 27,
            passage: "JAKARTA, KOMPAS.com - Kantor Imigrasi Kelas I Khusus Non TPI Jakarta Barat membuka layanan pembuatan paspor di mal pertama kali se-DKI Jakarta di Lippo Mall Puri, Kembangan, mulai Rabu (21/11/2018). Pelayanan dibuka pukul 08.00-16.00 WIB. Warga di luar wilayah Jakarta Barat pun boleh mengurus paspor di gerai ini. Gerai pelayanan paspor terletak di basement mal yang bersebelahan dengan gerai Samsat Jakarta Barat. Ruang dengan luas 400 meter persegi tersebut memiliki dua buah booth pelayanan. Kuota layanan di mal 96 pemohon per hari. Di sini melayani penggantian paspor, habis masa berlaku (perpanjangan paspor) sama pengajuan paspor baru.\n\nPada pelayanan hari pertama di mal hingga pukul 11.00 WIB, antrean sudah memasuki nomor 48. Salah satu pemohon, Bariah (35), datang dari Serang, Tangerang, Banten untuk melakukan pengurusan paspor. Bariah bersama teman-temannya mengurus pembuatan paspor karena hendak menjalani ibadah Haji pada 2019. Suha (76), salah satu teman Bariah yang juga ikut dalam pembuatan paspor untuk ibadah Haji, mengatakan bahwa keberadaan layanan pembuatan paspor memudahkannya. Sementara itu, Farida (42), warga Grogol Petamburan, mengatakan bahwa ia datang untuk memperpanjang paspor. Menurut Farida, keberadaan layanan paspor di mal dapat mempermudah pengunjung mal.",
            question: "Ide pokok paragraf terakhir teks di atas membicarakan tentang …",
            options: [
              { key: "A", text: "Kantor layanan pembuatan paspor baru di Lippo Mall Puri, Jakarta" },
              { key: "B", text: "Antusiasme masyarakat terhadap layanan pembuatan paspor di Lippo Mall Puri, Jakarta" },
              { key: "C", text: "Respon masyarakat terhadap pelayanan paspor di Lippo Mall Puri, Jakarta" },
              { key: "D", text: "Perbedaan layanan di Lippo Mall Puri dengan kantor pusat Imigrasi" },
              { key: "E", text: "Tujuan pembuatan booth pelayanan paspor di Lippo Mall Puri, Jakarta" }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Paragraf terakhir teks tersebut secara umum membicarakan tentang antusiasme masyarakat dengan adanya booth pelayanan paspor di Lippo Mall Puri. Jadi, ide pokok yang sesuai isi paragraf terakhir teks tersebut adalah Antusiasme masyarakat terhadap layanan pembuatan paspor di Lippo Mall Puri, Jakarta."
          },
          {
            id: 28,
            passage: "JAKARTA, KOMPAS.com - Kantor Imigrasi Kelas I Khusus Non TPI Jakarta Barat membuka layanan pembuatan paspor di mal pertama kali se-DKI Jakarta di Lippo Mall Puri, Kembangan, mulai Rabu (21/11/2018). Pelayanan dibuka pukul 08.00-16.00 WIB. Gerai pelayanan paspor terletak di basement mal yang bersebelahan dengan gerai Samsat Jakarta Barat. Kuota layanan di mal 96 pemohon per hari. Di sini melayani penggantian paspor, habis masa berlaku (perpanjangan paspor) sama pengajuan paspor baru. Menurut Farida, pelayanan paspor di Lippo Mall Puri termasuk mudah dan cepat.",
            question: "Fakta dalam teks tersebut yang benar berikut ini adalah …",
            options: [
              { key: "A", text: "Jumlah kuota untuk pelayanan paspor di Lippo Mall Puri dibatasi hingga 96 orang pemohon setiap harinya" },
              { key: "B", text: "Pembuatan paspor menjadi lebih mudah dengan adanya booth pelayanan paspor di Lippo Mall Puri" },
              { key: "C", text: "Sejumlah pemohon yang belum mendaftar diharuskan mendaftar dulu secara online" },
              { key: "D", text: "Pelayanan paspor di Lippo Mall Puri pada hari pertama buka hanya dilayani hingga pukul 16.00 WIB saja" },
              { key: "E", text: "Sejumlah pemohon dari luar Jakarta sengaja datang untuk ikut meramaikan hari pertama pembukaan booth pelayanan paspor di Lippo Mall Puri" }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Dalam wacana tersebut, kalimat fakta ditunjukkan oleh kalimat: Jumlah kuota untuk pelayanan paspor di Lippo Mall Puri dibatasi hingga 96 orang pemohon setiap harinya."
          },
          {
            id: 29,
            passage: "JAKARTA, KOMPAS.com - Kantor Imigrasi Kelas I Khusus Non TPI Jakarta Barat membuka layanan pembuatan paspor di mal pertama kali se-DKI Jakarta di Lippo Mall Puri, Kembangan, mulai Rabu (21/11/2018). Pelayanan dibuka pukul 08.00-16.00 WIB. Gerai pelayanan paspor terletak di basement mal yang bersebelahan dengan gerai Samsat Jakarta Barat. Kuota layanan di mal 96 pemohon per hari. Menurut Farida, pelayanan paspor di Lippo Mall Puri termasuk mudah dan cepat.",
            question: "Opini dalam teks tersebut adalah …",
            options: [
              { key: "A", text: "Menurut Farida, pelayanan paspor di Lippo Mall Puri termasuk mudah dan cepat" },
              { key: "B", text: "Booth pelayanan paspor di Lippo Mall Puri melayani penggantian paspor, perpanjangan paspor, dan pembuatan paspor baru" },
              { key: "C", text: "Hingga pukul 11.00 WIB antrean pada booth pelayanan paspor sudah mencapai nomor 48" },
              { key: "D", text: "Gerai pelayanan paspor terletak di basement mal yang bersebelahan dengan gerai Samsat Jakarta Barat" },
              { key: "E", text: "Beberapa pemohon yang menunggu paspornya dibuat dapat berjalan-jalan di dalam mall agar tidak merasa bosan" }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Opini merupakan pendapat, pikiran, atau pendirian seseorang tentang sesuatu. Opini pada teks tersebut ditunjukkan oleh kalimat: Menurut Farida, pelayanan paspor di Lippo Mall Puri termasuk mudah dan cepat."
          },
          // Soal 30-33: Wacana Nilai Tukar Rupiah
          {
            id: 30,
            passage: "Jakarta - Rupiah menjadi mata uang terkuat di Asia terhadap dolar AS sejak 1 November 2018. Selama 9 hari diperdagangkan, kurs rupiah terhadap dolar AS secara rata-rata terapresiasi sebesar 0,57%. Faktor eksternal yakni kondisi ekonomi-politik AS dan stabilitas ekonomi domestik ditengarai menjadi penyebab penguatan rupiah. Penurunan Manufacturing Purchasing Manager Index (PMI) menjadi salah satu penyebab pelemahan dolar. Selain kinerja sektor manufaktur AS, situasi politik AS juga disinyalir berkontribusi terhadap pelemahan dolar. Kemenangan Partai Demokrat pada pemilu sela turut andil dalam arah ekonomi AS. Investor memandang Indonesia memiliki stabilitas makro yang baik, terlihat dari capaian pertumbuhan ekonomi dan laju inflasi yang terkendali. Namun demikian, Indonesia masih memiliki masalah mendasar yakni defisit neraca transaksi berjalan. Guna mengantisipasi kerentanan tersebut, diperlukan upaya yang bersifat struktural, yakni menekan defisit neraca transaksi berjalan melalui perbaikan daya saing produk ekspor.",
            question: "Pokok masalah yang dibicarakan dalam teks di atas yaitu …",
            options: [
              { key: "A", text: "Penguatan nilai mata uang rupiah terhadap dollar AS" },
              { key: "B", text: "Dampak penguatan nilai mata uang rupiah terhadap dollar AS" },
              { key: "C", text: "Faktor-faktor pemicu apresiasi nilai mata uang rupiah terhadap dollar AS" },
              { key: "D", text: "Kondisi nilai mata uang rupiah terhadap dollar AS saat ini" },
              { key: "E", text: "Penyebab menurunnya nilai tukar dollar AS terhadap mata uang global" }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Masalah utama atau ide pokok suatu teks umumnya masih berupa gagasan umum dan menjadi dasar pengembangan teks tersebut. Masalah utama yang dibahas dalam wacana tersebut adalah: Faktor-faktor pemicu apresiasi nilai mata uang rupiah terhadap dollar AS."
          },
          {
            id: 31,
            passage: "Jakarta - Rupiah menjadi mata uang terkuat di Asia terhadap dolar AS sejak 1 November 2018. Selama 9 hari diperdagangkan, kurs rupiah terhadap dolar AS secara rata-rata terapresiasi sebesar 0,57%. Faktor eksternal yakni kondisi ekonomi-politik AS dan stabilitas ekonomi domestik ditengarai menjadi penyebab penguatan rupiah. Penurunan Manufacturing Purchasing Manager Index (PMI) menjadi salah satu penyebab pelemahan dolar. Selain kinerja sektor manufaktur AS, situasi politik AS juga disinyalir berkontribusi terhadap pelemahan dolar. Investor memandang Indonesia memiliki stabilitas makro yang baik. Namun demikian, Indonesia masih memiliki masalah mendasar yakni defisit neraca transaksi berjalan. Diperlukan upaya struktural yakni menekan defisit neraca transaksi berjalan melalui perbaikan daya saing produk ekspor dan perdagangan jasa.",
            question: "Pernyataan berikut ini yang tidak terdapat informasinya dalam teks di atas adalah …",
            options: [
              { key: "A", text: "Salah satu penyebab pelemahan dolar AS adalah menurunnya indeks manajer pembelian sektor manufaktur Amerika" },
              { key: "B", text: "Penguatan nilai mata uang asing terhadap dolar AS hanya berdampak kecil terhadap nilai mata uang Malaysia" },
              { key: "C", text: "Pelemahan rupiah dan rusaknya stabilitas makroekonomi akan terjadi jika defisit neraca transaksi berjalan lebih besar dari PDB" },
              { key: "D", text: "Perbaikan daya saing produk ekspor dan perdagangan jasa harus segera dilakukan untuk mengantisipasi terjadinya defisit neraca transaksi berjalan yang lebih besar" },
              { key: "E", text: "Salah satu penyebab melemahnya dolar AS terhadap berbagai mata uang asing adalah karena meningkatnya kebutuhan impor dari Cina" }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Pernyataan pada pilihan jawaban yang tidak dapat ditemukan dalam teks terdapat pada pilihan jawaban E: Salah satu penyebab melemahnya dolar AS terhadap berbagai mata uang asing adalah karena meningkatnya kebutuhan impor dari Cina."
          },
          {
            id: 32,
            passage: "Jakarta - Rupiah menjadi mata uang terkuat di Asia terhadap dolar AS sejak 1 November 2018. Penurunan Manufacturing Purchasing Manager Index (PMI) menjadi salah satu penyebab pelemahan dolar. Kemenangan Partai Demokrat pada pemilu sela turut andil dalam arah ekonomi AS. Dengan potensi pengurangan anggaran pemerintah (potensi penerbitan **bond** berkurang), maka imbal hasil investasi di pasar keuangan AS akan menurun. Investor akan mengalihkan portofolio investasi ke negara-negara yang memberikan imbal hasil investasi yang lebih tinggi.",
            question: "Kata yang bercetak tebal pada teks di atas (**bond**) memiliki kemiripan makna dengan kata …",
            options: [
              { key: "A", text: "saham" },
              { key: "B", text: "obligasi" },
              { key: "C", text: "pokok utang" },
              { key: "D", text: "kupon bunga" },
              { key: "E", text: "nilai mata uang" }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Kata yang bercetak tebal pada teks yaitu kata bond memiliki kemiripan makna dengan kata obligasi."
          },
          {
            id: 33,
            passage: "Jakarta - Rupiah menjadi mata uang terkuat di Asia terhadap dolar AS sejak 1 November 2018. Selama 9 hari diperdagangkan, kurs rupiah terhadap dolar AS secara rata-rata terapresiasi sebesar 0,57%. Faktor eksternal yakni kondisi ekonomi-politik AS dan stabilitas ekonomi domestik ditengarai menjadi penyebab penguatan rupiah. Penurunan Manufacturing Purchasing Manager Index (PMI) menjadi salah satu penyebab pelemahan dolar. Kalangan investor di berbagai sektor manufaktur memandang pesimis terhadap performa industri AS. Selain kinerja sektor manufaktur AS, situasi politik AS juga disinyalir berkontribusi terhadap pelemahan dolar. Indonesia masih memiliki masalah mendasar yakni defisit neraca transaksi berjalan. Diperlukan upaya perbaikan struktural terutama pada aspek daya saing produk ekspor dan perdagangan jasa.",
            question: "Rangkuman teks di atas yang tepat di bawah ini adalah …",
            options: [
              { key: "A", text: "Penguatan nilai mata uang rupiah terhadap dolar AS yang terjadi sejak tanggal 1 November hingga 9 November 2018 merupakan dampak dari menurunnya PMI AS terhadap pembelian bahan baku impor dari Cina. Meskipun telah menguat, nilai mata uang rupiah masih sangat riskan terhadap naik turunnya situasi keuangan global." },
              { key: "B", text: "Menguatnya nilai mata uang rupiah terhadap dolar AS bukanlah kebetulan semata. Hal ini disebabkan oleh naiknya tarif impor produk Cina yang dibebankan pada para produsen di berbagai negara terutama Amerika." },
              { key: "C", text: "Kondisi ekonomi-politik AS dan stabilitas ekonomi domestik AS menjadi penyebab menguatnya nilai rupiah terhadap dolar AS. Dampak positif dari apresiasi nilai rupiah ini menjadikan Indonesia lebih diminati para investor karena dianggap memiliki stabilitas makro yang baik." },
              { key: "D", text: "Akibat menurunnya nilai dolar AS selama beberapa pekan terakhir, nilai mata uang rupiah terapresiasi hingga sebesar 0,57%. Beberapa faktor yang menyebabkan menurunnya nilai dolar AS ini adalah rendahnya manajer pembelian sektor manufaktur dan buruknya situasi politik AS." },
              { key: "E", text: "Selama 9 hari sejak tanggal 1 November 2018 mata uang rupiah telah menguat sebesar 0,57% terhadap dolar AS. Penyebabnya antara lain dikarenakan penurunan indeks pembelian manufaktur di Amerika sehingga para investor memandang pesimis terhadap performa industri AS dan buruknya situasi politik di AS saat ini. Meskipun telah mengalami apresiasi, tingginya nilai defisit dari PDB masih menjadi ancaman yang serius bagi keuangan Indonesia. Oleh sebab itu, diperlukan upaya perbaikan struktural terutama pada aspek daya saing produk ekspor dan perdagangan jasa." }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Rangkuman yang tepat sesuai dengan isi wacana tersebut adalah pilihan E, yang merangkum penyebab penguatan rupiah, faktor-faktornya, dan perlunya upaya perbaikan struktural."
          },
          // Soal 34-35: Wacana Printer Pixma
          {
            id: 34,
            passage: "INFO TEKNO - Printer yang bisa mencetak banyak dan murah dengan kualitas memuaskan, tentu menjadi dambaan setiap orang. Produk seperti ini ada pada generasi terbaru printer PIXMA Ink Efficient G-series, G1010, G2010, G3010, dan G4010. Hadir dengan teknologi dan fitur terbaru serta andal untuk kebutuhan cetak dengan produktivitas tinggi, printer G-series ini mampu menghasilkan kualitas cetak foto yang mengagumkan serta tanpa tepi (borderless) dengan ukuran A4. Dengan sistem tangki tinta yang bisa diisi ulang, biaya cetak perlembarnya sangat hemat, di mana untuk setiap botol tinta mampu mencetak hingga 7.000 halaman full colour dan 6.000 halaman dokumen hitam putih.\n\nKeempat printer PIXMA G-series ini memiliki desain yang ramping, karena tangki tinta sudah terintegrasi di dalam bodi printer. Untuk melakukan isi ulang juga mudah karena botol tinta didesain sedemikian rupa, sehingga mudah untuk menuangkan tinta ke dalam tangki printer serta mencegah tinta tumpah. Seluruh Printer PIXMA Ink Efficient G-series digaransi selama dua tahun.",
            question: "Tema teks di atas yang tepat berikut ini adalah …",
            options: [
              { key: "A", text: "Pengenalan printer Pixma G-Series" },
              { key: "B", text: "Printer Pixma G1010, G2010, G3010, dan G4010" },
              { key: "C", text: "Varian printer terbaru dari Pixma" },
              { key: "D", text: "Peluncuran printer Pixma G-Series ke pasaran" },
              { key: "E", text: "Kelebihan printer Pixma G-Series dibandingkan printer Pixma sebelumnya" }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Tema adalah ide pokok suatu paragraf atau wacana yang bersifat khusus atau lebih spesifik. Teks tersebut secara umum membicarakan tentang produk printer terbaru dari Pixma. Jadi, tema yang sesuai keseluruhan isi wacana di atas adalah: Varian printer terbaru dari Pixma."
          },
          {
            id: 35,
            passage: "INFO TEKNO - Printer yang bisa mencetak banyak dan murah dengan kualitas memuaskan, tentu menjadi dambaan setiap orang. Produk seperti ini ada pada generasi terbaru printer PIXMA Ink Efficient G-series, G1010, G2010, G3010, dan G4010. Hadir dengan teknologi dan fitur terbaru serta andal untuk kebutuhan cetak dengan produktivitas tinggi, printer G-series ini mampu menghasilkan kualitas cetak foto yang mengagumkan serta tanpa tepi (borderless) dengan ukuran A4. Dengan sistem tangki tinta yang bisa diisi ulang, biaya cetak perlembarnya sangat hemat.\n\nKeempat printer PIXMA G-series ini memiliki desain yang ramping, karena tangki tinta sudah terintegrasi di dalam bodi printer. Untuk melakukan isi ulang juga mudah karena botol tinta didesain sedemikian rupa, sehingga mudah untuk menuangkan tinta ke dalam tangki printer serta mencegah tinta tumpah. Seluruh Printer PIXMA Ink Efficient G-series digaransi selama dua tahun.",
            question: "Titik pandang kedua paragraf pada teks di atas menyoroti tentang …",
            options: [
              { key: "A", text: "Paragraf pertama berisi tentang spesifikasi printer Pixma Ink Efficient G-series, Paragraf kedua berisi tentang keunggulan printer G-series" },
              { key: "B", text: "Paragraf pertama berisi tentang profil umum printer Pixma G-Series, Paragraf kedua berisi tentang spesifikasi printer Pixma G-Series" },
              { key: "C", text: "Paragraf pertama berisi tentang profil umum printer Pixma G-Series, Paragraf kedua berisi tentang letak tangka tinta pada printer Pixma G-Series" },
              { key: "D", text: "Paragraf pertama berisi tentang keunggulan printer Pixma G-Series, Paragraf kedua berisi tentang keuntungan membeli printer Pixma G-Series" },
              { key: "E", text: "Paragraf pertama berisi tentang kelebihan printer Pixma G-Series, Paragraf kedua berisi tentang tampilan fisik printer Pixma G-Series" }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Titik pandang (intisari) kedua paragraf pada teks di atas: Paragraf pertama berisi tentang kelebihan printer Pixma G-Series, Paragraf kedua berisi tentang tampilan fisik printer Pixma G-Series."
          },
          // Soal 36-40: Wacana Kabut Asap Beijing
          {
            id: 36,
            passage: "Kabut asap menyelimuti Beijing pada Senin (21/12) yang membuat pemerintah mengambil langkah darurat. Pemerintah di Beijing memerintahkan lebih dari 2.000 pabrik untuk menghentikan operasi atau mengurangi kegiatan sebagai bagian dari upaya darurat mengatasi kabut asap di ibu kota China tersebut. Media setempat memberitakan taman kanak-kanak dan sekolah diminta libur pada hari Senin (21/12) dan Selasa (22/12). Bahan pelajaran akan diunggah ke internet, sehingga peserta didik tetap bisa mengakses pelajaran saat kegiatan sekolah berhenti. Pada hari Sabtu lalu pemerintah di Beijing mengumumkan peringatan bahaya tertinggi, yang berlaku selama empat hari, terkait kabut asap ini. Seorang pejabat di Beijing mengatakan pemerintah akan mengirim petugas untuk memeriksa pabrik-pabrik di dan sekitar Beijing setiap hari. Selama status bahaya tertinggi ini berlaku, pihak berwenang di Beijing melarang pemakaian setengah dari total kendaraan di kota ini, dengan pengecualian bus, taksi, mobil listrik, dan kendaraan-kendaraan darurat seperti ambulans.",
            question: "Saran yang tepat untuk pemerintah Beijing untuk mengatasi bahaya kabut asap adalah…",
            options: [
              { key: "A", text: "Upaya penanggulangan yang dilakukan oleh pemerintah Beijing sudah cukup baik meski demikian, sebaiknya pemerintah menerapkan aturan jumlah kendaraan dan pabrik yang beroperasi." },
              { key: "B", text: "Seharusnya pemerintah menindak tegas pabrik-pabrik dan kendaraan yang sudah melewatkan masa servisnya." },
              { key: "C", text: "Kabut asap di Beijing merupakan salah satu contoh nyata tentang bahaya polusi udara bagi masyarakat dan lingkungan." },
              { key: "D", text: "Kurangnya perhatian pemerintah Beijing terhadap peningkatan pabrik di kota menyebabkan polusi udara tidak dapat terhindari." },
              { key: "E", text: "Sebaiknya masyarakat Beijing mulai memikirkan cara untuk mengurangi emisi gas dan waktu kerja pabrik." }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Kalimat saran yang tepat sesuai dengan wacana tersebut adalah: Upaya penanggulangan yang dilakukan oleh pemerintah Beijing sudah cukup baik meski demikian, sebaiknya pemerintah menerapkan aturan jumlah kendaraan dan pabrik yang beroperasi."
          },
          {
            id: 37,
            passage: "Kabut asap menyelimuti Beijing pada Senin (21/12) yang membuat pemerintah mengambil langkah darurat. Pemerintah di Beijing memerintahkan lebih dari 2.000 pabrik untuk menghentikan operasi atau mengurangi kegiatan sebagai bagian dari upaya darurat mengatasi kabut asap di ibu kota China tersebut. Media setempat memberitakan taman kanak-kanak dan sekolah diminta libur pada hari Senin (21/12) dan Selasa (22/12). Pada hari Sabtu lalu pemerintah di Beijing mengumumkan peringatan bahaya tertinggi, yang berlaku selama empat hari. Seorang pejabat di Beijing mengatakan pemerintah akan mengirim petugas untuk memeriksa pabrik-pabrik di dan sekitar Beijing setiap hari. Selama status bahaya tertinggi ini berlaku, pihak berwenang di Beijing melarang pemakaian setengah dari total kendaraan di kota ini, dengan pengecualian bus, taksi, mobil listrik, dan kendaraan-kendaraan darurat seperti ambulans.",
            question: "Apa saja upaya pemerintah Beijing untuk mengurangi dampak terjadinya bencana kabut asap dalam wacana di atas?",
            options: [
              { key: "A", text: "Memberhentikan selamanya kegiatan operasional pabrik di Beijing, melarang pemakaian setengah dari total kendaraan di kota ini, dan melakukan pengecekan secara berkala selama peringatan bahaya berlangsung." },
              { key: "B", text: "Memberhentikan dan mengurangi kegiatan operasional 2000 pabrik di Beijing, meliburkan sekolah-sekolah, dan melakukan pengecekan secara berkala selama peringatan bahaya berlangsung." },
              { key: "C", text: "Memberhentikan dan mengurangi kegiatan operasional 2000 pabrik di Beijing, meliburkan sekolah-sekolah, dan membuat peringatan darurat melalui semua media elektronik dan tulis di Beijing." },
              { key: "D", text: "Memberhentikan dan mengurangi kegiatan operasional pabrik-pabrik di Beijing, melakukan pengecekan secara berkala, memerintahkan pengurangan emisi gas buangan pada semua kendaraan." },
              { key: "E", text: "Memberhentikan dan mengurangi kegiatan operasional 2000 pabrik di Beijing, meliburkan sekolah-sekolah, dan memerintahkan pengurangan emisi gas buangan pada semua kendaraan." }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Upaya pemerintah Beijing menurut wacana: Memerintahkan lebih dari 2000 pabrik menghentikan/mengurangi operasi, meliburkan sekolah-sekolah, dan mengirim petugas untuk memeriksa pabrik-pabrik setiap hari (pengecekan berkala)."
          },
          {
            id: 38,
            passage: "Kabut asap menyelimuti Beijing pada Senin (21/12) yang membuat pemerintah mengambil langkah darurat. Pemerintah di Beijing memerintahkan lebih dari 2.000 pabrik untuk menghentikan operasi atau mengurangi kegiatan. Media setempat memberitakan taman kanak-kanak dan sekolah diminta libur pada hari Senin (21/12) dan Selasa (22/12). Pada hari Sabtu lalu pemerintah di Beijing mengumumkan peringatan bahaya tertinggi, yang berlaku selama empat hari. Media di China mengatakan 33 kota di provinsi-provinsi lain, termasuk Hebei yang mengelilingi Beijing, Henan di China tengah, dan Shandong di bagian timur juga menerapkan peringatan serupa. Pihak berwenang di Beijing melarang pemakaian setengah dari total kendaraan di kota ini, dengan pengecualian bus, taksi, mobil listrik, dan kendaraan-kendaraan darurat seperti ambulans.",
            question: "Berikut ini yang bukan merupakan informasi dalam wacana di atas adalah…",
            options: [
              { key: "A", text: "Untuk mengurangi dampak bahaya kabut asap ini, pemerintah meminta sekolah-sekolah untuk libur selama dua hari." },
              { key: "B", text: "Hebei, Henan, dan Shandong merupakan provinsi di luar Beijing yang juga menerapkan bahaya peringatan kabut asap." },
              { key: "C", text: "Bus, taksi, mobil listrik, dan kendaraan-kendaraan darurat seperti ambulans merupakan kendaraan-kendaraan yang masih dapat dioperasionalkan selama kabut asap terjadi di Beijing." },
              { key: "D", text: "Lebih dari 2000 pabrik telah diberhentikan dan dikurangi kegiatan operasionalnya sejak peringatan bahaya kabut asap terjadi" },
              { key: "E", text: "Kabut asap di Beijing telah menelan korban jiwa puluhan orang, tua dan muda" }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Pilihan E: 'Kabut asap di Beijing telah menelan korban jiwa puluhan orang, tua dan muda' tidak terdapat dalam wacana. Pilihan lainnya semuanya dapat ditemukan dalam teks."
          },
          {
            id: 39,
            passage: "Kabut asap menyelimuti Beijing pada Senin (21/12) yang membuat pemerintah mengambil langkah darurat. Pemerintah di Beijing memerintahkan lebih dari 2.000 pabrik untuk menghentikan operasi atau mengurangi kegiatan. Media setempat memberitakan taman kanak-kanak dan sekolah diminta libur. Pada hari Sabtu lalu pemerintah di Beijing mengumumkan peringatan bahaya tertinggi, yang berlaku selama empat hari. Pihak berwenang di Beijing melarang pemakaian setengah dari total kendaraan di kota ini, dengan pengecualian bus, taksi, mobil listrik, dan kendaraan-kendaraan darurat seperti ambulans.",
            question: "Apa yang menjadi topik utama wacana di atas?",
            options: [
              { key: "A", text: "Kabut asap di Beijing." },
              { key: "B", text: "Atasi kabut asap 2000 pabrik ditutup di Beijing." },
              { key: "C", text: "Pengurangan emisi gas dan produktivitas pabrik di Beijing." },
              { key: "D", text: "Kabut asap menjadi peringatan bahaya di Beijing baru-baru ini." },
              { key: "E", text: "Kabut asap melanda 33 kota di Beijing." }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Topik adalah inti utama dari seluruh isi tulisan yang biasanya terdiri dari satu atau dua kata. Jadi, topik yang sesuai dengan isi wacana di atas adalah Kabut asap di Beijing."
          },
          {
            id: 40,
            passage: "Kabut asap menyelimuti Beijing pada Senin (21/12) yang membuat pemerintah mengambil langkah darurat. Pemerintah di Beijing memerintahkan lebih dari 2.000 pabrik untuk menghentikan operasi atau mengurangi kegiatan. Pada hari Sabtu lalu pemerintah di Beijing mengumumkan peringatan bahaya tertinggi, yang berlaku selama empat hari, terkait kabut asap ini. Pihak berwenang di Beijing melarang pemakaian setengah dari total kendaraan di kota ini, dengan pengecualian bus, taksi, mobil listrik, dan kendaraan-kendaraan darurat seperti ambulans.",
            question: "Peringatan bahaya tertinggi di Beijing akan berlaku selama… hari menurut informasi dalam wacana di atas.",
            options: [
              { key: "A", text: "2" },
              { key: "B", text: "3" },
              { key: "C", text: "4" },
              { key: "D", text: "5" },
              { key: "E", text: "7" }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Informasi mengenai lama peringatan bahaya tertinggi di Beijing dalam wacana di atas dapat ditemukan dalam kalimat: 'Pada hari Sabtu lalu pemerintah di Beijing mengumumkan peringatan bahaya tertinggi, yang berlaku selama empat hari, terkait kabut asap ini.' Jadi jawabannya adalah 4 hari (C)."
          },
          // Soal 41-43: Wacana Bulu Tangkis Pencurian Umur
          {
            id: 41,
            passage: "Mantan atlet bulu tangkis nasional Joko Supriyanto menyampaikan kekhawatiranya akan kemunduran masa depan bulu tangkis Indonesia dengan maraknya pencurian umur dalam penyelenggaraan turnamen. Dikatakannya, praktik pencurian umur yang dilakukan oleh sejumlah klub-klub bulu tangkis ini sudah lama terjadi, namun tampaknya mulai marak sejak tiga tahun terakhir.\n\nPB Victory Bogor sejak 2011 telah menyelenggarakan Victory Open selama lima tahun berturut-turut, diikuti oleh sejumlah klub bulu tangkis dari berbagai daerah di Indonesia. Di tahun 2015, jumlah kepesertaan meningkat dari 1.200 orang di tahun 2014, menjadi 1.385 yang terdiri dari 134 klub. Sejumlah klub besar yang ikut serta dalam turnamen tersebut, di antaranya Mutiara Cardinal Bandung, Exist Badminton Club, Jaya Raya Jakarta, JR Enkei, Pelita Bakrie Jakarta, CWIBC, Sarwendah Badminton Club, dan SGS PLN Bandung. Joko sendiri merupakan atlet nomor dua dunia di atas Poul Erik Hoyer yang berada di urutan ketiga.",
            question: "Ide pokok dari paragraf terakhir wacana di atas adalah…",
            options: [
              { key: "A", text: "Turnamen kejuaraan bulu tangkis Victory Open yang diadakan oleh PB Victory Bogor" },
              { key: "B", text: "Sebab terjadinya pencurian umur di kalangan atlet bulu tangkis Indonesia oleh klub-klub bulu tangkis Indonesia" },
              { key: "C", text: "Akibat terjadinya pencurian umur bagi masa depan olahraga bulu tangkis Indonesia" },
              { key: "D", text: "Keresahan yang dirasakan oleh para Pembina atlet bulu tangkis akibat pencurian umur" },
              { key: "E", text: "Biografi dari Joko, atlet bulu tangkis Indonesia tingkat remaja." }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Ide pokok paragraf terakhir wacana tersebut adalah turnamen kejuaraan Victory Open yang diadakan oleh PB Victory Bogor."
          },
          {
            id: 42,
            passage: "Mantan atlet bulu tangkis nasional Joko Supriyanto menyampaikan kekhawatiranya akan kemunduran masa depan bulu tangkis Indonesia dengan maraknya pencurian umur dalam penyelenggaraan turnamen. Dikatakannya, praktik pencurian umur yang dilakukan oleh sejumlah klub-klub bulu tangkis ini sudah lama terjadi, namun tampaknya mulai marak sejak tiga tahun terakhir. Dijelaskannya, pencurian umur yang dimaksud adalah pemain yang memiliki tingkat kemampuan lebih bermain dalam turnamen yang tidak sesuai umurnya. Menurut Joko, untuk mencegah hal itu, pengurus PBSI Pusat untuk turun dalam setiap penyelenggaraan turnamen di daerah. PB Victory Bogor sejak 2011 telah menyelenggarakan Victory Open selama lima tahun berturut-turut.",
            question: "Tema pokok wacana di atas adalah…",
            options: [
              { key: "A", text: "Masa depan bulu tangkis Indonesia yang meresahkan karena kekurangan artis berbakat" },
              { key: "B", text: "Pengurangan umur para atlet saat turnamen meresahkan masa depan bulu tangkis Indonesia" },
              { key: "C", text: "Joko menyatakan keresahannya karena jumlah klub bulu tangkis yang jujur berkurang dari tahun ke tahun" },
              { key: "D", text: "Kurangnya perhatian pemerintah karena pencurian umum ini, membuat bulu tangkis kurang diminati" },
              { key: "E", text: "Jumlah peserta turnamen Victory Open bertambah dari tahun ke tahun" }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Tema pokok wacana di atas adalah Pengurangan umur para atlet saat turnamen meresahkan masa depan bulu tangkis Indonesia."
          },
          {
            id: 43,
            passage: "Mantan atlet bulu tangkis nasional Joko Supriyanto menyampaikan kekhawatiranya akan kemunduran masa depan bulu tangkis Indonesia dengan maraknya pencurian umur dalam penyelenggaraan turnamen. Dikatakannya, praktik pencurian umur yang dilakukan oleh sejumlah klub-klub bulu tangkis ini sudah lama terjadi. Menurut Joko, untuk mencegah hal itu, pengurus PBSI Pusat harus turun dalam setiap penyelenggaraan turnamen di daerah. PB Victory Bogor sejak 2011 telah menyelenggarakan Victory Open selama lima tahun berturut-turut, diikuti oleh sejumlah klub bulu tangkis dari berbagai daerah di Indonesia. Di tahun 2015, jumlah kepesertaan meningkat dari 1.200 orang di tahun 2014, menjadi 1.385 yang terdiri dari 134 klub.",
            question: "Rangkuman yang tepat sesuai dengan isi wacana di atas adalah…",
            options: [
              { key: "A", text: "Meskipun jumlah peserta turnamen Victory Open meningkat, keresahan Joko, pembina atlet bulu tangkis Indonesia masih tinggi mengingat masih banyaknya kasus pencurian umur yang terjadi di Indonesia." },
              { key: "B", text: "Kasus pencurian umur yang terjadi menurut Joko sangat meresahkan karena dapat menghambat kemajuan dunia perbulutangkisan di Indonesia" },
              { key: "C", text: "Dunia bulu tangkis Indonesia mengalami kemunduran pesat akibat banyak atlet bulu tangkis yang melakukan kecurangan pencurian umur saat bertanding meskipun demikian kejuaraan bulu tangkis yang diadakan oleh PB Victory Bogor terus mengalami kenaikan jumlah peserta dari tahun ke tahun." },
              { key: "D", text: "Kemunduran dunia bulu tangkis Indonesia, menurut Joko Supriyanto karena banyaknya pencurian umur yang dilakukan oleh klub-klub bulu tangkis, sehingga Joko berharap PBSI dapat berperan lebih untuk mencegah maraknya kasus ini. Kejuaraan Victory Open mengalami peningkatan dari tahun ke tahun sejak berdiri pada tahun 2011." },
              { key: "E", text: "Kejuaraan bulu tangkis Indonesia dibagi menjadi tiga kategori, yaitu: usia dini, remaja, dan dewasa. Namun, belakangan banyak terjadi kasus pencurian umum yang meresahkan dunia perbulutangkisan Indonesia. Turnamen kejuaraan Victory Open menjadi ajang turnamen bulu tangkis yang eksis sejak tahun 2011." }
            ],
            correctAnswer: "D",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Rangkuman yang tepat sesuai dengan isi wacana tersebut adalah: Kemunduran dunia bulu tangkis Indonesia, menurut Joko Supriyanto karena banyaknya pencurian umur yang dilakukan oleh klub-klub bulu tangkis, sehingga Joko berharap PBSI dapat berperan lebih untuk mencegah maraknya kasus ini. Kejuaraan Victory Open mengalami peningkatan dari tahun ke tahun sejak berdiri pada tahun 2011."
          },
          // Soal 44-45: Wacana Kematian Ikan Australia
          {
            id: 44,
            passage: "Departemen Perikanan Australia Barat (WA) sedang menyelidiki apa yang menyebabkan kematian ribuan ikan umpan yang ditemukan terdampar di sebuah pantai di Pilbara. Insiden itu terjadi di sebuah pantai di dekat Wickham, sekitar 50 kilometer sebelah timur dari Karratha dan dilaporkan ke departemen ini pada hari Selasa (22/12). Petugas perikanan dan kelautan akhirnya mengunjungi tempat kejadian dan memperkirakan ada sekitar 4.000 ikan mati di sepanjang garis pantai, yang semua tampaknya berasal dari spesies yang sama. Manajer wilayah utara Departemen Perikanan WA, Peter Godfrey, mengatakan ini adalah kejadian yang aneh. Sampel ikan akan dikirim ke Perth untuk dianalisis oleh ahli patologi. Sementara sampel tersebut diperiksa, ia menyarankan agar warga menghindari daerah itu dan jelas jangan mengonsumsi ikan-ikan tersebut.",
            question: "Pernyataan berikut sesuai dengan informasi yang ada dalam wacana di atas, kecuali…",
            options: [
              { key: "A", text: "Kematian ikan massal di Pantai Karratha pernah terjadi di Pantai Pilbara" },
              { key: "B", text: "Belum diketahui apa penyebab pasti kematian massal ikan di Pantai Karratha" },
              { key: "C", text: "Ikan yang mati berasal dari spesies ikan yang berbeda-beda" },
              { key: "D", text: "Para penduduk diimbau untuk tidak memakan ikan yang mati di sekitar pantai" },
              { key: "E", text: "Sampel ikan sudah dikirim ke laboratorium di Perth" }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Pilihan C tidak benar karena tidak sesuai dengan informasi dalam wacana. Paragraf pertama kalimat ketiga menyebutkan: 'memperkirakan ada sekitar 4.000 ikan mati di sepanjang garis pantai, yang semua tampaknya berasal dari spesies yang sama.'"
          },
          {
            id: 45,
            passage: "Departemen Perikanan Australia Barat (WA) sedang menyelidiki apa yang menyebabkan kematian ribuan ikan umpan yang ditemukan terdampar di sebuah pantai di Pilbara. Insiden itu terjadi di sebuah pantai di dekat Wickham, sekitar 50 kilometer sebelah timur dari Karratha. Petugas perikanan dan kelautan memperkirakan ada sekitar 4.000 ikan mati di sepanjang garis pantai, yang semua tampaknya berasal dari spesies yang sama. Manajer wilayah utara Departemen Perikanan WA, Peter Godfrey, mengatakan terlalu dini untuk berspekulasi tentang penyebab matinya ikan-ikan itu. Sementara sampel tersebut diperiksa, ia menyarankan agar warga menghindari daerah itu dan jelas jangan mengonsumsi ikan-ikan tersebut.",
            question: "Rangkuman yang tepat berdasarkan wacana di atas adalah…",
            options: [
              { key: "A", text: "Pakar kelautan dan perikanan segera bertindak mengatasi kematian ikan massal di Pantai Karratha Australia Barat agar penyebabnya segera diketahui." },
              { key: "B", text: "Pantai Karratha mengalami kematian ikan massal dan sampelnya telah dibawa ke Perth untuk dianalisis, sementara ini penduduk dilarang mendekati pantai." },
              { key: "C", text: "Kematian ikan massal di Australia Barat menyebabkan keresahan warga di sekitar pantai sehingga pemerintah diharapkan segera bertindak." },
              { key: "D", text: "Pantai Karratha dan Pilbara adalah pantai di Australia Barat yang mengalami kematian ikan massal beberapa tahun terakhir dan belum diketahui penyebabnya." },
              { key: "E", text: "Sebuah pantai di Pilbara, Australia Barat mengalami kematian ikan massal dan belum diketahui penyebabnya, sehingga penduduk sekitar diminta untuk tidak mengkonsumsi ikan dan mendekati kawasan pantai tersebut." }
            ],
            correctAnswer: "E",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: E — Rangkuman yang tepat sesuai dengan isi wacana tersebut adalah: Sebuah pantai di Pilbara, Australia Barat mengalami kematian ikan massal dan belum diketahui penyebabnya, sehingga penduduk sekitar diminta untuk tidak mengkonsumsi dan mendekati kawasan pantai tersebut."
          },
          // Soal 46-49: Wacana COP21 Paris
          {
            id: 46,
            passage: "Pemerintah Indonesia yakin Prancis akan memberikan pengamanan super ketat pada acara Conference of Parties (COP) 21 United Nations Framework on Climate Change Convention (UNFCCC) di Paris. Diketahui, Presiden Joko Widodo (Jokowi) akan menghadiri acara yang digelar pada Senin 30 November 2015. Sekretaris Kabinet Pramono Anung, mengatakan, acara COP21 UNFCCC itu akan dihadiri 130 perwakilan negara, termasuk Indonesia. 'Karena yang datang juga kepala-kepala negara yang sangat berpengaruh di dunia global, seperti Barrack Obama, Putin, Xi Jinping, Pak Jokowi, saya yakin ini akan keamanan yang sangat ekstra,' ujar Pramono. Pemerintah Prancis pun memberikan jaminan keamanan selama acara itu berlangsung. 'Walaupun COP 21 berisukan karbon emisi dan menurut saya kehadiran ini sangat positif bagi kebersamaan untuk memerangi terorisme dan radikalisme,' pungkasnya. Diketahui, belum lama ini aksi teror dan peledakan terjadi di sejumlah wilayah Paris, Perancis.",
            question: "Pokok pikiran dalam paragraf ke-1 wacana di atas adalah …",
            options: [
              { key: "A", text: "Korban serangan bom di Paris beberapa waktu lalu" },
              { key: "B", text: "Tujuan dilaksanakannya acara COP21 di Paris" },
              { key: "C", text: "Perwakilan negara-negara yang akan menghadiri acara COP21" },
              { key: "D", text: "Presiden Jokowi sebagai perwakilan Indonesia di acara COP21" },
              { key: "E", text: "Kelompok radikal yang melakukan serangan bom akan ditangkap" }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Pokok pikiran dari paragraf pertama wacana tersebut adalah Perwakilan negara-negara yang akan menghadiri acara COP21."
          },
          {
            id: 47,
            passage: "Pemerintah Indonesia yakin Prancis akan memberikan pengamanan super ketat pada acara Conference of Parties (COP) 21 UNFCCC di Paris. Presiden Joko Widodo (Jokowi) akan menghadiri acara yang digelar pada 30 November 2015. Acara COP21 UNFCCC itu akan dihadiri 130 perwakilan negara, termasuk Indonesia. 'Saya yakin ini akan keamanan yang sangat ekstra,' ujar Pramono. Pemerintah Prancis pun memberikan jaminan keamanan selama acara itu berlangsung. 'Walaupun COP 21 berisukan karbon emisi dan menurut saya kehadiran ini sangat positif bagi kebersamaan untuk memerangi terorisme dan radikalisme,' pungkasnya. Diketahui, belum lama ini aksi teror dan peledakan terjadi di sejumlah wilayah Paris, Perancis.",
            question: "Judul yang tepat sesuai dengan isi wacana di atas adalah …",
            options: [
              { key: "A", text: "COP 21, Pemerintah Yakin Prancis Beri Pengamanan Ekstra" },
              { key: "B", text: "Presiden Jokowi akan menghadiri COP21, Prancis Memperketat Pengamanan" },
              { key: "C", text: "COP21 sebagai Reaksi atas Serangan Serangkaian Bom di Paris, Prancis" },
              { key: "D", text: "131 Negara akan Menghadiri Acara COP21" },
              { key: "E", text: "COP21 dan Eksistensinya Saat ini" }
            ],
            correctAnswer: "A",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: A — Syarat sebuah judul adalah singkat, menarik dan mewakili keseluruhan isi wacana. Kalimat 'COP21, Pemerintah Yakin Prancis Beri Pengamanan Ekstra' dapat mewakili keseluruhan isi wacana tersebut."
          },
          {
            id: 48,
            passage: "Pemerintah Indonesia yakin Prancis akan memberikan pengamanan super ketat pada acara Conference of Parties (COP) 21 UNFCCC di Paris. Presiden Joko Widodo (Jokowi) akan menghadiri acara yang digelar pada 30 November 2015. Acara COP21 UNFCCC itu akan dihadiri 130 perwakilan negara, termasuk Indonesia. Pemerintah Prancis pun memberikan jaminan keamanan selama acara itu berlangsung. 'Walaupun COP 21 berisukan karbon emisi dan menurut saya kehadiran ini sangat positif bagi kebersamaan untuk memerangi terorisme dan radikalisme,' pungkasnya.",
            question: "Apa yang akan dibicarakan dalam acara COP 21?",
            options: [
              { key: "A", text: "Kondisi global di seluruh dunia yang berkaitan dengan sektor usaha dan bisnis." },
              { key: "B", text: "Isu karbon emisi bagi dunia Internasional dan kebersamaan dalam memerangi terorisme dan radikalisme." },
              { key: "C", text: "Konferensi tahunan yang membahas pertukaran budaya Internasional." },
              { key: "D", text: "Acara COP21 dibuat untuk membahas perubahan iklim global." },
              { key: "E", text: "Strategi penanganan terorisme dan radikalisme." }
            ],
            correctAnswer: "B",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: B — Berdasarkan bacaan pada soal, acara COP 21 membicarakan tentang isu karbon emisi bagi dunia internasional dan kebersamaan dalam mengurangi terorisme dan radikalisme."
          },
          {
            id: 49,
            passage: "Pemerintah Indonesia yakin Prancis akan memberikan pengamanan super ketat pada acara COP21 di Paris. Presiden Joko Widodo (Jokowi) akan menghadiri acara yang digelar pada 30 November 2015. Acara COP21 itu akan dihadiri 130 perwakilan negara, termasuk Indonesia. 'Walaupun COP 21 berisukan karbon emisi dan menurut saya kehadiran ini sangat positif bagi kebersamaan untuk memerangi terorisme dan radikalisme,' pungkasnya.",
            question: "\"Karena yang datang juga kepala-kepala negara yang sangat berpengaruh di dunia global, seperti Barrack Obama, Putin, Xi jinping, pak Jokowi, saya yakin ini akan keamanan yang sangat ekstra,\" ujar Pramono. Penulisan yang benar dari kalimat tidak efektif di atas adalah …",
            options: [
              { key: "A", text: "\"Karena yang datang juga kepala negara yang sangat berpengaruh di dunia global, seperti Barrack Obama, Putin, Xi Jinping, pak Jokowi, saya yakin ini akan keamanan yang sangat ekstra,\" ujar Pramono di kompleks Istana Kepresidenan, Jakarta, Jumat (27/11/2015)." },
              { key: "B", text: "\"Karena yang datang juga kepala-kepala negara yang sangat berpengaruh di dunia global, seperti Barrack Obama, Putin, Xi Jinping, Pak Jokowi, saya yakin keamanan yang sangat ekstra,\" ujar Pramono di kompleks Istana Kepresidenan, Jakarta, Jumat (27/11/2015)." },
              { key: "C", text: "\"Karena yang datang juga para kepala negara yang sangat berpengaruh di dunia global, seperti Barrack Obama, Putin, Xi Jinping, pak Jokowi, saya yakin ini keamanan yang sangat ekstra,\" ujar Pramono di kompleks Istana Kepresidenan, Jakarta, Jumat (27/11/2015)." },
              { key: "D", text: "\"Karena yang datang merupakan para kepala negara yang sangat berpengaruh di dunia global, seperti Barrack Obama, Putin, Xi Jinping, dan Pak Jokowi, saya yakin keamanan akan sangat ekstra,\" ujar Pramono di kompleks Istana Kepresidenan, Jakarta, Jumat (27/11/2015)." },
              { key: "E", text: "\"Karena yang datang juga kepala-kepala negara yang sangat berpengaruh di dunia global, seperti Barrack Obama, Putin, Xi Jinping, pak Jokowi, saya yakin keamanan akan sangat ekstra,\" ujar Pramono di kompleks Istana Kepresidenan, Jakarta, Jumat (27/11/2015)." }
            ],
            correctAnswer: "D",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: D — Kalimat efektif yang benar sesuai adalah pilihan D: 'Karena yang datang merupakan para kepala negara yang sangat berpengaruh di dunia global, seperti Barrack Obama, Putin, Xi Jinping, dan Pak Jokowi, saya yakin keamanan akan sangat ekstra.'"
          },
          // Soal 50: Wacana Gempa Peru-Brasil
          {
            id: 50,
            passage: "Bumi di perbatasan Peru dengan Brasil terguncang kuat. Menurut laporan United States Geological Survey (USGS) atau Badan Survei Geologi AS, kekuatan gempanya 7,6 skala Richter (SR). Dari Peru Geophysic Institute, gempa tercatat berkekuatan 7,3 SR, diikuti lindu susulan sekuat 7,2 SR. Lima menit kemudian, lindu susulan terjadi. Gempa pertama tercatat sekitar pukul 17.45. Sejauh ini belum ada laporan korban jiwa maupun cedera. Menurut El Comercio yang dikutip dari Peru This Week, gempa yang pertama dirasakan beberapa kota, termasuk Lima, Arequipa, Tacna, Pucallpa, Chiclayo, Cusco, Oxapampa, Moyobamba, Yurimaguas, Bagua dan kota-kota di Bolivia, Argentina dan Chile. USGS menginformasikan bahwa kedua gempa berpusat pada kedalaman sekitar 600 km. Namun episentrum kedua lindu terpisah jarak 50 km. Pihak berwenang Ucayali mengatakan kepada El Comercio bahwa gempa bumi tersebut sempat membuat para penduduk ketakutan, tapi belum ada laporan kerusakan.",
            question: "Manakah informasi berikut ini yang sesuai dengan bacaan di atas?",
            options: [
              { key: "A", text: "Pihak berwenang Puccala mengatakan kepada El Comercio bahwa gempa bumi tersebut sempat membuat para penduduk ketakutan, tapi belum ada laporan kerusakan." },
              { key: "B", text: "Salah satu produsen tembaga terbesar Lima mengatakan, juga tak ada kerusakan di area pertambangan tersebut." },
              { key: "C", text: "Kota yang merasakan gempa termasuk Lima, Arequipa, Tacna, Pucallpa, Chiclayo, Cusco, Oxapampa, Moyobamba, Yurimaguas, Bagua dan kota-kota di Bolivia, Argentina dan Chile." },
              { key: "D", text: "Badan Survei Geologi AS, kekuatan gempanya 7,7 skala Richter (SR)." },
              { key: "E", text: "USGS menginformasikan bahwa kedua gempa berpusat pada kedalaman sekitar 900 km." }
            ],
            correctAnswer: "C",
            explanation: "AMATI: Cermati kata kunci dalam soal | POLA: Bela Negara & Integritas Bangsa | SIKAT: C — Berdasarkan informasi yang terdapat dalam paragraf ke-2 wacana di atas, kota yang merasakan gempa termasuk Lima, Arequipa, Tacna, Pucallpa, Chiclayo, Cusco, Oxapampa, Moyobamba, Yurimaguas, Bagua dan kota-kota di Bolivia, Argentina dan Chile."
          }
        ]
      }
    ]
  }
];

export const getTWKSubsection = (id: string): TWKSubsection | undefined => {
  return twkSubsections.find(s => s.id === id);
};

export const getTWKSubtest = (subsectionId: string, subtestId: string): TWKSubtest | undefined => {
  const subsection = getTWKSubsection(subsectionId);
  return subsection?.subtests.find(s => s.id === subtestId);
};
