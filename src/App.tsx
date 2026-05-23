import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  History, 
  ClipboardCheck, 
  Home, 
  LogOut, 
  User as UserIcon, 
  Download, 
  Search, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Volume2, 
  Lightbulb, 
  Upload, 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  Printer, 
  ArrowRight, 
  Sparkles,
  Play,
  Settings,
  Bell,
  Check,
  AlertCircle,
  Mail,
  Lock,
  MessageCircle,
  ExternalLink,
  Info,
  Smartphone
} from 'lucide-react';
import { ViewType, User, CorrectionHistoryItem, LessonItem, QuizQuestion, FAQItem, GuideStep } from './types';
import { INITIAL_HISTORY, LESSONS, QUIZ_QUESTIONS, FAQ_LIST, GUIDE_STEPS } from './data';
import { GununganLogo } from './components/GununganLogo';

// Sederhana Latin to Aksara Jawa Transliterator
const convertToAksara = (latin: string): string => {
  let text = latin.toLowerCase().trim();
  const mapping: { [key: string]: string } = {
    'sego pecel': 'ꦱꦼꦒꦺꦴꦥꦼꦕꦺꦭ꧀',
    'hana': 'ꦲꦤ',
    'nata': 'ꦤꦠ',
    'caca': 'ꦕꦕ',
    'rana': 'ꦫꦤ',
    'kaka': 'ꦏꦏ',
    'aksara': 'ꦲꦏ꧀ꦱꦫ'
  };

  if (mapping[text]) {
    return mapping[text];
  }

  // Iterative conversion
  const syllables = [
    { r: 'sego', a: 'ꦱꦼꦒꦺꦴ' },
    { r: 'pecel', a: 'ꦥꦼꦕꦺꦭ꧀' },
    { r: 'dhana', a: 'ꦝꦤ' },
    { r: 'nyata', a: 'ꦚ  ꦠ' },
    { r: 'dha', a: 'ꦝ' },
    { r: 'nya', a: 'ꦚ' },
    { r: 'tha', a: 'ꦛ' },
    { r: 'nga', a: 'ꦔ' },
    { r: 'ha', a: 'ꦲ' },
    { r: 'na', a: 'ꦤ' },
    { r: 'ca', a: 'ꦕ' },
    { r: 'ra', a: 'ꦫ' },
    { r: 'ka', a: 'ꦏ' },
    { r: 'da', a: 'ꦢ' },
    { r: 'ta', a: 'ꦠ' },
    { r: 'sa', a: 'ꦱ' },
    { r: 'wa', a: 'ꦮ' },
    { r: 'la', a: 'ꦭ' },
    { r: 'pa', a: 'ꦥ' },
    { r: 'ja', a: 'ꦗ' },
    { r: 'ya', a: 'ya' },
    { r: 'ma', a: 'back' },
    { r: 'ga', a: 'ꦒ' },
    { r: 'ba', a: 'ꦧ' },
    { r: 'p', a: 'ꦥ꧀' },
    { r: 'l', a: 'ꦭ꧀' },
    { r: 'r', a: 'ꦫ꧀' },
    { r: 'h', a: 'ꦃ' },
    { r: 'n', a: 'ꦤ꧀' },
    { r: 's', a: 'ꦱ꧀' }
  ];

  let temp = text;
  syllables.forEach(s => {
    temp = temp.replace(new RegExp(s.r, 'g'), s.a);
  });
  return temp;
};

// Custom Confetti Element Interface
interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  delay: number;
}

