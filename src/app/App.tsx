import { useState, useEffect } from 'react';
import { GraduationCap, Code, Users, Award, BookOpen, ChevronRight, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import posterEcoscope from '../imports/Poster_fix_(1)_(1).png';
import posterCobainYuk from '../imports/Biru_dan_Putih_Ilustrasi_Literasi_Digital_Poster_page-0001.jpg';
import posterSapaPmks from '../imports/Poster_Pameran_SAPA_PMKS_(1).png';
import posterPupuk from '../imports/Poster_(3).png';
import posterGuestify from '../imports/Poster_Guestify.png';
import posterHitoong from '../imports/Desain_Poster_page-0001.jpg';
import posterCobainYuk2 from '../imports/Biru_dan_Putih_Ilustrasi_Literasi_Digital_Poster_page-0001_(1).jpg';
import posterTalkUp from '../imports/A3-fix_(1).png';
import posterBelSekolah from '../imports/WhatsApp_Image_2026-05-01_at_18.11.45.jpeg';
import posterKonseling from '../imports/image.png';
import posterLaundry from '../imports/WhatsApp_Image_2026-05-01_at_18.32.41.jpeg';
import posterTravel from '../imports/Green_Blue_Minimalist_Time_to_Travel_Poster_page-0001.jpg';
import bgCoding from '../imports/ChatGPT_Image_1_Mei_2026,_18.04.40.png';

// Student Project Posters
const posters = [
  {
    id: 1,
    image: posterEcoscope,
    title: 'ECOSCOPE Project',
    gradient: 'from-green-400 to-green-600'
  },
  {
    id: 2,
    image: posterCobainYuk,
    title: 'COBAIN YUK - Digital Literacy',
    gradient: 'from-teal-400 to-teal-600'
  },
  {
    id: 3,
    image: posterSapaPmks,
    title: 'SAPA PMKS',
    gradient: 'from-blue-400 to-blue-600'
  },
  {
    id: 4,
    image: posterPupuk,
    title: 'Pupuk Nusantara',
    gradient: 'from-green-500 to-green-700'
  },
  {
    id: 5,
    image: posterGuestify,
    title: 'GUESTIFY',
    gradient: 'from-blue-500 to-blue-700'
  },
  {
    id: 6,
    image: posterHitoong,
    title: 'HITOONG - Kas Digital',
    gradient: 'from-cyan-400 to-cyan-600'
  },
  {
    id: 7,
    image: posterCobainYuk2,
    title: 'COBAIN YUK - Layanan Desa',
    gradient: 'from-teal-500 to-teal-700'
  },
  {
    id: 8,
    image: posterTalkUp,
    title: 'TALK UP - Mental Health',
    gradient: 'from-pink-400 to-pink-600'
  },
  {
    id: 9,
    image: posterBelSekolah,
    title: 'Bel Sekolah Pintar',
    gradient: 'from-purple-400 to-purple-600'
  },
  {
    id: 10,
    image: posterKonseling,
    title: 'Website Konseling SMKN 1',
    gradient: 'from-indigo-400 to-indigo-600'
  },
  {
    id: 11,
    image: posterLaundry,
    title: 'Laundry Bu Yanti',
    gradient: 'from-blue-400 to-blue-600'
  },
  {
    id: 12,
    image: posterTravel,
    title: 'Sri Rejeki Holiday',
    gradient: 'from-yellow-400 to-yellow-600'
  }
];

// Quiz Questions
const quizQuestions = [
  {
    id: 1,
    question: "Kamu paling excited kalau lagi…",
    options: [
      { label: "A. Bikin aplikasi / utak-atik teknologi 💻", value: "A" },
      { label: "B. Desain sesuatu biar keliatan keren 🎨", value: "B" },
      { label: "C. Ngitung, analisis, atau baca data 📊", value: "C" },
      { label: "D. Ngatur strategi atau bisnis 💼", value: "D" }
    ]
  },
  {
    id: 2,
    question: "Kamu paling tertarik sama…",
    options: [
      { label: "A. Teknologi & aplikasi 💻", value: "A" },
      { label: "B. Desain & kreativitas 🎨", value: "B" },
      { label: "C. Bisnis & manajemen 💼", value: "C" },
      { label: "D. Sains & eksperimen 🔬", value: "D" }
    ]
  },
  {
    id: 3,
    question: "Kalau dikasih tugas kelompok, kamu biasanya…",
    options: [
      { label: "A. Ngerjain bagian teknis", value: "A" },
      { label: "B. Bikin tampilan / presentasi", value: "B" },
      { label: "C. Ngolah data & laporan", value: "C" },
      { label: "D. Ngatur tim & alur kerja", value: "D" }
    ]
  },
  {
    id: 4,
    question: "Aktivitas yang paling kamu nikmati…",
    options: [
      { label: "A. Ngoding / bikin sistem", value: "A" },
      { label: "B. Desain visual / produk", value: "B" },
      { label: "C. Analisis data / hitung", value: "C" },
      { label: "D. Ngatur proses / organisasi", value: "D" }
    ]
  },
  {
    id: 5,
    question: "Kamu lebih tertarik nonton konten…",
    options: [
      { label: "A. Teknologi / coding / AI 🤖", value: "A" },
      { label: "B. Desain / branding / kreatif 🎨", value: "B" },
      { label: "C. Edukasi / data / fakta 📊", value: "C" },
      { label: "D. Bisnis / startup / marketing 💰", value: "D" }
    ]
  },
  {
    id: 6,
    question: "Kalau ada masalah, kamu tipe yang…",
    options: [
      { label: "A. Cari solusi logis & sistematis 🧠", value: "A" },
      { label: "B. Cari ide kreatif ✨", value: "B" },
      { label: "C. Analisis dulu sebelum ambil keputusan 📈", value: "C" },
      { label: "D. Diskusi & cari jalan tengah 🤝", value: "D" }
    ]
  },
  {
    id: 7,
    question: "Kamu lebih suka belajar…",
    options: [
      { label: "A. Teknologi digital & software", value: "A" },
      { label: "B. Desain & visual", value: "B" },
      { label: "C. Data & statistik", value: "C" },
      { label: "D. Sistem industri & manajemen", value: "D" }
    ]
  },
  {
    id: 8,
    question: "Kamu lebih suka kerja yang…",
    options: [
      { label: "A. Bikin sistem / aplikasi", value: "A" },
      { label: "B. Desain produk / visual", value: "B" },
      { label: "C. Analisis & riset", value: "C" },
      { label: "D. Mengelola proses / operasional", value: "D" }
    ]
  },
  {
    id: 9,
    question: "Project impian kamu…",
    options: [
      { label: "A. Bikin aplikasi / startup 🚀", value: "A" },
      { label: "B. Bikin brand / desain produk 🎨", value: "B" },
      { label: "C. Analisis tren / data bisnis 📊", value: "C" },
      { label: "D. Optimasi sistem kerja / logistik", value: "D" }
    ]
  },
  {
    id: 10,
    question: "Kamu tertarik sama dunia…",
    options: [
      { label: "A. Software & teknologi 💻", value: "A" },
      { label: "B. Seni & visual 🎭", value: "B" },
      { label: "C. Data & penelitian 🔍", value: "C" },
      { label: "D. Industri & manajemen ⚙️", value: "D" }
    ]
  },
  {
    id: 11,
    question: "Kamu tipe orang yang…",
    options: [
      { label: "A. Suka logika & coding", value: "A" },
      { label: "B. Kreatif & imajinatif", value: "B" },
      { label: "C. Teliti & analitis", value: "C" },
      { label: "D. Terorganisir & sistematis", value: "D" }
    ]
  },
  {
    id: 12,
    question: "Pilih aktivitas yang paling kamu suka:",
    options: [
      { label: "A. Ngoding / belajar teknologi", value: "A" },
      { label: "B. Menggambar / desain", value: "B" },
      { label: "C. Mengolah data / eksperimen", value: "C" },
      { label: "D. Mengatur kegiatan / event", value: "D" }
    ]
  },
  {
    id: 13,
    question: "Kamu tertarik dengan…",
    options: [
      { label: "A. Jaringan & komunikasi 📡", value: "A" },
      { label: "B. Kesehatan & teknologi medis 🏥", value: "B" },
      { label: "C. Produksi & distribusi barang 📦", value: "C" },
      { label: "D. Makanan & pangan 🍜", value: "D" }
    ]
  },
  {
    id: 14,
    question: "Kalau disuruh pilih bidang spesifik:",
    options: [
      { label: "A. Jaringan & komunikasi 📡", value: "A" },
      { label: "B. Kesehatan & alat medis 🏥", value: "B" },
      { label: "C. Distribusi barang & supply chain 📦", value: "C" },
      { label: "D. Makanan & inovasi pangan 🍜", value: "D" }
    ]
  },
  {
    id: 15,
    question: "Kamu lebih suka hasil kerja yang…",
    options: [
      { label: "A. Aplikasi atau sistem berjalan", value: "A" },
      { label: "B. Desain menarik & estetik", value: "B" },
      { label: "C. Insight dari data", value: "C" },
      { label: "D. Proses yang efisien", value: "D" }
    ]
  },
  {
    id: 16,
    question: "Kamu orang yang…",
    options: [
      { label: "A. Suka logika & problem solving", value: "A" },
      { label: "B. Kreatif & ekspresif", value: "B" },
      { label: "C. Teliti & analitis", value: "C" },
      { label: "D. Terstruktur & terorganisir", value: "D" }
    ]
  },
  {
    id: 17,
    question: "Kalau disuruh pilih karier…",
    options: [
      { label: "A. Software Developer 💻", value: "A" },
      { label: "B. Designer 🎨", value: "B" },
      { label: "C. Data Analyst 📊", value: "C" },
      { label: "D. Engineer / Manager 🔧", value: "D" }
    ]
  }
];

// Scoring logic
const calculateScores = (answers: string[]) => {
  const scores: Record<string, number> = {
    'Rekayasa Perangkat Lunak': 0,
    'Informatika': 0,
    'Sistem Informasi': 0,
    'Sains Data': 0,
    'Desain Komunikasi Visual': 0,
    'Desain Produk': 0,
    'Bisnis Digital': 0,
    'Teknik Industri': 0,
    'Teknik Logistik': 0,
    'Teknik Elektro': 0,
    'Teknik Biomedis': 0,
    'Teknik Telekomunikasi': 0,
    'D3 Teknik Telekomunikasi': 0,
    'Teknologi Pangan': 0
  };

  answers.forEach((answer, index) => {
    if (index === 12 || index === 13) {
      // Soal nomor 13 & 14 (index 12 & 13) - special handling untuk bidang spesifik
      if (answer === 'A') scores['Teknik Telekomunikasi'] += 3;
      if (answer === 'B') scores['Teknik Biomedis'] += 3;
      if (answer === 'C') scores['Teknik Logistik'] += 3;
      if (answer === 'D') scores['Teknologi Pangan'] += 3;
    } else {
      // Regular scoring
      if (answer === 'A') {
        // Tech
        scores['Rekayasa Perangkat Lunak'] += 2;
        scores['Informatika'] += 2;
        scores['Sistem Informasi'] += 1;
        scores['Teknik Telekomunikasi'] += 1;
        scores['D3 Teknik Telekomunikasi'] += 1;
        scores['Teknik Elektro'] += 1;
      }
      if (answer === 'B') {
        // Creative
        scores['Desain Komunikasi Visual'] += 2;
        scores['Desain Produk'] += 2;
        scores['Bisnis Digital'] += 1;
      }
      if (answer === 'C') {
        // Data & Research
        scores['Sains Data'] += 2;
        scores['Sistem Informasi'] += 1;
        scores['Teknologi Pangan'] += 1;
        scores['Teknik Biomedis'] += 1;
      }
      if (answer === 'D') {
        // Management & System
        scores['Teknik Industri'] += 2;
        scores['Teknik Logistik'] += 2;
        scores['Bisnis Digital'] += 1;
        scores['Sistem Informasi'] += 1;
      }
    }
  });

  return scores;
};

const getTopProdi = (scores: Record<string, number>) => {
  const sorted = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .map(([name, score]) => ({ name, score }));
  return sorted;
};

function PosterContent({ poster, large = false }: { poster: typeof posters[0]; large?: boolean }) {
  return (
    <div className={`rounded-xl overflow-hidden ${large ? 'aspect-[297/420]' : 'aspect-[297/420]'}`}>
      {poster.image ? (
        <img
          src={poster.image}
          alt={poster.title}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className={`bg-gradient-to-br ${poster.gradient} flex flex-col items-center justify-center h-full text-white p-8`}>
          {poster.icon}
          <h3 className={`${large ? 'text-3xl' : 'text-2xl'} font-bold text-center mt-4`}>
            {poster.title}
          </h3>
          <div className="w-16 h-1 bg-white mt-4 mb-2"></div>
          <p className={`${large ? 'text-base' : 'text-sm'} text-center`}>
            REKAYASA<br />PERANGKAT LUNAK
          </p>
        </div>
      )}
    </div>
  );
}

function QuizComponent({ onNavigateToQuiz }: { onNavigateToQuiz: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col justify-center h-full"
    >
      <div className="mb-6">
        <h2 className="text-5xl font-bold text-sky-900 mb-3">
          Temukan Prodi<br />Impianmu!
        </h2>
        <p className="text-xl text-sky-700 mb-4">
          Quiz Personality Prodi
        </p>
        <div className="w-24 h-1.5 bg-sky-600 rounded-full"></div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-md border border-sky-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl">📝</span>
            </div>
            <div>
              <h3 className="font-bold text-sky-900">Jawab Pertanyaan</h3>
              <p className="text-sm text-sky-600">17 pertanyaan singkat tentang minat & bakatmu</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-md border border-sky-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl">🎯</span>
            </div>
            <div>
              <h3 className="font-bold text-sky-900">Rekomendasi</h3>
              <p className="text-sm text-sky-600">Dapatkan 3 prodi terbaik yang sesuai denganmu</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-xl p-4 shadow-md border border-sky-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl">💻</span>
            </div>
            <div>
              <h3 className="font-bold text-sky-900">Cocok untuk RPL?</h3>
              <p className="text-sm text-sky-700">Cari tahu apakah kamu calon developer handal!</p>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onNavigateToQuiz}
        className="bg-sky-600 text-white px-8 py-3.5 rounded-xl font-bold text-lg hover:bg-sky-700 transition shadow-lg flex items-center justify-center gap-2 w-full"
      >
        <span>Mulai Quiz Sekarang</span>
        <ChevronRight className="w-5 h-5" />
      </button>
    </motion.div>
  );
}

