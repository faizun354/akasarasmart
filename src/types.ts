/**
 * Shared Type Definitions for Aksara Jawa Smart Learning App
 */

export type ViewType = 'login' | 'beranda' | 'materi' | 'latihan' | 'koreksi' | 'history' | 'bantuan';

export interface User {
  name: string;
  role: string;
  avatar: string;
  school?: string;
}

export interface CorrectionHistoryItem {
  id: string;
  tanggal: string;
  namaSiswa: string;
  kelas: string;
  materiSoal: string;
  subMateri: string;
  status: 'Lulus' | 'Remedial';
  skor: number;
  aksaraDetect: string;
  latinDetect: string;
  akurasi: number;
  analisisError?: string;
  saranPerbaikan?: string;
  kunciAksara?: string;
  kunciLatin: string;
}

export interface LessonItem {
  id: string;
  char: string;
  latin: string;
  bgClass: string;
  textClass: string;
  shadowColor: string;
  contohLatin: string;
  contohAksara: string;
  contohArti: string;
}

export interface QuizQuestion {
  id: string;
  char: string;
  correctAnswer: string;
  options: string[];
  hint: string;
  fact: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GuideStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}