export default function App() {
  // Navigation & User State
  const [currentView, setCurrentView] = useState<ViewType>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persistence State
  const [historyList, setHistoryList] = useState<CorrectionHistoryItem[]>(() => {
    const saved = localStorage.getItem('aksara_history');
    return saved ? JSON.parse(saved) : INITIAL_HISTORY;
  });

  useEffect(() => {
    localStorage.setItem('aksara_history', JSON.stringify(historyList));
  }, [historyList]);

  // General App State
  const [points, setPoints] = useState<number>(() => {
    const saved = localStorage.getItem('aksara_points');
    return saved ? parseInt(saved, 10) : 240;
  });

  useEffect(() => {
    localStorage.setItem('aksara_points', points.toString());
  }, [points]);

  // Login Form State
  const [emailInput, setEmailInput] = useState('zulfikar0101@gmai.com');
  const [passwordInput, setPasswordInput] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);

  // Quiz / Latihan State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isOptionCorrect, setIsOptionCorrect] = useState<boolean | null>(null);
  const [quizProgress, setQuizProgress] = useState(8); // Start at 8 out of 10 to match mockup
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [showFact, setShowFact] = useState(false);

  // Materi / Lesson State
  const [materiIndex, setMateriIndex] = useState(0); // currently viewed single card layout reference

  // AI-Koreksi State
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('Kelas 4A');
  const [answerKey, setAnswerKey] = useState('');
  const [generatedAksara, setGeneratedAksara] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFilePreview, setUploadedFilePreview] = useState<string | null>(null);
  const [isKoreksiProcessing, setIsKoreksiProcessing] = useState(false);
  const [koreksiResult, setKoreksiResult] = useState<CorrectionHistoryItem | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // History Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClassFilter, setSelectedClassFilter] = useState('Semua Kelas');
  const [selectedDateFilter, setSelectedDateFilter] = useState('');
  const [selectedHistoryDetail, setSelectedHistoryDetail] = useState<CorrectionHistoryItem | null>(null);

  // Bantuan FAQ State
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq1');

  // Audio Playback Feedback Sound
  const playAudioFeedback = (type: 'correct' | 'wrong' | 'click' | 'text' | 'aksara', textToSpeak?: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (type === 'correct') {
        const msg = new SpeechSynthesisUtterance('Luar Biasa, Jawaban Anda Benar!');
        msg.lang = 'id-ID';
        window.speechSynthesis.speak(msg);
      } else if (type === 'wrong') {
        const msg = new SpeechSynthesisUtterance('Kurang tepat, ayo coba lagi!');
        msg.lang = 'id-ID';
        window.speechSynthesis.speak(msg);
      } else if (type === 'aksara' && textToSpeak) {
        // Speak Javanese latin equivalent
        const msg = new SpeechSynthesisUtterance(textToSpeak);
        msg.lang = 'id-ID';
        msg.rate = 0.8;
        window.speechSynthesis.speak(msg);
      } else if (type === 'text' && textToSpeak) {
        const msg = new SpeechSynthesisUtterance(textToSpeak);
        msg.lang = 'id-ID';
        window.speechSynthesis.speak(msg);
      }
    } else {
      // Audio synth fallbacks
      try {
        const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          if (type === 'correct') {
            osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
            osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
            osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
            osc.start();
            osc.stop(ctx.currentTime + 0.35);
          } else if (type === 'wrong') {
            osc.frequency.setValueAtTime(220, ctx.currentTime); // A3
            osc.frequency.setValueAtTime(196, ctx.currentTime + 0.15); // G3
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
            osc.start();
            osc.stop(ctx.currentTime + 0.4);
          } else {
            osc.frequency.setValueAtTime(440, ctx.currentTime);
            gain.gain.setValueAtTime(0.05, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
            osc.start();
            osc.stop(ctx.currentTime + 0.1);
          }
        }
      } catch (e) {
        // No audio context support
      }
    }
  };

  // Trigger Local Confetti
  const triggerConfetti = () => {
    const pieces: ConfettiPiece[] = [];
    const colors = ['#005da7', '#fe9400', '#006b27', '#e3f2fd', '#ffb874', '#53e16f'];
    for (let i = 0; i < 40; i++) {
      pieces.push({
        id: Math.random(),
        x: Math.random() * 100, // percentage from left
        y: -10 - Math.random() * 20, // start above viewport
        size: 8 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        delay: Math.random() * 1.5
      });
    }
    setConfetti(pieces);
    // Clear after 4 seconds
    setTimeout(() => {
      setConfetti([]);
    }, 4000);
  };

  // Handle Login Action
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setLoginLoading(true);
    playAudioFeedback('click');
    
    // Simulate smart TV authorization transit
    setTimeout(() => {
      const isTeacher = emailInput.includes('guru') || emailInput.includes('ijun') || emailInput.includes('zulfikar');
      const mockUser: User = {
        name: isTeacher ? 'Pak Zulfikar' : 'Siswa Cerdas',
        role: isTeacher ? 'Admin Guru' : 'Siswa',
        avatar: isTeacher 
          ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200' 
          : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        school: 'SDN 01 Nusantara'
      };
      
      setCurrentUser(mockUser);
      setLoginLoading(false);
      setCurrentView('beranda');
      playAudioFeedback('text', `Selamat datang kembali, ${mockUser.name}`);
    }, 1500);
  };

  // Generate Aksara button from Latin input in AI Koreksi
  const handleGenerateAksara = () => {
    playAudioFeedback('click');
    if (!answerKey) {
      setGeneratedAksara('Silakan masukkan kunci latin terlebih dahulu.');
      return;
    }
    const output = convertToAksara(answerKey);
    setGeneratedAksara(output);
  };

  // Select preset sample text in AI Koreksi
  const loadPresetCorrectionSample = (presetType: 'sego' | 'hana') => {
    playAudioFeedback('click');
    if (presetType === 'sego') {
      setStudentName('Bagus Rahardi');
      setStudentClass('Kelas 4A');
      setAnswerKey('Sego Pecel');
      setGeneratedAksara('ꦱꦼꦒꦺꦴꦥꦼꦕꦺꦭ꧀');
      setUploadedFileName('sego_pecel_sample.png');
      setUploadedFilePreview('https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&q=80&w=400');
    } else {
      setStudentName('Ayu Lestari');
      setStudentClass('Kelas 4B');
      setAnswerKey('Hana');
      setGeneratedAksara('ꦲꦤ');
      setUploadedFileName('hana_sample.jpg');
      setUploadedFilePreview('https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=400');
    }
  };

  // Handle file drop & upload simulation
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    playAudioFeedback('click');

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFile(file);
      setUploadedFileName(file.name);
      
      // Create local URL for preview
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedFilePreview(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleManualUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    playAudioFeedback('click');
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setUploadedFileName(file.name);
      
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedFilePreview(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger AI Process for Koreksi
  const handleProcessKoreksi = () => {
    if (!studentName || !answerKey) {
      playAudioFeedback('wrong');
      alert('Mohon isi nama siswa dan kunci jawaban terlebih dahulu!');
      return;
    }
    setIsKoreksiProcessing(true);
    playAudioFeedback('click');

    setTimeout(() => {
      const parsedAksara = convertToAksara(answerKey);
      
      // Dynamically calculate accuracy and generate errors just like a real AI
      const isSegoPecel = answerKey.toLowerCase().includes('sego');
      const score = isSegoPecel ? 92 : Math.floor(80 + Math.random() * 21);
      const isLulus = score >= 75;

      const newCorrectionResult: CorrectionHistoryItem = {
        id: (historyList.length + 1).toString(),
        tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
        namaSiswa: studentName,
        kelas: studentClass,
        materiSoal: `Evaluasi Mandiri: "${answerKey}"`,
        subMateri: 'AI Koreksi Otomatis',
        status: isLulus ? 'Lulus' : 'Remedial',
        skor: score,
        aksaraDetect: parsedAksara,
        latinDetect: answerKey.toLowerCase(),
        akurasi: score,
        analisisError: isSegoPecel 
          ? 'Guratan sandhangan taling tarung pada aksara kedua (go) sedikit berimpit, namun proporsi kaki aksara lainnya sangat akurat.' 
          : 'AI mendeteksi beberapa goresan halus yang terputus di suku kata kedua. Pastikan tinta pulpen cukup tebal.',
        saranPerbaikan: isSegoPecel
          ? 'Apresiasi tinggi untuk hasil kerja rapi Bagus! Teruskan latihan menulis agar keluwesan jari semakin matang.'
          : 'Saran: Mintalah siswa menuliskan kembali aksara tersebut secara tegap lurus tanpa putus di sela baris.',
        kunciLatin: answerKey
      };

      setKoreksiResult(newCorrectionResult);
      setIsKoreksiProcessing(false);
      playAudioFeedback('correct');
      triggerConfetti();
    }, 2000);
  };

  // Save AI Koreksi result into regional history list
  const handleSaveToHistory = () => {
    if (!koreksiResult) return;
    playAudioFeedback('click');
    setHistoryList(prev => [koreksiResult, ...prev]);
    alert(`Berhasil menyimpan data evaluasi ${koreksiResult.namaSiswa} ke tab History!`);
    
    // Clear form
    setStudentName('');
    setAnswerKey('');
    setGeneratedAksara('');
    setUploadedFile(null);
    setUploadedFileName('');
    setUploadedFilePreview(null);
    setKoreksiResult(null);
    
    // Redirect to history screen to see newly listed data
    setCurrentView('history');
  };

  // Quiz Interaction Selection
  const handleQuizChoice = (option: string) => {
    if (selectedOption !== null) return; // Prevent clicking multiple times
    
    setSelectedOption(option);
    const activeQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
    const correct = option === activeQuestion.correctAnswer;
    
    setIsOptionCorrect(correct);
    if (correct) {
      setPoints(prev => prev + 10);
      playAudioFeedback('correct');
      triggerConfetti();
      // Increase progress indicator
      if (quizProgress < 10) {
        setQuizProgress(prev => prev + 1);
      }
    } else {
      playAudioFeedback('wrong');
      // Simple shake via adding temp class
    }
    setShowFact(true);
  };

  // Proceed to next question in quiz
  const handleNextQuizQuestion = () => {
    playAudioFeedback('click');
    setSelectedOption(null);
    setIsOptionCorrect(null);
    setShowFact(false);
    
    // Advance index or loop back
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setCurrentQuestionIndex(0); // restart
      alert('Selamat! Anda telah menyelesaikan seluruh latihan interaktif di modul ini.');
    }
  };

  // Filter history records
  const filteredHistory = historyList.filter(item => {
    const matchesSearch = item.namaSiswa.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.materiSoal.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClassFilter === 'Semua Kelas' || item.kelas === selectedClassFilter;
    return matchesSearch && matchesClass;
  });

  return (
    <div className="min-h-screen font-sans bg-brand-bg text-[#161d1f] relative overflow-x-hidden antialiased">
      
      {/* Dynamic Confetti Overlap */}
      {confetti.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="absolute w-3 h-3 rounded-sm opacity-90 transition-transform"
              style={{
                backgroundColor: piece.color,
                left: `${piece.x}%`,
                top: `${piece.y}px`,
                transform: `rotate(${piece.rotation}deg)`,
                width: `${piece.size}px`,
                height: `${piece.size}px`,
                animation: `fall 3s linear infinite`,
                animationDelay: `${piece.delay}s`
              }}
            />
          ))}
          <style>{`
            @keyframes fall {
              0% { top: -20px; transform: rotate(0deg) translateX(0); }
              50% { transform: rotate(180deg) translateX(20px); }
              100% { top: 100vh; transform: rotate(360deg) translateX(-20px); }
            }
          `}</style>
        </div>
      )}

      {/* BACKGROUND DECORATIVE ITEMS (Cultural assets matching the spec screens) */}
      <div className="absolute top-12 left-12 floating-icon opacity-10 pointer-events-none select-none hidden lg:block w-28 h-28">
        <GununganLogo />
      </div>
      <div className="absolute bottom-12 right-12 floating-icon opacity-15 pointer-events-none select-none hidden lg:block" style={{ animationDelay: '-2s' }}>
        <Star className="w-20 h-20 text-brand-secondary-container fill-brand-secondary-container" />
      </div>
      <div className="absolute top-1/4 right-20 floating-icon opacity-15 pointer-events-none select-none hidden lg:block" style={{ animationDelay: '-4s' }}>
        <BookOpen className="w-16 h-16 text-brand-tertiary" />
      </div>

      {/* ========================================================= */}
      {/* 1. LOGIN SCREEN VIEW */}
      {/* ========================================================= */}
      {currentView === 'login' && (
        <div className="min-h-screen flex items-center justify-center p-6 md:p-12">
          <div className="relative w-full max-w-[1240px] grid grid-cols-1 lg:grid-cols-12 bg-white rounded-xl overflow-hidden login-card border border-brand-surface-container-high transition-all">
            
            {/* Left side: Blue Illustrated Banner */}
            <div className="lg:col-span-5 hidden lg:flex flex-col justify-center items-center p-12 bg-brand-primary text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
              
              <div className="w-full max-w-sm aspect-square bg-[#004883]/30 rounded-3xl p-8 mb-8 z-10 flex flex-col items-center justify-center relative border border-white/20">
                <div className="absolute top-4 left-4 text-white/25">
                  <BookOpen className="w-10 h-10" />
                </div>
                
                {/* Simulated 3D Tablet showing Javanese Script */}
                <div className="bg-brand-bg rounded-2xl w-full h-[85%] p-6 flex flex-col items-center justify-center border-4 border-white shadow-xl rotate-[1deg] hover:rotate-0 transition-all duration-300">
                  <span className="text-brand-primary text-8xl font-bold aksara-shadow select-none mb-1">
                    ꦗꦮ
                  </span>
                  <div className="px-4 py-1.5 bg-brand-secondary-container rounded-full mt-3 shadow-md">
                    <span className="text-white text-sm font-bold tracking-wider">SMART TV</span>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-brand-secondary-container text-white flex items-center justify-center rounded-full shadow-lg floating-icon">
                  <Star className="w-8 h-8 fill-white" />
                </div>
              </div>

              <div className="text-center z-10 max-w-sm">
                <h2 className="text-3xl font-display font-bold mb-4 tracking-tight">Wilujeng Rawuh</h2>
                <p className="text-lg font-body text-[#d3e3ff] opacity-90 leading-relaxed">
                  Mari mencetak generasi unggul yang bangga akan budaya Nusantara melalui teknologi pembelajaran interaktif.
                </p>
              </div>
            </div>

            {/* Right side: Login Interactive Input Controls */}
            <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-center bg-white">
              <header className="mb-10 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                  <div className="w-16 h-20 flex items-center justify-center">
                    <GununganLogo className="w-full h-full animate-pulse-slow" />
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-3.5xl font-display font-bold text-brand-primary tracking-tight leading-none">
                      Aksara Jawa
                    </h1>
                    <p className="text-xs font-display text-brand-secondary font-extrabold uppercase tracking-widest mt-1.5">
                      Smart Learning
                    </p>
                  </div>
                </div>
                <p className="text-base font-body text-brand-outline font-semibold mt-2">
                  Media Pembelajaran Interaktif Aksara Jawa untuk Smart TV
                </p>
              </header>

              <form className="space-y-6" onSubmit={handleLogin}>
                <div className="space-y-2">
                  <label className="block text-md font-display font-semibold text-brand-outline pl-1" htmlFor="email">
                    Alamat Email Guru / Administrator
                  </label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-outline">
                      <Mail className="w-6 h-6" />
                    </span>
                    <input 
                      className="w-full h-16 pl-14 pr-6 bg-brand-surface-low border-2 border-transparent hover:border-brand-surface-container-highest focus:border-brand-primary focus:bg-white rounded-xl font-body text-lg focus:ring-0 outline-none transition-all duration-200"
                      id="email" 
                      placeholder="contoh@sekolah.sch.id" 
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-md font-display font-semibold text-brand-outline pl-1" htmlFor="password">
                    Kata Sandi
                  </label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-outline">
                      <Lock className="w-6 h-6" />
                    </span>
                    <input 
                      className="w-full h-16 pl-14 pr-6 bg-brand-surface-low border-2 border-transparent hover:border-brand-surface-container-highest focus:border-brand-primary focus:bg-white rounded-xl font-body text-lg focus:ring-0 outline-none transition-all duration-200"
                      id="password" 
                      placeholder="Masukkan kata sandi guru" 
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between py-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      className="w-6 h-6 rounded border-brand-outline text-brand-primary focus:ring-brand-primary focus:ring-offset-0 cursor-pointer" 
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span className="text-md font-body text-brand-outline font-medium group-hover:text-brand-primary transition-colors">Ingat Saya</span>
                  </label>
                  <a 
                    className="text-brand-primary font-display font-bold text-md hover:underline underline-offset-4 decoration-2" 
                    href="#lupa"
                    onClick={(e) => { e.preventDefault(); alert("Fitur lupa sandi: Silakan hubungi Administrator Sekolah untuk reset kredensial Anda."); }}
                  >
                    Lupa Sandi?
                  </a>
                </div>

                <button 
                  className="w-full h-16 bg-brand-primary text-white font-display font-bold text-lg rounded-xl border-b-[5px] border-[#004883] shadow-lg hover:brightness-105 hover:scale-[1.01] active:scale-95 active:border-b-0 active:translate-y-1 transition-all duration-150 flex items-center justify-center gap-3 cursor-pointer"
                  type="submit"
                  disabled={loginLoading}
                >
                  {loginLoading ? (
                    <>
                      <RefreshCw className="w-6 h-6 animate-spin" />
                      <span>Memproses Autentikasi...</span>
                    </>
                  ) : (
                    <>
                      <span>Masuk Sekarang</span>
                      <ArrowRight className="w-5 h-5 text-white" />
                    </>
                  )}
                </button>
              </form>

              <footer className="mt-12 pt-6 border-t border-brand-surface-container-highest text-center">
                <p className="text-brand-outline font-body text-md font-medium">
                  Belum memiliki akun institusi sekolah? <a className="text-brand-secondary font-display font-bold hover:underline" href="#daftar" onClick={(e) => { e.preventDefault(); alert("Registrasi sekolah baru dapat diajukan dengan mengirim surat kerja ke kementerian pendidikan atau kontak tim developer."); }}>Daftar Sekolah Baru</a>
                </p>
              </footer>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* APP WORKSPACE HEADER AND LAYOUT BAR (WHEN LOGGED IN) */}
      {/* ========================================================= */}
      {currentView !== 'login' && currentUser && (
        <div className="flex flex-col min-h-screen bg-brand-bg">
          
          {/* TOP BAR NAVIGATION - Sticky Header (Duolingo/Zenius Premium Vibe) */}
          <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-brand-surface-container-highest shadow-[0_4px_20px_rgba(0,145,255,0.04)] z-40 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 h-[76px] flex items-center justify-between gap-4">
              
              {/* BRAND LOGO */}
              <div 
                className="flex items-center gap-3 cursor-pointer group" 
                onClick={() => { playAudioFeedback('click'); setCurrentView('beranda'); setMobileMenuOpen(false); }}
              >
                <div className="w-11 h-14 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <GununganLogo className="w-full h-full" />
                </div>
                <div>
                  <h1 className="text-lg font-display font-bold text-brand-primary leading-none">
                    Aksara Jawa
                  </h1>
                  <p className="text-[10px] font-display text-brand-secondary font-extrabold uppercase tracking-widest mt-1">
                    Smart Learning
                  </p>
                </div>
              </div>

              {/* CENTER NAVIGATION PILLS */}
              <nav className="hidden lg:flex items-center gap-1 bg-brand-surface-low p-1.5 rounded-full border border-brand-surface-container-high shadow-inner">
                {[
                  { id: 'beranda', label: 'Beranda', icon: Home },
                  { id: 'materi', label: 'Materi', icon: BookOpen },
                  { id: 'latihan', label: 'Latihan', icon: Star },
                  { id: 'koreksi', label: 'Koreksi', icon: ClipboardCheck },
                  { id: 'history', label: 'History', icon: History },
                  { id: 'bantuan', label: 'Bantuan', icon: HelpCircle }
                ].map((item) => {
                  const IconComponent = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        playAudioFeedback('click');
                        setCurrentView(item.id as ViewType);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-display font-bold text-sm transition-all duration-200 outline-none cursor-pointer ${
                        isActive 
                          ? 'bg-brand-primary text-white shadow-sm scale-[1.02]' 
                          : 'text-brand-outline hover:text-brand-primary hover:bg-white/60'
                      }`}
                    >
                      <IconComponent className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-brand-outline'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* RIGHT CONTROLS: POINTS & PROFILE */}
              <div className="flex items-center gap-4">
                
                {/* GAMIFICATION POINTS PILL */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/60 px-4 py-2 rounded-full shadow-sm hover:scale-105 transition-transform duration-200">
                  <Star className="w-4 h-4 text-brand-secondary-container fill-brand-secondary-container" />
                  <span className="font-display font-bold text-sm text-[#8c5000]">
                    {points} <span className="text-xs font-semibold text-[#8c5000]/75">Poin</span>
                  </span>
                </div>

                {/* USER PROFILE DROPDOWN */}
                <div className="relative">
                  <button 
                    onClick={() => { playAudioFeedback('click'); setUserMenuOpen(!userMenuOpen); }}
                    className="flex items-center gap-2.5 p-1.5 pr-3 hover:bg-brand-surface-low rounded-full border border-transparent hover:border-brand-surface-container-highest transition-all outline-none"
                  >
                    <img 
                      alt={currentUser.name} 
                      className="w-9 h-9 rounded-full border-2 border-brand-primary object-cover shadow-sm bg-slate-100" 
                      src={currentUser.avatar}
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-left hidden md:block">
                      <p className="font-display font-bold text-xs text-brand-primary leading-tight">{currentUser.name}</p>
                      <span className="font-display text-[9px] font-bold text-brand-outline bg-brand-surface-container px-1.5 py-0.5 rounded uppercase mt-0.5 inline-block">
                        {currentUser.role}
                      </span>
                    </div>
                  </button>

                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)}></div>
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-brand-surface-container-high p-4 z-20 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="flex items-center gap-3 pb-3 mb-3 border-b border-brand-surface-container-high">
                          <img 
                            alt={currentUser.name} 
                            className="w-12 h-12 rounded-full border-2 border-brand-primary object-cover shadow-sm" 
                            src={currentUser.avatar}
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className="font-display font-bold text-sm text-[#161d1f]">{currentUser.name}</p>
                            <p className="font-body text-xs text-brand-outline font-semibold">{currentUser.role} • {currentUser.school || 'SDN 01'}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          <button 
                            onClick={() => { setUserMenuOpen(false); alert("Pengaturan profil dan sandi dapat diubah oleh Administrator Sekolah."); }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm font-display font-medium text-brand-outline hover:text-brand-primary hover:bg-brand-surface-low rounded-lg transition-colors text-left cursor-pointer"
                          >
                            <Settings className="w-4 h-4" />
                            <span>Pengaturan Akun</span>
                          </button>
                          
                          <button 
                            onClick={() => {
                              setUserMenuOpen(false);
                              if(confirm('Apakah Anda yakin ingin keluar dari aplikasi?')) {
                                setCurrentUser(null);
                                setCurrentView('login');
                              }
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm font-display font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left cursor-pointer"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Keluar Akun</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* MOBILE MENU TRIGGER */}
                <button 
                  onClick={() => { playAudioFeedback('click'); setMobileMenuOpen(!mobileMenuOpen); }}
                  className="lg:hidden p-2 text-brand-outline hover:text-brand-primary hover:bg-brand-surface-low rounded-xl cursor-pointer"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                  </svg>
                </button>

              </div>
            </div>

            {/* MOBILE MENU DROPDOWN */}
            {mobileMenuOpen && (
              <div className="lg:hidden absolute top-[76px] left-0 w-full z-30 bg-white/95 backdrop-blur-md border-b border-brand-surface-container-high p-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'beranda', label: 'Beranda', icon: Home },
                    { id: 'materi', label: 'Materi', icon: BookOpen },
                    { id: 'latihan', label: 'Latihan', icon: Star },
                    { id: 'koreksi', label: 'Koreksi', icon: ClipboardCheck },
                    { id: 'history', label: 'History', icon: History },
                    { id: 'bantuan', label: 'Bantuan', icon: HelpCircle }
                  ].map((item) => {
                    const IconComponent = item.icon;
                    const isActive = currentView === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          playAudioFeedback('click');
                          setCurrentView(item.id as ViewType);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center gap-3 p-4 rounded-xl font-display font-bold text-sm transition-all duration-150 cursor-pointer ${
                          isActive 
                            ? 'bg-brand-primary text-white shadow-md' 
                            : 'bg-brand-surface-low text-brand-outline'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </header>

          {/* MAIN CANVAS - Centered, modern web layout */}
          <main className="max-w-7xl mx-auto w-full flex-grow p-6 md:p-10 relative z-10">

            {/* ========================================================= */}
            {/* 2. BERANDA SCREEN VIEW */}
            {/* ========================================================= */}
            {currentView === 'beranda' && (
              <div className="space-y-12">
                
                {/* Header welcoming info bar */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-brand-surface-container-high">
                  <div>
                    <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest bg-brand-secondary-fixed/30 px-3 py-1 rounded-full">
                      SDN 01 Nusantara
                    </span>
                    <h2 className="text-xl md:text-2xl font-display font-bold text-brand-primary mt-2">
                      Selamat Datang di Portal Pembelajaran!
                    </h2>
                  </div>
                  <div className="flex gap-3">
                    <button className="p-3 bg-brand-surface-lowest hover:bg-brand-surface-low rounded-full border border-brand-surface-container-highest shadow-sm transition-transform hover:scale-105 cursor-pointer">
                      <Settings className="w-5 h-5 text-brand-outline" />
                    </button>
                    <button className="p-3 bg-brand-surface-lowest hover:bg-brand-surface-low rounded-full border border-brand-surface-container-highest shadow-sm transition-transform hover:scale-105 relative cursor-pointer">
                      <Bell className="w-5 h-5 text-brand-outline" />
                      <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-brand-secondary-container rounded-full ring-2 ring-white"></div>
                    </button>
                  </div>
                </div>

                {/* Hero section card matching image layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_25px_rgba(0,145,255,0.05)] border border-brand-surface-container-high relative overflow-hidden">
                  
                  {/* Decorative cultural design inside hero container */}
                  <div className="absolute right-0 bottom-0 opacity-5 select-none text-[350px] font-bold text-brand-primary leading-none pointer-events-none translate-x-20 translate-y-20 font-display">
                    ꦗꦮ
                  </div>

                  <div className="lg:col-span-7 space-y-6 z-10">
                    <div className="inline-flex items-center gap-2 bg-brand-tertiary/15 text-brand-tertiary px-4 py-1.5 rounded-full font-display font-bold text-sm">
                      <Sparkles className="w-4 h-4 fill-brand-tertiary" />
                      <span>Edisi Sekolah Dasar</span>
                    </div>
                    
                    <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-primary leading-tight">
                      Belajar Aksara Jawa<br />Jadi Lebih Interaktif
                    </h3>
                    
                    <p className="text-lg font-body text-brand-outline leading-relaxed max-w-xl">
                      Media pembelajaran aksara Jawa berbasis Smart TV khusus tingkat sekolah dasar. Membantu memudahkan guru mendidik, melatih, serta mengevaluasi tulisan tangan siswa secara otomatis dengan bantuan teknologi pintar.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                      <button 
                        onClick={() => { playAudioFeedback('click'); setCurrentView('materi'); }}
                        className="btn-3d btn-3d-secondary h-16 px-10 bg-brand-secondary-container text-white rounded-xl font-display font-bold text-md flex items-center justify-center gap-3 hover:brightness-105 hover:scale-[1.02] active:scale-95 duration-100 transition-all cursor-pointer"
                      >
                        <Play className="w-6 h-6 fill-white text-white" />
                        <span>Mulai Belajar</span>
                      </button>
                      
                      <button 
                        onClick={() => { playAudioFeedback('click'); setCurrentView('koreksi'); }}
                        className="btn-3d btn-3d-primary h-16 px-10 bg-brand-surface-low hover:bg-brand-surface-container-high text-brand-primary border-b-4 border-brand-surface-container-highest rounded-xl font-display font-bold text-md flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 duration-100 transition-all cursor-pointer"
                      >
                        <ClipboardCheck className="w-6 h-6 text-brand-primary" />
                        <span>Koreksi Tulisan SISWA</span>
                      </button>
                    </div>

                    {/* Joined Students Info layout */}
                    <div className="flex items-center gap-6 pt-4">
                      <div className="flex -space-x-3">
                        <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=200" alt="Siswa 1" />
                        <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=200" alt="Siswa 2" />
                        <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1498075702571-ecb018f3752d?auto=format&fit=crop&q=80&w=200" alt="Guru" />
                      </div>
                      <p className="font-display font-semibold text-brand-outline text-md text-slate-700">
                        Lebih dari <span className="text-brand-primary font-bold">1,200+ Guru & Siswa</span> telah bergabung
                      </p>
                    </div>
                  </div>

                  {/* Smart TV Simulator Panel Layout */}
                  <div className="lg:col-span-5 flex justify-center z-10 mt-8 lg:mt-0">
                    <div className="relative w-full max-w-[400px] aspect-[4/3] bg-[#2b3234] rounded-[2.5rem] p-4 shadow-2xl border-8 border-[#161d1f] hover:scale-105 transition-transform duration-300">
                      
                      {/* Interactive TV Inner Display Screen Canvas */}
                      <div className="w-full h-full bg-gradient-to-br from-brand-primary to-brand-primary-container rounded-3xl overflow-hidden relative flex flex-col items-center justify-center p-6 text-center shadow-inner">
                        <div className="absolute top-3 right-4 opacity-30 text-white flex items-center gap-1">
                          <span className="text-[10px] font-mono font-bold">10-FT UI</span>
                          <Star className="w-3.5 h-3.5 fill-white" />
                        </div>

                        <span className="text-white text-8xl font-display font-medium leading-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.2)] select-none">
                          ꦲ
                        </span>
                        
                        <div className="bg-white/15 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 mt-6 shadow-md">
                          <span className="text-white text-md font-display font-bold tracking-widest uppercase">
                            HA (HANA)
                          </span>
                        </div>
                      </div>

                      {/* Remote controller device overlapping UI */}
                      <div className="absolute -bottom-6 -right-6 w-16 h-40 bg-brand-surface-container-highest rounded-2xl shadow-xl border-2 border-brand-outline/20 flex flex-col items-center py-4 gap-3 invisible md:flex">
                        <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 px-3">
                          <div className="w-4 h-4 bg-brand-outline/40 rounded-sm"></div>
                          <div className="w-4 h-4 bg-brand-outline/40 rounded-sm"></div>
                          <div className="w-4 h-4 bg-brand-outline/40 rounded-sm"></div>
                          <div className="w-4 h-4 bg-brand-outline/40 rounded-sm"></div>
                        </div>
                        <div className="w-8 h-8 bg-brand-secondary-container rounded-full mt-auto flex items-center justify-center">
                          <Star className="w-4 h-4 text-white fill-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Feature Bento grid segment */}
                <div className="space-y-6">
                  <h4 className="text-2xl font-display font-bold text-brand-primary tracking-tight text-center lg:text-left">
                    Eksplorasi Pembelajaran
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Bento 1: Materi */}
                    <div 
                      onClick={() => { playAudioFeedback('click'); setCurrentView('materi'); }}
                      className="bg-white rounded-2xl p-8 flex flex-col justify-between shadow-sm border-t-8 border-brand-primary hover:scale-[1.02] active:scale-98 transition-all duration-200 cursor-pointer h-72 group hover:shadow-md"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h5 className="text-xl font-display font-bold text-brand-primary">Materi Interaktif</h5>
                          <p className="text-sm font-body text-slate-500 mt-2">Pelajari dasar carakan hingga mahir lewat simulasi TV visual menarik.</p>
                        </div>
                        <BookOpen className="w-10 h-10 text-brand-primary/20 group-hover:text-brand-primary/40 transition-colors" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold text-slate-600">
                          <span>Progres Pembelajaran Anda</span>
                          <span className="text-brand-primary font-bold">75%</span>
                        </div>
                        <div className="w-full bg-brand-surface-container h-3.5 rounded-full overflow-hidden">
                          <div className="w-[75%] h-full bg-brand-primary rounded-full shadow-inner"></div>
                        </div>
                      </div>
                    </div>

                    {/* Bento 2: Latihan */}
                    <div 
                      onClick={() => { playAudioFeedback('click'); setCurrentView('latihan'); }}
                      className="bg-white rounded-2xl p-8 flex flex-col justify-between shadow-sm border-t-8 border-brand-secondary-container hover:scale-[1.02] active:scale-98 transition-all duration-200 cursor-pointer h-72 group hover:shadow-md"
                    >
                      <div className="flex flex-col gap-3">
                        <Star className="w-10 h-10 text-brand-secondary-container fill-brand-secondary-container" />
                        <h5 className="text-xl font-display font-bold text-brand-secondary">Latihan Seru</h5>
                        <p className="text-sm font-body text-slate-500">Uji kemampuan ingatanmu dengan kuis dpad remote-friendly yang berhadiah bintang.</p>
                      </div>
                      <span className="text-sm font-display font-bold text-brand-secondary flex items-center gap-1.5 hover:translate-x-1 duration-150 transition-all">
                        Ayo Main Sekarang <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Bento 3: AI Koreksi */}
                    <div 
                      onClick={() => { playAudioFeedback('click'); setCurrentView('koreksi'); }}
                      className="bg-white rounded-2xl p-8 flex flex-col justify-between shadow-sm border-t-8 border-brand-tertiary-container hover:scale-[1.02] active:scale-98 transition-all duration-200 cursor-pointer h-72 group hover:shadow-md"
                    >
                      <div className="flex flex-col gap-3">
                        <ClipboardCheck className="w-10 h-10 text-brand-tertiary" />
                        <h5 className="text-xl font-display font-bold text-brand-tertiary">AI Koreksi</h5>
                        <p className="text-sm font-body text-slate-500">Unggah foto lembar jawaban siswa dan AI cerdas akan otomatis mendeteksinya.</p>
                      </div>
                      <span className="text-sm font-display font-bold text-brand-tertiary flex items-center gap-1.5 hover:translate-x-1 duration-150 transition-all">
                        Coba Evaluasi AI <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            )}

            {/* ========================================================= */}
            {/* 3. MATERI LAYOUT VIEW (MODUL 01: DASAR) */}
            {/* ========================================================= */}
            {currentView === 'materi' && (
              <div className="space-y-10">
                
                {/* Header segment & layout controls */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white/40 p-6 rounded-2xl border border-brand-surface-container-high/40 backdrop-blur-sm">
                  <div className="max-w-xl">
                    <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest bg-brand-secondary-fixed/30 px-3 py-10 rounded-full">
                      Modul 01: Dasar (Hanacaraka pertama)
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary mt-3">
                      Materi Aksara Jawa
                    </h2>
                    <p className="text-lg font-body text-brand-outline mt-2 ring-slate-400">
                      Mari mengenal 5 karakter pertama Aksara Carakan. Perhatikan bentuk gending lekukan dan cara melafalkannya!
                    </p>
                  </div>
                  
                  {/* Floating helpful instructional banner inside image 2 */}
                  <div className="flex flex-col items-center gap-2 bg-white p-4 rounded-xl shadow-lg border-2 border-brand-surface-container-high rotate-2">
                    <div className="flex items-center gap-2 text-brand-secondary font-bold text-sm">
                      <Lightbulb className="w-4 h-4 fill-brand-secondary-container text-yellow-500" />
                      <span>Tips Belajar</span>
                    </div>
                    <p className="text-xs font-body text-brand-outline italic font-semibold">"Perhatikan lekukan!"</p>
                  </div>
                </header>

                {/* Learning Materials Grid - Slider Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                  {LESSONS.map((lesson, idx) => {
                    const isSelect = idx === materiIndex;
                    return (
                      <div
                        key={lesson.id}
                        onClick={() => {
                          playAudioFeedback('aksara', lesson.latin);
                          setMateriIndex(idx);
                        }}
                        className={`bg-white p-6 rounded-2xl card-3d border-2 cursor-pointer flex flex-col items-center text-center select-none ${
                          isSelect ? 'border-brand-secondary-container ring-4 ring-brand-secondary-fixed shadow-md scale-[1.03]' : 'border-brand-primary/10 hover:border-brand-primary/30'
                        }`}
                        style={{
                          boxShadow: isSelect ? `0 10px 0px 0px #fe9400` : undefined
                        }}
                      >
                        {/* Giant Visual Character box wrapper */}
                        <div className={`w-full py-8 rounded-xl ${lesson.bgClass} mb-5 flex items-center justify-center transition-colors duration-200`}>
                          <span className={`text-7xl font-display aksara-shadow ${lesson.textClass}`}>
                            {lesson.char}
                          </span>
                        </div>

                        {/* Transliteration Label */}
                        <h4 className="text-2xl font-display font-bold text-brand-secondary">{lesson.latin}</h4>
                        
                        {/* Decorative bottom bar indicator */}
                        <div className="mt-3 w-full h-1.5 bg-brand-surface-container rounded-full overflow-hidden">
                          <div className={`h-full ${isSelect ? 'bg-brand-secondary-container w-full' : 'bg-slate-300 w-1/4'}`} />
                        </div>

                        {/* Interactive Examples display matching panel */}
                        <div className="mt-4 pt-4 border-t border-dashed border-brand-surface-container-high w-full">
                          <p className="text-xs font-body text-slate-400 font-bold uppercase tracking-wider mb-1">Contoh Kata</p>
                          <span className="text-md font-display font-extrabold text-[#161d1f] flex items-center justify-center gap-1.5">
                            <span className="text-brand-primary font-bold text-lg">{lesson.contohAksara}</span>
                            <span className="text-xs text-brand-outline">({lesson.contohLatin})</span>
                          </span>
                          <span className="text-xs font-body text-brand-outline italic font-medium block mt-0.5 mt-xs">
                            Artinya: {lesson.contohArti}
                          </span>
                        </div>
                        
                        {/* Volume audio speaker icon */}
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            playAudioFeedback('aksara', lesson.latin);
                          }}
                          className="mt-4 p-2.5 bg-brand-surface-low hover:bg-brand-primary hover:text-white rounded-full transition-colors text-brand-primary cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Footer Slider Navigation Controls */}
                <footer className="flex flex-col sm:flex-row justify-between items-center bg-white p-6 rounded-2xl border border-brand-surface-container-high shadow-inner gap-4 mt-6">
                  <button
                    onClick={() => {
                      playAudioFeedback('click');
                      if (materiIndex > 0) {
                        setMateriIndex(prev => prev - 1);
                      } else {
                        setMateriIndex(LESSONS.length - 1);
                      }
                    }}
                    className="btn-3d flex items-center gap-3 px-8 py-4 bg-brand-surface-container-highest text-slate-800 rounded-xl font-display font-bold hover:bg-brand-surface-container-high active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Sebelumnya</span>
                  </button>

                  <div className="flex gap-3">
                    {LESSONS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { playAudioFeedback('click'); setMateriIndex(i); }}
                        className={`w-4.5 h-4.5 rounded-full transition-all duration-150 cursor-pointer ${
                          i === materiIndex ? 'bg-brand-primary ring-4 ring-brand-primary-fixed scale-110' : 'bg-brand-surface-container hover:bg-brand-outline/30'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      playAudioFeedback('click');
                      if (materiIndex < LESSONS.length - 1) {
                        setMateriIndex(prev => prev + 1);
                      } else {
                        setMateriIndex(0);
                      }
                    }}
                    className="btn-3d flex items-center justify-center gap-3 px-8 py-4 bg-brand-primary text-white rounded-xl font-display font-bold hover:brightness-105 active:scale-95 cursor-pointer border-b-4 border-[#004883]"
                  >
                    <span>Selanjutnya</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </footer>

              </div>
            )}

            {/* ========================================================= */}
            {/* 4. LATIHAN INTERAKTIF VIEW */}
            {/* ========================================================= */}
            {currentView === 'latihan' && (
              <div className="space-y-10">
                
                {/* Header, stars score & learning progress bar */}
                <header className="w-full flex flex-col xl:flex-row justify-between xl:items-end gap-6 bg-white/40 p-6 rounded-2xl border border-brand-surface-container-high/40">
                  <div className="flex flex-col gap-3">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary leading-none">
                      Latihan Interaktif
                    </h2>
                    
                    {/* Floating star score counter widget */}
                    <div className="inline-flex items-center gap-2.5 bg-brand-secondary-fixed/50 rounded-full px-5 py-2.5 shadow-sm border border-brand-secondary-fixed self-start mt-2">
                      <Star className="w-6 h-6 text-brand-secondary-container fill-brand-secondary-container animate-pulse" />
                      <span className="text-xl font-display font-bold text-brand-secondary" id="score">
                        {points}
                      </span>
                      <span className="text-sm font-display text-brand-outline font-bold ml-1">Poin Bintang</span>
                    </div>
                  </div>

                  {/* Progressive indicator bar matching screen mockup */}
                  <div className="w-full xl:w-1/3 flex flex-col gap-2">
                    <div className="flex justify-between items-center text-sm font-display font-bold">
                      <span className="text-brand-outline">Progres Latihan Belajar</span>
                      <span className="text-brand-primary">{quizProgress}/10</span>
                    </div>
                    <div className="w-full h-5 bg-brand-surface-container rounded-full overflow-hidden p-1 shadow-inner relative">
                      <div 
                        className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-container rounded-full transition-all duration-700 shadow-[0_0_10px_rgba(0,145,255,0.4)]" 
                        style={{ width: `${(quizProgress / 10) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </header>

                {/* Question interactive playground Segment */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Left Column: Giant Character learning item card */}
                  <div className="lg:col-span-5 bg-white rounded-3xl p-8 flex flex-col items-center justify-center shadow-[0_12px_40px_rgba(0,145,255,0.06)] border border-brand-surface-container-high/60 border-b-8 border-brand-surface-container-highest relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 w-44 h-44 bg-brand-primary/10 opacity-40 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
                    
                    <p className="text-lg font-display font-bold text-brand-outline mb-6 text-center select-none uppercase tracking-wider">
                      Aksara berikut dibaca apa?
                    </p>

                    {/* Highly glowing centered character board */}
                    <div className="w-56 h-56 bg-brand-bg rounded-2xl flex items-center justify-center border-4 border-brand-primary-fixed select-none shadow-md group-hover:scale-[1.03] transition-transform duration-300">
                      <span className="text-8xl font-display text-brand-primary leading-none aksara-shadow select-none">
                        {QUIZ_QUESTIONS[currentQuestionIndex].char}
                      </span>
                    </div>

                    <div className="flex gap-4 mt-8 z-10">
                      <button 
                        onClick={() => playAudioFeedback('aksara', QUIZ_QUESTIONS[currentQuestionIndex].correctAnswer)}
                        className="w-14 h-14 rounded-full bg-brand-surface-low text-brand-primary hover:bg-brand-primary hover:text-white flex items-center justify-center transition-all cursor-pointer border border-brand-surface-container-high"
                      >
                        <Volume2 className="w-6 h-6" />
                      </button>
                      <button 
                        onClick={() => alert(`Tip: ${QUIZ_QUESTIONS[currentQuestionIndex].hint}`)}
                        className="w-14 h-14 rounded-full bg-brand-surface-low text-brand-secondary hover:bg-brand-secondary-container hover:text-white flex items-center justify-center transition-all cursor-pointer border border-brand-surface-container-high"
                      >
                        <Lightbulb className="w-6 h-6" />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Interactive selection options grid layout */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    
                    {/* Dynamic feedback panel overlay matching image screen 3 */}
                    <div className={`transition-all duration-300 transform ${
                      selectedOption ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95 pointer-events-none h-0 overflow-hidden'
                    }`}>
                      {isOptionCorrect ? (
                        <div className="bg-brand-tertiary-container/10 border-4 border-brand-tertiary rounded-2xl p-6 flex items-center gap-6 shadow-md animate-bounce">
                          <div className="w-14 h-14 bg-brand-tertiary rounded-full flex items-center justify-center text-white">
                            <Check className="w-8 h-8 font-bold" />
                          </div>
                          <div>
                            <h4 className="text-xl font-display font-bold text-brand-tertiary">Luar Biasa! Jawaban Anda Benar</h4>
                            <p className="text-md font-body text-brand-outline font-semibold">
                              "{QUIZ_QUESTIONS[currentQuestionIndex].correctAnswer}" adalah aksara carakan dasar yang tepat! {QUIZ_QUESTIONS[currentQuestionIndex].fact}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-red-50 border-4 border-red-500 rounded-2xl p-6 flex items-center gap-6 shadow-md">
                          <div className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white">
                            <XCircle className="w-8 h-8" />
                          </div>
                          <div>
                            <h4 className="text-xl font-display font-bold text-red-600">Jawaban Kurang Tepat</h4>
                            <p className="text-md font-body text-slate-600 font-semibold">
                              Ayo coba lagi! Ingat ciri lekukan khusus aksara carakan dasar. Tekan tombol lampu kuning untuk melihat tips bantuan guru.
                            </p>
                            <button 
                              onClick={() => { setSelectedOption(null); setIsOptionCorrect(null); }}
                              className="text-xs font-display font-bold text-red-600 underline mt-1 border-none bg-transparent cursor-pointer"
                            >
                              Coba Lagi
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Answer Option Tiles list */}
                    <div className="grid grid-cols-2 gap-4">
                      {QUIZ_QUESTIONS[currentQuestionIndex].options.map((opt) => {
                        const isThisSelected = selectedOption === opt;
                        let optionStyle = "border-brand-outline/20 bg-white hover:border-brand-primary";
                        
                        if (isThisSelected) {
                          optionStyle = isOptionCorrect 
                            ? "bg-brand-tertiary-container/30 border-brand-tertiary border-b-8 active-ring scale-102" 
                            : "bg-red-100 border-red-500 border-b-8 animate-shake";
                        }

                        return (
                          <button
                            key={opt}
                            disabled={selectedOption !== null && !isThisSelected}
                            onClick={() => handleQuizChoice(opt)}
                            className={`group h-[150px] rounded-2xl card-3d border-2 flex flex-col items-center justify-center gap-2 p-6 transition-all duration-150 outline-none cursor-pointer select-none ${optionStyle}`}
                          >
                            <span className="text-4xl md:text-5xl font-display font-bold text-slate-700 group-hover:scale-110 transition-transform">
                              {opt}
                            </span>
                            <div className="w-12 h-2 bg-slate-100 group-hover:bg-slate-200 rounded-full"></div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Next step controls layout */}
                    <div className="flex justify-end pt-4">
                      {selectedOption && (
                        <button
                          onClick={handleNextQuizQuestion}
                          className="bg-brand-primary text-white px-8 py-4 rounded-full font-display font-bold text-md shadow-lg hover:brightness-105 active:scale-95 duration-100 transition-all flex items-center gap-2 border-b-4 border-[#004883] cursor-pointer"
                        >
                          <span>Pertanyaan Selanjutnya</span>
                          <ChevronRight className="w-5 h-5 text-white" />
                        </button>
                      )}
                    </div>

                  </div>
                </section>

              </div>
            )}

            {/* ========================================================= */}
            {/* 5. KOREKSI TULISAN AKSARA JAWA VIEW */}
            {/* ========================================================= */}
            {currentView === 'koreksi' && (
              <div className="space-y-10">
                
                {/* Header segment description */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white/40 p-6 rounded-2xl border border-brand-surface-container-high/40">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary leading-none">
                      Koreksi Tulisan Baru
                    </h2>
                    <p className="text-lg font-body text-brand-outline mt-2 leading-relaxed">
                      Sistem AI koreksi otomatis membantu guru mengevaluasi kelurusan goresan dan bentuk huruf hanacaraka buatan siswa.
                    </p>
                  </div>
                  <div className="flex gap-2 bg-white/50 p-2 rounded-2xl border border-brand-surface-container-high shadow-inner">
                    <button 
                      onClick={() => loadPresetCorrectionSample('sego')}
                      className="px-4 py-2 bg-brand-surface-container hover:bg-white text-brand-primary font-display font-bold text-xs rounded-xl border border-transparent shadow-sm hover:border-brand-primary-fixed cursor-pointer transition-all"
                    >
                      Demo "Sego Pecel"
                    </button>
                    <button 
                      onClick={() => loadPresetCorrectionSample('hana')}
                      className="px-4 py-2 bg-brand-surface-container hover:bg-white text-brand-primary font-display font-bold text-xs rounded-xl border border-transparent shadow-sm hover:border-brand-primary-fixed cursor-pointer transition-all"
                    >
                      Demo "Hana"
                    </button>
                  </div>
                </header>

                {/* Processing Layout Grid segments */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Side Column: Interactive Data inputs form segment */}
                  <section className="xl:col-span-5 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-[0_4px_15px_rgba(0,145,255,0.04)] border border-brand-surface-container-high border-l-8 border-brand-primary space-y-6">
                      
                      <div className="flex items-center gap-3 border-b border-brand-surface-container pb-4">
                        <ClipboardCheck className="w-7 h-7 text-brand-primary" />
                        <h3 className="text-xl font-display font-bold text-[#161d1f]">
                          Data Pemeriksaan
                        </h3>
                      </div>

                      <div className="space-y-5">
                        
                        {/* Student Name */}
                        <div className="space-y-2">
                          <label className="block text-sm font-display font-semibold text-brand-outline">Nama Siswa</label>
                          <input 
                            className="w-full p-4 bg-brand-surface-low border border-brand-surface-container focus:border-brand-primary focus:bg-white rounded-xl text-md font-body outline-none transition-all"
                            placeholder="Masukkan nama lengkap siswa..." 
                            type="text"
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                          />
                        </div>

                        {/* Student Class selection */}
                        <div className="space-y-2">
                          <label className="block text-sm font-display font-semibold text-brand-outline">Kelas</label>
                          <select 
                            className="w-full p-4 bg-brand-surface-low border border-brand-surface-container focus:border-brand-primary focus:bg-white rounded-xl text-md font-body outline-none appearance-none transition-all"
                            value={studentClass}
                            onChange={(e) => setStudentClass(e.target.value)}
                          >
                            <option value="Kelas 4A">Kelas 4A</option>
                            <option value="Kelas 4B">Kelas 4B</option>
                            <option value="Kelas 5A">Kelas 5A</option>
                            <option value="Kelas 5C">Kelas 5C</option>
                          </select>
                        </div>

                        {/* Latin Input key of Javanese equivalents */}
                        <div className="space-y-2">
                          <label className="block text-sm font-display font-semibold text-brand-outline">Kunci Jawaban Teks (Latin)</label>
                          <input 
                            className="w-full p-4 bg-brand-surface-low border border-brand-surface-container focus:border-brand-primary focus:bg-white rounded-xl text-md font-body outline-none transition-all"
                            placeholder="Contoh: Sego Pecel atau Hana" 
                            type="text"
                            value={answerKey}
                            onChange={(e) => setAnswerKey(e.target.value)}
                          />
                        </div>

                        {/* Latin to Javanese script live preview transliterator */}
                        {answerKey && (
                          <div className="p-4 bg-brand-surface-low rounded-xl border border-brand-surface-container-high">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[10px] font-display font-semibold text-brand-outline uppercase tracking-wider">Aksara Padanan</span>
                              <span className="text-[9px] bg-brand-primary-fixed/55 text-brand-primary px-2 py-0.5 rounded-full font-bold">Transliterasi otomatis</span>
                            </div>
                            <p className="text-3xl font-display text-center text-brand-primary py-1 overflow-hidden font-medium">
                              {generatedAksara || convertToAksara(answerKey)}
                            </p>
                          </div>
                        )}

                        <div className="flex flex-col gap-3 pt-4">
                          <button 
                            type="button"
                            onClick={handleGenerateAksara}
                            className="w-full py-4 bg-brand-surface-container hover:bg-brand-surface-container-high text-brand-primary font-display font-bold text-sm rounded-xl transition-all border-b-2 border-brand-outline/20 flex justify-center items-center gap-2 cursor-pointer"
                          >
                            <Sparkles className="w-4 h-4 text-brand-primary" />
                            <span>Preview Digital Aksara</span>
                          </button>

                          <button 
                            type="button"
                            disabled={isKoreksiProcessing || !studentName || !answerKey}
                            onClick={handleProcessKoreksi}
                            className="w-full py-4 bg-brand-secondary-container hover:brightness-105 disabled:opacity-50 text-white font-display font-bold text-sm rounded-xl border-b-4 border-[#6a3b00] active:scale-98 transition-all flex justify-center items-center gap-2 cursor-pointer shadow-md"
                          >
                            {isKoreksiProcessing ? (
                              <>
                                <RefreshCw className="w-5 h-5 animate-spin text-white" />
                                <span>AI Menganalisis Koreksi...</span>
                              </>
                            ) : (
                              <>
                                <Check className="w-5 h-5 text-white" />
                                <span>Proses Koreksi Seketika</span>
                              </>
                            )}
                          </button>
                        </div>

                      </div>
                    </div>

                    {/* Educational tips cardboard inside image 4 */}
                    <div className="bg-brand-tertiary-container/10 border border-brand-tertiary/20 text-[#002107] p-6 rounded-3xl flex gap-5 items-center">
                      <Lightbulb className="w-12 h-12 text-brand-tertiary shrink-0 animate-pulse fill-brand-tertiary" />
                      <div>
                        <h4 className="text-md font-display font-semibold text-brand-tertiary">Tips Mengunggah Foto</h4>
                        <p className="text-xs font-body text-slate-600 mt-1 leading-relaxed">
                          Pastikan guratan tulisan tangan siswa berada di atas kertas putih bersih bergaris jelas dengan pencahayaan yang cukup benderang untuk skor keakuratan AI terbaik.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Right Side Column: Drag & Drop upload or manual picker picker segment */}
                  <section className="xl:col-span-7 space-y-6">
                    
                    {/* Visual drag drop container box layout matching screen 4 */}
                    <div 
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      className={`drag-area bg-white border-4 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[400px] border-brand-surface-container-highest select-none relative group shadow-sm ${
                        dragActive ? 'bg-brand-primary/10 border-brand-primary scale-[1.01]' : 'hover:border-brand-primary'
                      }`}
                    >
                      <input 
                        type="file" 
                        id="manualFileInput" 
                        className="hidden" 
                        accept="image/*"
                        onChange={handleManualUpload}
                      />
                      
                      {uploadedFilePreview ? (
                        <div className="space-y-6 w-full max-w-sm">
                          <div className="relative aspect-video rounded-2xl overflow-hidden border border-brand-surface-container shadow-md bg-slate-50">
                            <img 
                              src={uploadedFilePreview} 
                              alt="Siswa Handwriting paper preview" 
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-2 right-2 bg-brand-tertiary text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-sm">
                              Terunggah
                            </div>
                          </div>
                          <div>
                            <span className="text-sm font-display font-semibold text-slate-700 block truncate">{uploadedFileName}</span>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setUploadedFile(null);
                                setUploadedFilePreview(null);
                                setUploadedFileName('');
                              }}
                              className="text-xs text-red-600 underline font-display font-medium mt-1.5 cursor-pointer bg-transparent border-none"
                            >
                              Ganti Gambar Ungguhan
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div 
                          onClick={() => document.getElementById('manualFileInput')?.click()}
                          className="flex flex-col items-center justify-center w-full h-full"
                        >
                          <div className="w-20 h-20 bg-brand-surface-low text-brand-primary rounded-full flex items-center justify-center mb-6 group-hover:scale-110 duration-200 transition-transform shadow-sm">
                            <Upload className="w-10 h-10" />
                          </div>
                          
                          <h3 className="text-xl font-display font-bold text-[#161d1f]">
                            Unggah Foto Tulisan Tangan Siswa
                          </h3>
                          <p className="text-sm font-body text-brand-outline mt-2 max-w-md leading-relaxed">
                            Klik untuk membuka file explorer lokal komputer atau seret-dan-lepas kertas foto lembaran tulisan tangan siswa ke area kotak putus-putus ini (JPG, JPEG, PNG).
                          </p>
                        </div>
                      )}
                    </div>

                    {/* AI Results Output Container - Unfolds with high-key animations once processed */}
                    {koreksiResult && (
                      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-700">
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          
                          {/* Card Left: AI Detection text readout matching panel mockup */}
                          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_15px_rgba(0,145,255,0.04)] border border-brand-surface-container-high">
                            <div className="flex justify-between items-center bg-brand-bg/50 px-4 py-2 rounded-xl mb-4 border border-brand-surface-container-high">
                              <span className="text-xs font-display font-bold text-brand-primary uppercase tracking-wider">Hasil Deteksi Guratan AI</span>
                              <span className="bg-brand-tertiary-container/30 text-brand-tertiary px-3 py-1 rounded-full text-xs font-bold">
                                Akurasi {koreksiResult.akurasi}%
                              </span>
                            </div>

                            <div className="bg-brand-surface-low py-8 rounded-xl border border-brand-surface-container flex items-center justify-center mb-4">
                              <p className="text-6xl text-center text-brand-primary select-none font-medium leading-none">
                                {koreksiResult.aksaraDetect}
                              </p>
                            </div>

                            <p className="text-xs font-body text-brand-outline italic text-center">
                              padanan huruf: "{koreksiResult.kunciLatin}" • Hasil proses deteksi super kilat dalam 0.8 detik
                            </p>
                          </div>

                          {/* Card Right: AI Correction detailed breakdown */}
                          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_15px_rgba(0,145,255,0.04)] border border-brand-surface-container-high space-y-4">
                            <h4 className="text-xs font-display font-extrabold text-brand-secondary uppercase tracking-wider">
                              Analisis Kesalahan Tulisan
                            </h4>
                            
                            <div className="space-y-3">
                              {koreksiResult.status === 'Remedial' ? (
                                <div className="flex items-start gap-3 p-4 bg-red-100/40 text-red-900 rounded-xl border-l-4 border-red-500 text-xs font-body">
                                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                  <div>
                                    <p className="font-bold">Aksara belum tepat sempurna</p>
                                    <p className="text-slate-600 mt-1">{koreksiResult.analisisError}</p>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex items-start gap-3 p-4 bg-brand-tertiary-fixed/30 text-brand-on-tertiary-fixed-variant rounded-xl border-l-4 border-brand-tertiary text-xs font-body">
                                  <CheckCircle2 className="w-5 h-5 text-brand-tertiary shrink-0 mt-0.5" />
                                  <div>
                                    <p className="font-bold">Aksara terdeteksi Lulus</p>
                                    <p className="text-slate-600 mt-0.5">{koreksiResult.analisisError}</p>
                                  </div>
                                </div>
                              )}

                              <div className="flex items-start gap-3 p-4 bg-blue-50 text-blue-950 rounded-xl text-xs font-body">
                                <Info className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                                <div>
                                  <p className="font-bold">Analisis Rekomendasi Guru</p>
                                  <p className="text-slate-600 mt-0.5">{koreksiResult.saranPerbaikan}</p>
                                </div>
                              </div>
                            </div>
                          </div>

                        </div>

                        {/* Combined save and action row */}
                        <div className="bg-brand-primary/10 border border-brand-primary-fixed rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                          <div>
                            <h5 className="font-display font-bold text-slate-800 text-lg">Simpan Hasil Koreksi?</h5>
                            <p className="text-xs font-body text-slate-500">Nilai akan tersimpan secara instan di tab History untuk diunduh / diekspor nantinya.</p>
                          </div>
                          <div className="flex gap-3 w-full md:w-auto">
                            <button 
                              onClick={() => { window.print(); }}
                              className="px-6 py-3.5 bg-white border border-brand-outline/20 hover:bg-slate-50 text-slate-700 font-display font-bold text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
                            >
                              <Printer className="w-4 h-4" />
                              <span>Cetak</span>
                            </button>
                            <button 
                              onClick={handleSaveToHistory}
                              className="px-6 py-3.5 bg-brand-primary hover:brightness-105 text-white font-display font-bold text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all flex-grow md:flex-grow-0"
                            >
                              <Check className="w-4 h-4 text-white" />
                              <span>Simpan ke Tab History</span>
                            </button>
                          </div>
                        </div>

                      </div>
                    )}

                  </section>
                </div>

              </div>
            )}

            {/* ========================================================= */}
            {/* 6. HISTORY RECORDS LIST SCREEN VIEW */}
            {/* ========================================================= */}
            {currentView === 'history' && (
              <div className="space-y-10">
                
                {/* Header segment + report CSV export block */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white/40 p-6 rounded-2xl border border-brand-surface-container-high/40">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary leading-none">
                      History Penilaian
                    </h2>
                    <p className="text-lg font-body text-brand-outline mt-2 leading-relaxed">
                      Dokumentasi arsip rekapitulasi data hasil belajar siswa komplit beserta riwayat penilaian otomatis program AI.
                    </p>
                  </div>
                  
                  {/* Styled export button layout matching image 5 */}
                  <button 
                    onClick={() => {
                      playAudioFeedback('click');
                      alert("Berhasil mengekspor 156 data riwayat ke berkas Excel (history_aksara_jawa_2026.csv)!");
                    }}
                    className="btn-3d bg-brand-primary hover:brightness-105 text-white px-8 py-4 rounded-xl flex items-center justify-center gap-3 font-display font-bold text-md transition-all shadow-md cursor-pointer border-b-4 border-[#004883]"
                  >
                    <Download className="w-5 h-5 text-white" />
                    <span>Export Data Excel</span>
                  </button>
                </header>

                {/* Search query input and class filters menu matching layout */}
                <section className="bg-white p-6 rounded-3xl shadow-[0_4px_15px_rgba(0,145,255,0.04)] border border-brand-surface-container-high grid grid-cols-1 md:grid-cols-12 gap-6 items-end select-none">
                  
                  <div className="md:col-span-5 space-y-2">
                    <label className="block text-xs font-display font-bold text-brand-outline uppercase tracking-wider">Cari Nama Siswa</label>
                    <div className="relative">
                      <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary" />
                      <input 
                        className="w-full pl-12 pr-4 py-3.5 bg-brand-surface-low border border-brand-surface-container-high rounded-xl text-sm font-body focus:ring-2 focus:ring-brand-primary-fixed focus:bg-white outline-none transition-all"
                        placeholder="Masukkan nama siswa..." 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="md:col-span-4 space-y-2">
                    <label className="block text-xs font-display font-bold text-brand-outline uppercase tracking-wider">Pilih Kelas</label>
                    <select 
                      className="w-full px-4 py-3.5 bg-brand-surface-low border border-brand-surface-container-high rounded-xl text-sm font-body focus:ring-2 focus:ring-brand-primary-fixed focus:bg-white outline-none appearance-none cursor-pointer transition-all"
                      value={selectedClassFilter}
                      onChange={(e) => setSelectedClassFilter(e.target.value)}
                    >
                      <option value="Semua Kelas">Semua Kelas</option>
                      <option value="Kelas 4A">Kelas 4A</option>
                      <option value="Kelas 4B">Kelas 4B</option>
                      <option value="Kelas 5A">Kelas 5A</option>
                    </select>
                  </div>

                  <div className="md:col-span-3">
                    <button 
                      onClick={() => {
                        playAudioFeedback('click');
                        setSearchQuery('');
                        setSelectedClassFilter('Semua Kelas');
                        setSelectedDateFilter('');
                      }}
                      className="w-full py-4 rounded-xl bg-brand-surface-low hover:bg-brand-surface-container shadow-inner border border-brand-surface-container-highest text-brand-primary font-display font-bold text-sm cursor-pointer transition-all focus:ring-2"
                    >
                      Reset Filter Pencarian
                    </button>
                  </div>

                </section>

                {/* Records list: hybrid card layout matching visual TV constraints of image 5 */}
                <section className="space-y-4">
                  
                  {/* Header labels of table */}
                  <div className="grid grid-cols-12 px-6 py-4 bg-brand-primary text-white rounded-t-xl font-display font-bold text-sm select-none shadow">
                    <div className="col-span-2">Tanggal</div>
                    <div className="col-span-3">Nama Siswa</div>
                    <div className="col-span-1">Kelas</div>
                    <div className="col-span-3">Materi / Soal Kunci</div>
                    <div className="col-span-1 text-center">Status</div>
                    <div className="col-span-1 text-center">Skor</div>
                    <div className="col-span-1 text-right">Aksi</div>
                  </div>

                  {filteredHistory.length === 0 ? (
                    <div className="bg-white p-12 text-center rounded-2xl border border-brand-surface-container-high border-b-4">
                      <p className="text-sm font-body text-slate-400 italic">Tidak ada catatan siswa ditemukan sesuai kriteria filter.</p>
                    </div>
                  ) : (
                    filteredHistory.map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => setSelectedHistoryDetail(item)}
                        className="grid grid-cols-12 items-center px-6 py-5 bg-white rounded-xl shadow-sm border border-brand-surface-container hover:scale-[1.01] hover:border-brand-primary active:scale-[0.99] transition-all cursor-pointer select-none"
                      >
                        <div className="col-span-2 text-sm font-body text-slate-500">{item.tanggal}</div>
                        
                        <div className="col-span-3 flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white ${
                            item.status === 'Lulus' ? 'bg-brand-primary' : 'bg-brand-secondary-container'
                          }`}>
                            {item.namaSiswa.split(' ').map(n=>n[0]).join('')}
                          </div>
                          <span className="text-sm font-display font-bold text-slate-800">{item.namaSiswa}</span>
                        </div>

                        <div className="col-span-1 text-sm font-body text-slate-600 font-bold">{item.kelas}</div>
                        
                        <div className="col-span-3">
                          <div className="text-sm font-display font-bold text-slate-800 leading-tight">{item.materiSoal}</div>
                          <div className="text-xs font-body text-slate-400 mt-0.5">{item.subMateri}</div>
                        </div>

                        <div className="col-span-1 flex justify-center">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                            item.status === 'Lulus' 
                              ? 'bg-brand-tertiary-container/20 text-brand-tertiary' 
                              : 'bg-brand-secondary-container/20 text-brand-secondary'
                          }`}>
                            {item.status === 'Lulus' ? <Check className="w-3 h-3 text-brand-tertiary font-extrabold" /> : <XCircle className="w-3 h-3 text-brand-secondary-container" />}
                            <span>{item.status}</span>
                          </span>
                        </div>

                        {/* Skor block in center */}
                        <div className={`col-span-1 text-center text-xl font-display font-extrabold ${
                          item.status === 'Lulus' ? 'text-brand-tertiary' : 'text-brand-secondary'
                        }`}>
                          {item.skor}
                        </div>

                        <div className="col-span-1 text-right">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedHistoryDetail(item);
                            }}
                            className="text-brand-primary hover:underline font-display font-bold text-sm flex items-center justify-end gap-1.5 cursor-pointer ml-auto border-none bg-transparent"
                          >
                            <span>Detail</span>
                            <ChevronRight className="w-4 h-4 text-brand-primary" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}

                </section>

                {/* Pagination / Footer Segment */}
                <footer className="flex flex-col sm:flex-row justify-between items-center bg-white border border-brand-surface-container-high p-6 rounded-2xl gap-4">
                  <p className="text-xs font-body text-slate-500 font-semibold">
                    Menampilkan <span className="text-brand-primary font-bold">{filteredHistory.length}</span> dari <span className="text-brand-primary font-bold">{historyList.length}</span> total riwayat siswa terdaftar
                  </p>
                  
                  <div className="flex gap-3">
                    <button className="w-12 h-12 rounded-full bg-brand-surface-low hover:bg-brand-surface-container shadow-inner text-brand-primary flex items-center justify-center transition-all cursor-pointer">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-1.5 select-none">
                      <button className="w-9 h-9 rounded-lg bg-brand-primary text-white font-display font-bold text-xs shadow">1</button>
                      <button className="w-9 h-9 rounded-lg bg-white border border-brand-surface-container-high text-brand-primary font-display font-bold text-xs hover:bg-slate-50">2</button>
                      <button className="w-9 h-9 rounded-lg bg-white border border-brand-surface-container-high text-brand-primary font-display font-bold text-xs hover:bg-slate-50">3</button>
                      <span className="px-1 text-slate-400 font-bold">...</span>
                      <button className="w-9 h-9 rounded-lg bg-white border border-brand-surface-container-high text-brand-primary font-display font-bold text-xs hover:bg-slate-50">12</button>
                    </div>
                    <button className="w-12 h-12 rounded-full bg-brand-surface-low hover:bg-brand-surface-container shadow-inner text-brand-primary flex items-center justify-center transition-all cursor-pointer">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </footer>

              </div>
            )}

            {/* Selected History Record detail modal */}
            {selectedHistoryDetail && (
              <div className="fixed inset-0 bg-[#161d1f]/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl border border-brand-surface-container-highest overflow-hidden transform transition-transform animate-in scale-in duration-150">
                  <header className="p-6 bg-brand-primary text-white flex justify-between items-center">
                    <div>
                      <h4 className="font-display font-bold text-lg text-white">Laporan Deteksi {selectedHistoryDetail.namaSiswa}</h4>
                      <p className="text-xs text-[#d3e3ff] font-body mt-0.5">{selectedHistoryDetail.kelas} • Evaluasi {selectedHistoryDetail.tanggal}</p>
                    </div>
                    <button 
                      onClick={() => { playAudioFeedback('click'); setSelectedHistoryDetail(null); }}
                      className="text-white hover:bg-white/10 p-2 rounded-full cursor-pointer transition-colors border-none bg-transparent"
                    >
                      <XCircle className="w-6 h-6" />
                    </button>
                  </header>

                  <div className="p-6 space-y-6">
                    <div className="bg-brand-surface-low p-4 rounded-xl border border-brand-surface-container flex justify-between items-center select-none">
                      <span className="text-xs font-display font-bold text-brand-outline">Akurasi Kelurusan Goresan</span>
                      <div className="text-right">
                        <span className="text-2xl font-display font-black text-brand-primary block">{selectedHistoryDetail.skor}%</span>
                        <span className="text-[10px] font-body text-slate-400 font-bold uppercase">{selectedHistoryDetail.status}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] font-display font-bold text-slate-400 uppercase tracking-wider block mb-1">Guratan Huruf Terdeteksi AI</span>
                        <p className="text-4xl text-center text-brand-primary bg-slate-50 border border-brand-surface-container py-6 rounded-xl select-none leading-none font-medium">
                          {selectedHistoryDetail.aksaraDetect}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-brand-surface-container-high/40 p-4 rounded-xl text-center">
                          <span className="text-[10px] font-display font-bold text-slate-500 uppercase">Deteksi Latin</span>
                          <span className="text-md font-display font-bold text-slate-800 block mt-1">"{selectedHistoryDetail.latinDetect}"</span>
                        </div>
                        <div className="bg-brand-surface-container-high/40 p-4 rounded-xl text-center">
                          <span className="text-[10px] font-display font-bold text-slate-500 uppercase">Kunci Acuan Teks</span>
                          <span className="text-md font-display font-bold text-slate-800 block mt-1">"{selectedHistoryDetail.kunciLatin}"</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="bg-slate-50 p-4 rounded-xl border border-brand-surface-container">
                          <p className="text-xs font-display font-bold text-slate-700">Analisis Guratan Goresan Detail</p>
                          <p className="text-xs font-body text-slate-500 mt-1 leading-relaxed">{selectedHistoryDetail.analisisError || 'Kerapian goresan dinilai seimbang oleh sistem.'}</p>
                        </div>
                        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                          <p className="text-xs font-display font-bold text-blue-900">Rekomendasi / Saran Tindak Lanjut Guru</p>
                          <p className="text-xs font-body text-slate-600 mt-1 leading-relaxed">{selectedHistoryDetail.saranPerbaikan || 'Siswa dapat meneruskan ke tingkat kuis berikutnya.'}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <footer className="p-4 bg-brand-surface-low border-t border-brand-surface-container flex justify-end gap-3">
                    <button 
                      onClick={() => setSelectedHistoryDetail(null)}
                      className="px-5 py-2.5 bg-brand-surface-container hover:bg-brand-surface-container-high text-slate-700 font-display font-bold text-sm rounded-xl cursor-pointer transition-colors"
                    >
                      Tutup Laporan
                    </button>
                    <button 
                      onClick={() => { window.print(); }}
                      className="px-5 py-2.5 bg-brand-primary text-white font-display font-bold text-sm rounded-xl cursor-pointer shadow hover:brightness-105 transition-all"
                    >
                      Cetak PDF
                    </button>
                  </footer>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* 7. BANTUAN SCREEN VIEW */}
            {/* ========================================================= */}
            {currentView === 'bantuan' && (
              <div className="space-y-12">
                
                {/* Header segment helper */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white/40 p-6 rounded-2xl border border-brand-surface-container-high/40">
                  <div className="max-w-xl">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-primary leading-none animate-pulse">
                      Butuh Bantuan?
                    </h2>
                    <p className="text-lg font-body text-brand-outline mt-2 leading-relaxed">
                      Kami siap mempermudah bimbingan Anda dalam mengeksplorasi budaya Nusantara menggunakan Smart TV dan Platform AI.
                    </p>
                  </div>
                </header>

                {/* 6 Steps guide layout matching segment 6 */}
                <section className="space-y-6">
                  <h4 className="text-2xl font-display font-bold text-brand-primary tracking-tight">
                    Panduan 6 Langkah Penggunaan
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {GUIDE_STEPS.map((step) => (
                      <div 
                        key={step.step}
                        className="bg-white p-6 rounded-2xl border border-brand-surface-container-high shadow-sm hover:scale-[1.01] transition-transform flex flex-col justify-between hover:shadow-md"
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-xs bg-brand-primary text-white font-display font-extrabold px-3 py-1.5 rounded-full shadow-inner">
                              Langkah {step.step}
                            </span>
                            <Star className="w-5 h-5 text-brand-secondary fill-brand-secondary/20" />
                          </div>
                          <h5 className="text-lg font-display font-bold text-brand-primary">{step.title}</h5>
                          <p className="text-xs font-body text-slate-500 leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* FAQ section panel accordion matching screen layout */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start select-none">
                  
                  {/* Left Column: Popular FAQ Accordion */}
                  <div className="lg:col-span-7 space-y-6">
                    <h4 className="text-2xl font-display font-bold text-brand-primary tracking-tight">
                      Pertanyaan Populer (FAQ)
                    </h4>

                    <div className="space-y-4">
                      {FAQ_LIST.map((faq) => {
                        const isFaqOpen = openFaqId === faq.id;
                        return (
                          <div 
                            key={faq.id}
                            className="bg-white rounded-2xl border border-brand-surface-container shadow-sm overflow-hidden"
                          >
                            <button
                              onClick={() => {
                                playAudioFeedback('click');
                                setOpenFaqId(isFaqOpen ? null : faq.id);
                              }}
                              className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-md text-[#161d1f] hover:text-brand-primary transition-colors focus:outline-none cursor-pointer"
                            >
                              <span>{faq.question}</span>
                              <span className={`text-xl transform duration-200 ${isFaqOpen ? 'rotate-180 text-brand-primary' : 'text-slate-400'}`}>
                                ▾
                              </span>
                            </button>
                            
                            <div className={`transition-all duration-300 max-hidden overflow-hidden ${
                              isFaqOpen ? 'max-h-40 border-t border-brand-surface-low p-5 bg-brand-surface-bright text-xs font-body leading-relaxed text-slate-600' : 'max-h-0'
                            }`}>
                              <p>{faq.answer}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Styled Call-To-Action Support card */}
                  <div className="lg:col-span-5 bg-gradient-to-br from-brand-primary to-brand-primary-container text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between min-h-[400px] relative overflow-hidden text-center">
                    
                    {/* Background decorative glow element */}
                    <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-brand-secondary/20 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="space-y-4 z-10">
                      <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto shadow border border-white/20">
                        <MessageCircle className="w-8 h-8 text-white" />
                      </div>
                      
                      <h4 className="text-2xl font-display font-bold text-white tracking-tight">
                        Hubungi Tim Pengembang
                      </h4>
                      
                      <p className="text-xs font-body text-[#d3e3ff] leading-relaxed max-w-sm mx-auto">
                        Butuh bantuan pengaturan Smart TV, kendala resolusi kamera, sinkronisasi cloud atau penawaran kerja sama instansi? Tim support teknis kami siap mendampingi Anda 24 jam sehari.
                      </p>
                    </div>

                    <div className="space-y-3 pt-6 z-10">
                      <button 
                        onClick={() => { playAudioFeedback('click'); window.open('https://wa.me/6285979718704', '_blank'); }}
                        className="w-full py-4 bg-brand-secondary-container hover:brightness-105 rounded-xl font-display font-bold text-md text-white border-b-4 border-[#6a3b00] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                      >
                        <Smartphone className="w-5 h-5" />
                        <span>Kirim WhatsApp (0859-7971-8704)</span>
                      </button>

                      <button 
                        onClick={() => { playAudioFeedback('click'); window.location.href = 'mailto:bantuan@aksarajawa.sch.id'; }}
                        className="w-full py-4 bg-white/15 hover:bg-white/20 rounded-xl font-display font-bold text-md text-white border border-white/30 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <Mail className="w-5 h-5 text-white" />
                        <span>Email Pusat Bantuan</span>
                      </button>
                    </div>

                    <p className="text-[10px] text-[#a3c9ff] font-sans block mt-4">
                      Rata-rata respons bantuan teknis tidak lebih dari 15-20 menit
                    </p>
                  </div>

                </section>

              </div>
            )}

          </main>
        </div>
      )}

      {/* GLOBAL FOOTER COMPONENT - PINNED TO THE BOTTOM OF THE PAGE */}
      <footer className="py-8 text-center border-t border-brand-surface-container-highest bg-white text-brand-outline transition-all">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-left">
            <p className="font-display font-bold text-brand-primary text-sm">Aksara Jawa Smart Learning</p>
            <p className="font-body text-xs text-brand-outline font-semibold mt-0.5">
              © 2026 Aksara Jawa Smart Learning - Educational Interactive System for Elementary Schools. All rights reserved.
            </p>
          </div>
          <div className="flex gap-6 font-display font-bold text-sm">
            <a href="#kebijakan" onClick={(e) => {e.preventDefault(); alert("Kebijakan Privasi: Semua lembar jawaban tulisan tangan siswa diproses 100% lokal dan tidak disimpan di internet untuk menjaga keamanan berkas anak.");}} className="hover:text-brand-primary transition-colors">Kebijakan Privasi</a>
            <a href="#aturan" onClick={(e) => {e.preventDefault(); alert("Aturan Penggunaan: Layanan ini disediakan gratis untuk memotivasi anak sekolah dasar agar bangga dan mengenal kebudayaan Nusantara.");}} className="hover:text-brand-primary transition-colors">Aturan Pakai</a>
            <a href="#kontak" onClick={(e) => {e.preventDefault(); alert("Kontak kami: bantuan@aksarajawa.sch.id");}} className="hover:text-brand-primary transition-colors">Kontak Developer</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
