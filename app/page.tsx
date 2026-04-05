import Link from "next/link";
import { FiCamera, FiLayout } from "react-icons/fi";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dcf8e1] via-[#c6f1d2] to-[#a2e0b5] flex items-center justify-center p-4 sm:p-8 relative overflow-hidden font-sans">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-blue-400/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-teal-400/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Glassmorphism Card */}
      <div className="w-full max-w-4xl min-h-[60vh] bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] rounded-[3rem] items-center justify-center relative flex flex-col p-8 sm:p-16 z-10 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">
        
        <div className="items-center justify-center flex flex-col mb-16 relative">
          {/* Subtle glow behind text */}
          <div className="absolute inset-0 bg-white/50 blur-xl rounded-full scale-150 -z-10" />
          
          <span className="text-teal-700/80 font-bold tracking-widest uppercase mb-4 text-sm md:text-base">Welcome To</span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500 tracking-tight text-center drop-shadow-sm pb-2">
            Hihi Studio
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
          <Link
            href="/selfie"
            className="group relative w-full flex items-center justify-center gap-4 px-8 py-6 bg-white/80 backdrop-blur-md rounded-[2rem] shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-white overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <FiCamera className="text-3xl text-blue-500 group-hover:text-white transition-colors relative z-10" />
            <span className="font-bold text-2xl text-slate-800 group-hover:text-white transition-colors relative z-10">
              Selfie
            </span>
          </Link>

          <Link
            href="/photobooth"
            className="group relative w-full flex items-center justify-center gap-4 px-8 py-6 bg-white/80 backdrop-blur-md rounded-[2rem] shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-white overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <FiLayout className="text-3xl text-blue-500 group-hover:text-white transition-colors relative z-10" />
            <span className="font-bold text-2xl text-slate-800 group-hover:text-white transition-colors relative z-10">
              Photobooth
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
