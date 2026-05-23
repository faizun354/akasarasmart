import { CorrectionHistoryItem, LessonItem, QuizQuestion, FAQItem, GuideStep } from './types';

export const INITIAL_HISTORY: CorrectionHistoryItem[] = [
  {
    id: '1',
    tanggal: '24 Okt 2026',
    namaSiswa: 'Bagus Permadi',
    kelas: 'Kelas 4A',
    materiSoal: 'Menulis Aksara "Ha-Na-Ca"',
    subMateri: 'Latihan Dasar 1',
    status: 'Lulus',
    skor: 95,
    aksaraDetect: 'ꦲꦤꦕ',
    latinDetect: 'ha na ca',
    akurasi: 95,
    analisisError: 'Penulisan aksara "ca" memiliki sedikit goresan berlebih pada kaki kanan, namun masih terbaca sempurna oleh AI.',
    saranPerbaikan: 'Siswa sudah menguasai bentuk goresan dasar dengan sangat baik. Pertahankan kerapian menulis!',
    kunciLatin: 'hana ca'
  },
  {
    id: '2',
    tanggal: '24 Okt 2026',
    namaSiswa: 'Siti Rahayu',
    kelas: 'Kelas 4A',
    materiSoal: 'Membaca Sandhangan',
    subMateri: 'Kuis Menengah',
    status: 'Remedial',
    skor: 68,
    aksaraDetect: 'ꦱꦼꦒꦺꦴꦥꦼꦕꦺꦭ꧀',
    latinDetect: 'sega pecal',
    akurasi: 68,
    analisisError: 'Aksara ke-4 belum tepat. Pasangan "Pa" tertukar dengan "Ta". Guratan tengah sedikit terlalu rendah.',
    saranPerbaikan: 'Siswa perlu berlatih membedakan bentuk lengkung pada pasangan aksara "Pa" dan "Ta". Rekomendasi latihan: Modul 3, Halaman 12.',
    kunciLatin: 'sego pecel'
  },
  {
    id: '3',
    tanggal: '23 Okt 2026',
    namaSiswa: 'Dimas Kurniawan',
    kelas: 'Kelas 4B',
    materiSoal: 'Menulis Aksara "Ra-Ka-Da"',
    subMateri: 'Latihan Dasar 2',
    status: 'Lulus',
    skor: 100,
    aksaraDetect: 'ꦫꦏꦢ',
    latinDetect: 'ra ka da',
    akurasi: 100,
    analisisError: 'Tidak ada kesalahan terdeteksi. Guratan sangat rapi, proporsi aksara seimbang, dan lekukan sempurna.',
    saranPerbaikan: 'Luar biasa! Hasil kerja sempurna. Siswa dapat direkomendasikan untuk beralih ke materi Sandhangan Lanjutan.',
    kunciLatin: 'ra ka da'
  },
  {
    id: '4',
    tanggal: '23 Okt 2026',
    namaSiswa: 'Alya Larasati',
    kelas: 'Kelas 4A',
    materiSoal: 'Pengenalan Pasangan',
    subMateri: 'Kuis Lanjutan',
    status: 'Lulus',
    skor: 82,
    aksaraDetect: 'ꦥꦱꦔꦤ꧀ꦲꦏ꧀ꦱꦫ',
    latinDetect: 'pasangan aksara',
    akurasi: 82,
    analisisError: 'Aksara sandhangan paten "na" di akhir kurang tegas pemotong gantinya, sehingga terbaca sedikit mengambang.',
    saranPerbaikan: 'Saran: Latih penulisan aksara paten pangkon di akhir kata agar lebih menempel di garis dasar.',
    kunciLatin: 'pasangan aksara'
  }
];