function QuizQuestionsPage({ onBackToHome }: { onBackToHome: () => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleAnswer = (value: string) => {
    setSelectedOption(value);
    setTimeout(() => {
      const newAnswers = [...answers, value];
      setAnswers(newAnswers);
      setSelectedOption(null);

      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResult(true);
        const scores = calculateScores(newAnswers);
        const topProdi = getTopProdi(scores);
        if (topProdi[0].name === 'Rekayasa Perangkat Lunak') {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
          setTimeout(() => {
            confetti({
              particleCount: 100,
              spread: 100,
              origin: { y: 0.6 }
            });
          }, 250);
        }
      }
    }, 300);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setSelectedOption(null);
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  if (showResult) {
    const scores = calculateScores(answers);
    const topProdi = getTopProdi(scores);
    const isRPL = topProdi[0].name === 'Rekayasa Perangkat Lunak';

    return (
      <div
        className="h-screen flex items-center justify-center p-6"
        style={{
          backgroundImage: `url(${bgCoding})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#f0f9ff'
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-4xl relative z-10"
        >
          {isRPL ? (
            <div className="bg-gradient-to-br from-sky-500 to-sky-700 rounded-2xl p-6 text-white shadow-2xl">
              <div className="text-center mb-4">
                <div className="text-5xl mb-2">🎉</div>
                <h2 className="text-4xl font-bold mb-2">SELAMAT!!!</h2>
                <div className="text-4xl mb-2">💻</div>
                <h3 className="text-2xl font-bold">KAMU COCOK JADI ANAK RPL!!!</h3>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center mb-4">
                <p className="text-base font-semibold mb-2">🚀 Kamu punya pola pikir logis & problem solving kuat!</p>
                <p className="text-sm">Siap jadi developer masa depan 😎</p>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
                  <div className="text-3xl mb-1">🚀</div>
                  <p className="font-bold text-base mb-1">Software Developer</p>
                  <p className="text-xs">Skill set yang pas!</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
                  <div className="text-3xl mb-1">💪</div>
                  <p className="font-bold text-base mb-1">Logika Kuat</p>
                  <p className="text-xs">Cara berpikir sistematis</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
                  <div className="text-3xl mb-1">🎯</div>
                  <p className="font-bold text-base mb-1">Tech Enthusiast</p>
                  <p className="text-xs">Passion di teknologi</p>
                </div>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center mb-4">
                <p className="text-base font-semibold">👉 Tunjukin hasilmu ke kakak stand RPL 👀</p>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleRestart}
                  className="bg-white text-sky-700 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-sky-50 transition shadow-lg flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Coba Lagi
                </button>
                <button
                  onClick={onBackToHome}
                  className="bg-sky-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-sky-800 transition shadow-lg"
                >
                  Kembali ke Home
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-6 shadow-2xl border-2 border-sky-200">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">😄</div>
                <h2 className="text-2xl font-bold text-sky-900 mb-1">HASIL TES KAMU</h2>
                <p className="text-sm text-sky-600">Kamu punya potensi besar!</p>
              </div>

              <div className="mb-4">
                {/* Top Match - Card Besar di Atas */}
                <div className="bg-gradient-to-br from-sky-100 to-sky-50 rounded-xl p-4 border-2 border-sky-400 text-center mb-3 shadow-lg">
                  <div className="text-4xl mb-2">🏆</div>
                  <p className="text-xs text-sky-600 mb-1 font-semibold">PRODI TERBAIK UNTUKMU</p>
                  <p className="font-bold text-sky-900 text-xl mb-2">{topProdi[0].name}</p>
                  <div className="bg-white/60 rounded-lg p-2">
                    <p className="text-xs text-sky-700">Kepribadian dan minatmu sangat sesuai dengan prodi ini!</p>
                  </div>
                </div>

                {/* Alternatif 2 & 3 - Side by Side */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-sky-50 rounded-xl p-3 border border-sky-200 text-center">
                    <div className="text-2xl mb-1">🥈</div>
                    <p className="text-xs text-sky-600 mb-1 font-semibold">Alternatif #2</p>
                    <p className="font-bold text-sky-800 text-sm">{topProdi[1].name}</p>
                  </div>
                  <div className="bg-sky-50 rounded-xl p-3 border border-sky-200 text-center">
                    <div className="text-2xl mb-1">🥉</div>
                    <p className="text-xs text-sky-600 mb-1 font-semibold">Alternatif #3</p>
                    <p className="font-bold text-sky-800 text-sm">{topProdi[2].name}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-sky-50 rounded-xl p-3 border border-sky-200">
                  <p className="font-bold text-sky-900 mb-1 text-sm">✨ Kenapa cocok?</p>
                  <ul className="space-y-0.5 text-xs text-sky-700">
                    <li>• Minat sesuai</li>
                    <li>• Cara berpikir cocok</li>
                    <li>• Potensi berkembang 🚀</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-sky-100 to-sky-50 rounded-xl p-3 border border-sky-300">
                  <p className="font-bold text-sky-900 mb-1 text-sm">💻 Tapi...</p>
                  <p className="text-xs font-bold text-sky-800 mb-1">RPL JUGA MASIH BISA BUAT KAMU!</p>
                  <p className="text-xs text-sky-700">🔥 Banyak anak RPL mulai dari nol!</p>
                </div>
              </div>

              <div className="text-center mb-3">
                <p className="text-sm text-sky-700 font-semibold">👉 Tunjukin hasilmu ke kakak stand RPL 👀</p>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleRestart}
                  className="bg-sky-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-sky-700 transition shadow-lg flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Coba Lagi
                </button>
                <button
                  onClick={onBackToHome}
                  className="bg-white text-sky-600 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-sky-50 transition shadow-lg border-2 border-sky-600"
                >
                  Kembali ke Home
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  if (showResult) {
    const scores = calculateScores(answers);
    const topProdi = getTopProdi(scores);
    const isRPL = topProdi[0].name === 'Rekayasa Perangkat Lunak';

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col justify-center h-full"
      >
        {isRPL ? (
          <div className="bg-gradient-to-br from-sky-500 to-sky-700 rounded-2xl p-8 text-white text-center shadow-2xl">
            <div className="text-7xl mb-4">🎊</div>
            <h2 className="text-5xl font-bold mb-4">SELAMAT!!!</h2>
            <div className="text-6xl mb-4">💻</div>
            <h3 className="text-3xl font-bold mb-6">KAMU COCOK JADI ANAK RPL!!!</h3>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 mb-6">
              <p className="text-xl mb-4">Kamu punya skill set yang pas banget buat jadi Software Developer! 🚀</p>
              <p className="text-lg">Tunjukin hasilmu ke kakak stand RPL 👀</p>
            </div>
            <button
              onClick={handleRestart}
              className="bg-white text-sky-700 px-8 py-3 rounded-xl font-bold text-lg hover:bg-sky-50 transition shadow-lg flex items-center gap-2 mx-auto"
            >
              <RotateCcw className="w-5 h-5" />
              Coba Lagi
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 shadow-2xl border-2 border-sky-200">
            <div className="text-6xl mb-4 text-center">😄</div>
            <h2 className="text-3xl font-bold text-sky-900 mb-4 text-center">HASIL TES KAMU...</h2>
            <div className="bg-sky-50 rounded-xl p-6 mb-6 border border-sky-200">
              <p className="text-xl text-sky-900 mb-3">✨ Kamu punya potensi di:</p>
              <h3 className="text-2xl font-bold text-sky-700 mb-4">👉 {topProdi[0].name}</h3>
              <p className="text-sky-700 mb-2">Karena kamu:</p>
              <ul className="space-y-1 text-sky-700">
                <li>• Punya minat yang sesuai</li>
                <li>• Cara berpikir yang cocok</li>
                <li>• Potensi berkembang di bidang ini 🚀</li>
              </ul>
            </div>
            <div className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-xl p-6 mb-4 border border-sky-200">
              <p className="text-xl font-bold text-sky-900 mb-3">💻 Tapi...</p>
              <p className="text-lg font-bold text-sky-800 mb-3">KAMU TETAP BISA MASUK RPL!</p>
              <p className="text-sky-700 mb-2">Walaupun bukan hasil utama, kamu tetap bisa:</p>
              <ul className="space-y-1 text-sky-700">
                <li>• Belajar coding dari nol 👶</li>
                <li>• Jadi developer handal 💪</li>
                <li>• Masuk dunia IT 🚀</li>
              </ul>
              <p className="text-sky-800 font-bold mt-3">🔥 Banyak anak RPL awalnya juga belum bisa ngoding!</p>
            </div>
            <div className="text-center mb-4">
              <p className="text-sm text-sky-600 mb-2">🥈 Alternatif lain:</p>
              <div className="flex gap-2 justify-center">
                {topProdi.slice(1, 3).map((prodi, idx) => (
                  <span key={idx} className="bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-sm">
                    {prodi.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <p className="text-sky-700 mb-4">👉 Tunjukin hasilmu ke kakak stand RPL 👀</p>
              <button
                onClick={handleRestart}
                className="bg-sky-600 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-sky-700 transition shadow-lg flex items-center gap-2 mx-auto"
              >
                <RotateCcw className="w-5 h-5" />
                Coba Lagi
              </button>
            </div>
          </div>
        )}
      </motion.div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div
      className="h-screen flex items-center justify-center p-6"
      style={{
        backgroundImage: `url(${bgCoding})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundColor: '#f0f9ff'
      }}
    >
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full max-w-2xl relative z-10"
      >
        <div className="bg-white rounded-2xl p-6 shadow-2xl border-2 border-sky-200">
          <div className="mb-5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-sky-700">Pertanyaan {currentQuestion + 1}/{quizQuestions.length}</span>
              <span className="text-sm font-semibold text-sky-700">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-sky-100 rounded-full h-2.5">
              <motion.div
                className="bg-sky-600 h-2.5 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          <h3 className="text-xl font-bold text-sky-900 mb-5">{question.question}</h3>

          <div className="space-y-2.5">
            {question.options.map((option) => (
              <motion.button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className={`w-full text-left p-3.5 rounded-xl border-2 transition font-semibold text-base ${
                  selectedOption === option.value
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-sky-50 text-sky-900 border-sky-200 hover:border-sky-400 hover:bg-sky-100'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {option.label}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'quiz'>('home');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % posters.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleNavigateToQuiz = () => {
    setCurrentPage('quiz');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  if (currentPage === 'quiz') {
    return <QuizQuestionsPage onBackToHome={handleBackToHome} />;
  }

  const currentPoster = posters[currentIndex];
  const nextIndex = (currentIndex + 1) % posters.length;
  const prevIndex = (currentIndex - 1 + posters.length) % posters.length;

  return (
    <div
      className="h-screen flex items-center justify-center p-6 overflow-hidden"
      style={{
        backgroundImage: `url(${bgCoding})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundColor: '#f0f9ff'
      }}
    >
      <div className="w-[1500px] flex gap-8 items-center relative z-10">
        {/* Left Side - 3D Carousel Poster Cards */}
        <div className="w-[600px] relative flex-shrink-0" style={{ perspective: '1400px' }}>
          <div className="relative h-[650px] flex items-center justify-center overflow-visible">
            {/* Previous Card (Left) */}
            <motion.div
              key={`prev-${prevIndex}`}
              className="absolute"
              initial={{ rotateY: -30, x: -160, z: -200, opacity: 0.3 }}
              animate={{ rotateY: -30, x: -160, z: -200, opacity: 0.3 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-sky-200 w-[320px]">
                <PosterContent poster={posters[prevIndex]} />
              </div>
            </motion.div>

            {/* Current Card (Center) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`current-${currentIndex}`}
                className="absolute z-10"
                initial={{ rotateY: 90, opacity: 0, scale: 0.8 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1, z: 0 }}
                exit={{ rotateY: -90, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8, type: 'spring' }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-sky-200 w-[420px]">
                  <PosterContent poster={currentPoster} large />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Next Card (Right) */}
            <motion.div
              key={`next-${nextIndex}`}
              className="absolute"
              initial={{ rotateY: 30, x: 160, z: -200, opacity: 0.3 }}
              animate={{ rotateY: 30, x: 160, z: -200, opacity: 0.3 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-sky-200 w-[320px]">
                <PosterContent poster={posters[nextIndex]} />
              </div>
            </motion.div>
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-4">
            {posters.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition ${
                  index === currentIndex ? 'bg-sky-600 w-7' : 'bg-sky-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Side - Quiz Component */}
        <div className="flex-1 min-w-0">
          <QuizComponent onNavigateToQuiz={handleNavigateToQuiz} />
        </div>
      </div>
    </div>
  );
}