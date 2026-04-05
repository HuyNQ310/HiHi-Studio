"use client";

import Link from "next/link";
import { FiChevronLeft, FiRefreshCcw, FiDownload } from "react-icons/fi";
import { useState, useRef, useEffect } from "react";
import Webcam from "react-webcam";
import * as htmlToImage from "html-to-image";

type Mode = "idle" | "camera" | "result";

export default function PhotoboothPage() {
  const [mode, setMode] = useState<Mode>("idle");
  const [photos, setPhotos] = useState<string[]>([]);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flash, setFlash] = useState(false);
  const [isWebcamReady, setIsWebcamReady] = useState(false);
  const [sequenceStarted, setSequenceStarted] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const webcamRef = useRef<Webcam>(null);
  const sequenceRef = useRef<{ active: boolean }>({ active: false });
  const stripRef = useRef<HTMLDivElement>(null);

  const handleStart = () => {
    setMode("camera");
    setPhotos([]);
    setIsWebcamReady(false);
    setSequenceStarted(false);
  };

  useEffect(() => {
    if (mode === "camera" && isWebcamReady && !sequenceStarted) {
      setSequenceStarted(true);
      startSequence();
    }
  }, [mode, isWebcamReady, sequenceStarted]);

  const startSequence = async () => {
    sequenceRef.current.active = true;
    for (let i = 0; i < 3; i++) {
      if (!sequenceRef.current.active) return;
      
      const waitTime = i === 0 ? 3 : 5;
      
      for (let s = waitTime; s > 0; s--) {
        if (!sequenceRef.current.active) return;
        setCountdown(s);
        await new Promise(r => setTimeout(r, 1000));
      }
      
      if (!sequenceRef.current.active) return;
      setCountdown(null);
      
      setFlash(true);
      const src = webcamRef.current?.getScreenshot();
      if (src) {
        setPhotos(prev => [...prev, src]);
      }
      await new Promise(r => setTimeout(r, 150));
      setFlash(false);
    }
    
    if (sequenceRef.current.active) {
      await new Promise(r => setTimeout(r, 500));
      setMode("result");
    }
  };

  useEffect(() => {
    return () => {
      sequenceRef.current.active = false;
    };
  }, []);

  const retake = () => {
    sequenceRef.current.active = false;
    setMode("idle");
    setPhotos([]);
    setCountdown(null);
    setFlash(false);
  };

  const downloadImage = async () => {
    if (!stripRef.current || photos.length === 0) return;
    try {
      setIsDownloading(true);
      const dataUrl = await htmlToImage.toJpeg(stripRef.current, { quality: 1, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = "hihi-photobooth.jpg";
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.error("Failed to export image", e);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dcf8e1] via-[#c6f1d2] to-[#a2e0b5] flex items-center justify-center p-4 sm:p-8 relative overflow-hidden font-sans">
      
      {/* Decorative Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[35rem] h-[35rem] bg-blue-400/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-teal-400/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Modern Back Button */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 z-30">
        <Link 
          href="/" 
          className="flex items-center gap-2 px-5 py-2.5 bg-white/60 hover:bg-white backdrop-blur-xl border border-white/50 shadow-sm hover:shadow-lg rounded-full transition-all duration-300 text-blue-700 font-bold group"
        >
          <FiChevronLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
          <span>Back</span>
        </Link>
      </div>

      <div className="w-full max-w-4xl h-[90vh] md:h-[85vh] bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] rounded-[3rem] p-6 md:p-10 relative z-10 transition-all duration-500 flex flex-col items-center">
        
        {/* Title always at the top to prevent layout shift */}
        <div className="w-full flex-col flex items-center justify-center shrink-0 mb-4 h-16">
           <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500 tracking-tight drop-shadow-sm">
             Photobooth
           </h1>
        </div>

        {/* State: IDLE */}
        {mode === "idle" && (
          <div className="w-full flex-1 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 animate-in fade-in min-h-0">
            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-teal-700/80 font-bold tracking-widest uppercase mb-3 text-sm md:text-base">Experience The</span>
              <p className="text-slate-700 text-lg md:text-xl font-medium leading-relaxed bg-white/30 p-4 rounded-2xl backdrop-blur-sm border border-white/50 shadow-sm">
                Strike a pose! Get ready for 3 quick shots (3s & 5s interval) to create your perfect photo strip memory.
              </p>
            </div>

            <div className="flex-1 flex justify-center w-full relative">
              <div className="absolute inset-0 bg-blue-400/20 blur-3xl rounded-full scale-75 pointer-events-none -z-10" />

              <div className="w-[200px] sm:w-[260px] p-6 border border-white/60 rounded-[2.5rem] flex flex-col gap-6 bg-white/50 backdrop-blur-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] relative transition-transform duration-500 hover:-translate-y-2 hover:rotate-1 group">
                <div className="w-full aspect-[4/3] bg-white rounded-2xl border border-white flex items-center justify-center"></div>
                <div className="w-full aspect-[4/3] bg-white rounded-2xl border border-white flex items-center justify-center"></div>
                <button onClick={handleStart} className="w-full aspect-[4/3] bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl border border-blue-400 shadow-xl flex items-center justify-center hover:scale-[1.03] active:scale-95 transition-all outline-none group/btn cursor-pointer">
                  <span className="font-black text-4xl text-white tracking-wider group-hover/btn:scale-110 transition-transform">Go!</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* State: CAMERA */}
        {mode === "camera" && (
          <div className="w-full flex-1 flex flex-col items-center relative z-10 animate-in fade-in zoom-in duration-300 min-h-0 overflow-hidden">
            <h2 className="text-2xl font-bold text-blue-800 mb-4 drop-shadow-sm text-center shrink-0 h-8">
               {photos.length === 0 ? "Get ready!" : `Nice shot! ${photos.length}/3`}
            </h2>
            
            {/* Limit height strictly so it NEVER pushes container out of bounds */}
            <div className="w-full max-w-[500px] flex-1 min-h-0 bg-black/80 rounded-[2rem] overflow-hidden border-[4px] border-white shadow-2xl relative">
              <Webcam
                audio={false}
                ref={webcamRef}
                mirrored={true}
                screenshotFormat="image/jpeg"
                videoConstraints={{ facingMode: "user", aspectRatio: 4/3 }}
                onUserMedia={() => setIsWebcamReady(true)}
                className={`w-full h-full object-cover transition-opacity duration-1000 origin-center ${isWebcamReady ? 'opacity-100' : 'opacity-0'}`}
              />
              
              {!isWebcamReady && (
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin opacity-50"></div>
                 </div>
              )}

              {/* Countdown overlay */}
              {countdown !== null && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                  <span className="text-[8rem] md:text-[12rem] font-bold text-white drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)] animate-pulse will-change-transform">
                    {countdown}
                  </span>
                </div>
              )}

              {/* Flash overlay */}
              <div className={`absolute inset-0 bg-white transition-opacity duration-100 pointer-events-none z-50 ${flash ? 'opacity-100' : 'opacity-0'}`} />
            </div>
            
            {/* Indicator of shots taken */}
            <div className="mt-6 flex gap-6 shrink-0 h-4 items-center">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`w-4 h-4 rounded-full transition-all duration-300 ${photos.length > i ? 'bg-blue-500 scale-125 shadow-md' : 'bg-white border-2 border-blue-200'}`} />
              ))}
            </div>
            
            <button onClick={retake} className="mt-6 px-10 py-3 bg-white/60 hover:bg-white backdrop-blur-md rounded-full shadow border border-white/50 text-blue-700 font-bold transition-all shrink-0">
              Cancel
            </button>
          </div>
        )}

        {/* State: RESULT */}
        {mode === "result" && (
          <div className="w-full flex-1 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 relative z-10 animate-in fade-in duration-500 min-h-0">
            
            {/* Scrollable Container replacing the single image container from Selfie */}
            <div className="w-full max-w-[400px] h-full bg-white rounded-[2rem] p-3 border-2 border-blue-200 shadow-2xl relative flex flex-col overflow-hidden shrink-0">
               <div className="w-full h-full overflow-y-scroll overflow-x-hidden pr-2 rounded-[1rem]">
                  
                  {/* The downloaded Strip Content - Clean Solid White Background */}
                  <div 
                    ref={stripRef}
                    className="w-full flex flex-col gap-4 bg-white"
                  >
                     {photos.map((src, idx) => (
                        <div key={idx} className="w-full aspect-[4/3] bg-slate-100 flex items-center justify-center overflow-hidden rounded-[1rem] border border-blue-50 shadow-sm relative">
                           <img src={src} className="w-full h-full object-cover" />
                        </div>
                     ))}
                     
                  </div>

               </div>
            </div>

            {/* Action Buttons precisely identical to Selfie result layout */}
            <div className="flex flex-col gap-4 w-full md:w-[200px] shrink-0">
              <button 
                onClick={retake} 
                className="w-full py-4 px-6 bg-white border-2 border-[#4383e2] rounded-[1rem] text-[#286fd9] font-bold hover:bg-blue-50 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all flex items-center justify-start gap-4 text-lg">
                <FiRefreshCcw size={20} /> <span className="flex-1 text-left">Retake</span>
              </button>

              <button 
                onClick={downloadImage} 
                disabled={isDownloading}
                className={`w-full py-4 px-6 bg-white border-2 border-[#4383e2] rounded-[1rem] text-[#286fd9] font-bold hover:bg-blue-50 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all flex items-center justify-start gap-4 text-lg ${isDownloading ? 'opacity-70 pointer-events-none' : ''}`}>
                <FiDownload size={20} /> <span className="flex-1 text-left">{isDownloading ? 'Saving...' : 'Download'}</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