export const LESSONS: LessonItem[] = [
  {
    id: 'ha',
    char: 'ꦲ',
    latin: 'ha',
    bgClass: 'bg-blue-100 hover:bg-blue-200 border-blue-300',
    textClass: 'text-blue-600',
    shadowColor: 'rgba(59, 130, 246, 0.2)',
    contohLatin: 'Hana',
    contohAksara: 'ꦲꦤ',
    contohArti: 'Ada'
  },
  {
    id: 'na',
    char: 'ꦤ',
    latin: 'na',
    bgClass: 'bg-amber-100 hover:bg-amber-200 border-amber-300',
    textClass: 'text-amber-600',
    shadowColor: 'rgba(245, 158, 11, 0.2)',
    contohLatin: 'Nata',
    contohAksara: 'ꦤꦠ',
    contohArti: 'Menata'
  },
  {
    id: 'ca',
    char: 'ꦕ',
    latin: 'ca',
    bgClass: 'bg-emerald-100 hover:bg-emerald-200 border-emerald-300',
    textClass: 'text-emerald-600',
    shadowColor: 'rgba(16, 185, 129, 0.2)',
    contohLatin: 'Caca',
    contohAksara: 'ꦕꦕ',
    contohArti: 'Hitung'
  },
  {
    id: 'ra',
    char: 'ꦫ',
    latin: 'ra',
    bgClass: 'bg-sky-100 hover:bg-sky-200 border-sky-300',
    textClass: 'text-sky-600',
    shadowColor: 'rgba(14, 165, 233, 0.2)',
    contohLatin: 'Rana',
    contohAksara: 'ꦫꦤ',
    contohArti: 'Ke Sana'
  },
  {
    id: 'ka',
    char: 'ꦏ',
    latin: 'ka',
    bgClass: 'bg-orange-100 hover:bg-orange-200 border-orange-300',
    textClass: 'text-orange-600',
    shadowColor: 'rgba(249, 115, 22, 0.2)',
    contohLatin: 'Kaka',
    contohAksara: 'ꦏꦏ',
    contohArti: 'Abang'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    char: 'ꦲ',
    correctAnswer: 'Ha',
    options: ['Ha', 'Na', 'Ca', 'Ra'],
    hint: 'Aksara pertama dalam sistem Hanacaraka, melambangkan asal mula kehidupan.',
    fact: 'Materi ini adalah pondasi utama dalam memahami aksara Javanese.'
  },
  {
    id: 'q2',
    char: 'ꦤ',
    correctAnswer: 'Na',
    options: ['Ha', 'Na', 'Ca', 'Ka'],
    hint: 'Aksara kedua, bentuknya mirip lengkungan berpasangan dengan kaki lurus di tengah.',
    fact: 'Aksara "Na" sering digunakan dalam kata penunjuk benda atau nama orang.'
  },
  {
    id: 'q3',
    char: 'ꦕ',
    correctAnswer: 'Ca',
    options: ['Ra', 'Na', 'Ca', 'Ka'],
    hint: 'Aksara ketiga, memiliki lekukan khas di bagian atas.',
    fact: 'Kata "Caca" berarti menghitung dalam bahasa Jawa kuno.'
  },
  {
    id: 'q4',
    char: 'ꦫ',
    correctAnswer: 'Ra',
    options: ['Ha', 'Ra', 'Ca', 'Na'],
    hint: 'Aksara dengan dua lengkungan vertikal sejajar lurus tanpa hambatan.',
    fact: 'Aksara "Ra" menghasilkan bunyi getar bersemangat.'
  },
  {
    id: 'q5',
    char: 'ꦏ',
    correctAnswer: 'Ka',
    options: ['Ra', 'Na', 'Ca', 'Ka'],
    hint: 'Aksara kelima, bentuknya mirip gabungan lekuk runcing di sisi kanan.',
    fact: 'Kata "Kaka" merupakan sebutan hormat untuk abang laki-laki.'
  }
];

export const FAQ_LIST: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Bagaimana cara mengganti kata sandi?',
    answer: 'Buka profil Anda, lalu klik ikon "Settings" (Pengaturan). Di sana Anda akan menemukan opsi keamanan untuk memperbarui kredensial serta mengganti kata sandi lama Anda.'
  },
  {
    id: 'faq2',
    question: 'Mengapa gambar yang saya unggah gagal terbaca?',
    answer: 'Pastikan gambar yang diunggah memiliki kontras yang cukup, tulisan tegak lurus di atas kertas putih polos, pencahayaan terang benderang tanpa bayangan tebal, dan resolusi kamera yang tajam agar AI dapat mendeteksi guratan aksara secara akurat.'
  },
  {
    id: 'faq3',
    question: 'Apakah aplikasi ini bisa digunakan tanpa internet?',
    answer: 'Ya! Fitur pembelajaran materi dasar, simulasi remote kuis, serta glosarium aksara dapat diakses secara lokal (offline) agar menghemat kuota dan mempermudah pemakaian di daerah terpencil.'
  }
];

export const GUIDE_STEPS: GuideStep[] = [
  {
    step: 1,
    title: 'Login Akun',
    description: 'Masuk menggunakan akun Guru atau Siswa untuk mulai mengakses dashboard pembelajaran interaktif beserta history evaluasi.',
    icon: 'login'
  },
  {
    step: 2,
    title: 'Buka Materi',
    description: 'Pilih menu "Materi" untuk mempelajari 5 aksara dasar pertama secara mendalam lewat animasi bentuk dan bunyi lafal pelafalan.',
    icon: 'menu_book'
  },
  {
    step: 3,
    title: 'Latihan Kuis',
    description: 'Selesaikan kuis interaktif dengan memilih jawaban menggunakan simulator navigasi remote TV yang asyik dan menantang.',
    icon: 'quiz'
  },
  {
    step: 4,
    title: 'Input Kunci',
    description: 'Masukkan nama siswa, kelas, dan kunci jawaban teks latin yang akan dicocokkan sebagai acuan koreksi otomatis.',
    icon: 'vpn_key'
  },
  {
    step: 5,
    title: 'Upload Gambar',
    description: 'Ambil foto lembar jawaban tulisan aksara tangan siswa, lalu seret atau pilih file untuk diunggah langsung ke platform.',
    icon: 'cloud_upload'
  },
  {
    step: 6,
    title: 'Simpan & Evaluasi',
    description: 'Sistem AI menganalisis kecocokan tulisan, mendeteksi kelonggaran lekuk, memberi saran korektif halaman, lalu mengarsipkan nilai ke tab History.',
    icon: 'save'
  }
];
