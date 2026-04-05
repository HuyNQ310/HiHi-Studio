"use client";

import Link from "next/link";
import { FiChevronLeft, FiCamera, FiRefreshCcw, FiEdit2, FiDownload, FiCornerUpLeft } from "react-icons/fi";
import { useState, useRef, useCallback } from "react";
import Webcam from "react-webcam";
import Cropper from "react-easy-crop";
import getCroppedImg from "@/utils/cropImage";

type Mode = "idle" | "camera" | "result" | "edit";

export default function SelfiePage() {
  const [mode, setMode] = useState<Mode>("idle");
  const [photo, setPhoto] = useState<string | null>(null);
  const [rawPhoto, setRawPhoto] = useState<string | null>(null);
  
  // Cropper states
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const webcamRef = useRef<Webcam>(null);

  const startCamera = () => setMode("camera");

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setRawPhoto(imageSrc);
      setPhoto(imageSrc);
      setMode("result");
    }
  }, [webcamRef]);

  const retake = () => {
    setRawPhoto(null);
    setPhoto(null);
    setMode("idle");
  };

  const startEdit = () => {
    setMode("edit");
  };

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const saveCrop = async () => {
    try {
      if (rawPhoto && croppedAreaPixels) {
        const croppedImage = await getCroppedImg(rawPhoto, croppedAreaPixels);
        if (croppedImage) {
          setPhoto(croppedImage);
          setMode("result");
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const downloadImage = () => {
    if (!photo) return;
    const link = document.createElement("a");
    link.href = photo;
    link.download = "hihi-selfie.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dcf8e1] via-[#c6f1d2] to-[#a2e0b5] flex items-center justify-center p-4 sm:p-8 relative overflow-hidden font-sans">
      
      {/* Decorative Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-blue-400/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[35rem] h-[35rem] bg-teal-400/20 rounded-full blur-[100px] pointer-events-none" />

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

      <div className="w-full max-w-4xl min-h-[75vh] bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] rounded-[3rem] flex flex-col items-center justify-center p-8 md:p-12 relative z-10 transition-all duration-500">
        
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500 mb-8 md:mb-12 tracking-tight pb-2 drop-shadow-sm">
          Selfie
        </h1>

        {/* State: IDLE */}
        {mode === "idle" && (
          <div className="w-full max-w-[400px] relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-teal-300 blur-2xl opacity-30 rounded-[3rem] pointer-events-none" />
            
            <div className="w-full aspect-[4/3] bg-white/80 backdrop-blur-md border border-white shadow-xl rounded-[2.5rem] flex flex-col items-center justify-center gap-8 relative z-10 transition-transform duration-500 hover:scale-[1.02]">
              <div className="p-8 bg-blue-50/50 rounded-[2rem] shadow-inner border border-blue-100/50">
                <FiCamera className="text-blue-600 w-20 h-20 md:w-28 md:h-28 drop-shadow-sm" strokeWidth={1.2} />
              </div>
              
              <button 
                onClick={startCamera}
                className="relative overflow-hidden group px-14 py-4 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full shadow-[0_10px_20px_-10px_rgba(37,99,235,0.6)] hover:shadow-[0_15px_30px_-10px_rgba(37,99,235,0.7)] hover:-translate-y-1 transition-all duration-300">
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative font-bold text-xl text-white tracking-wide">Start</span>
              </button>
            </div>
          </div>
        )}

        {/* State: CAMERA */}
        {mode === "camera" && (
          <div className="w-full max-w-[600px] flex flex-col items-center w-full relative z-10 animate-in fade-in zoom-in duration-300">
            <div className="w-full aspect-[4/3] bg-black/80 rounded-[2.5rem] overflow-hidden border-[4px] border-white shadow-2xl relative">
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={{ facingMode: "user", aspectRatio: 4/3 }}
                className="w-full h-full object-cover transform -scale-x-100" // Mirror effect for selfie
              />
            </div>
            <button 
              onClick={capture}
              className="mt-8 relative overflow-hidden group px-12 py-4 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full shadow-xl hover:-translate-y-1 transition-all duration-300 border-2 border-white">
              <span className="relative font-bold text-xl text-white tracking-wide">Capture Photo</span>
            </button>
          </div>
        )}

        {/* State: RESULT */}
        {mode === "result" && photo && (
          <div className="w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 relative z-10 animate-in fade-in duration-500">
            {/* Image Preview */}
            <div className="w-full max-w-[550px] aspect-[4/3] bg-white rounded-[2rem] p-3 border-2 border-blue-200 shadow-2xl">
              {/* Note: mirror effect isn't needed here if the initial capture already flipped it, but react-webcam screenshot gets raw feed. Actually, we render it as is. */}
              <img src={photo} alt="Captured preview" className="w-full h-full object-cover rounded-[1.5rem]" />
            </div>

            {/* Action Buttons exactly like sketch */}
            <div className="flex flex-col gap-5 w-full md:w-[200px]">
              <button onClick={retake} className="w-full py-4 px-6 bg-white border-2 border-[#4383e2] rounded-[1rem] text-[#286fd9] font-bold hover:bg-blue-50 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all flex items-center justify-start gap-4 text-lg">
                <FiRefreshCcw size={20} /> <span className="flex-1 text-left">Retake</span>
              </button>
              <button onClick={startEdit} className="w-full py-4 px-6 bg-white border-2 border-[#4383e2] rounded-[1rem] text-[#286fd9] font-bold hover:bg-blue-50 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all flex items-center justify-start gap-4 text-lg">
                <FiEdit2 size={20} /> <span className="flex-1 text-left">Edit</span>
              </button>
              <button onClick={downloadImage} className="w-full py-4 px-6 bg-white border-2 border-[#4383e2] rounded-[1rem] text-[#286fd9] font-bold hover:bg-blue-50 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all flex items-center justify-start gap-4 text-lg">
                <FiDownload size={20} /> <span className="flex-1 text-left">Download</span>
              </button>
              {rawPhoto && photo !== rawPhoto && (
                <button onClick={() => setPhoto(rawPhoto)} className="w-full py-4 px-6 bg-white border-2 border-amber-500 rounded-[1rem] text-amber-600 font-bold hover:bg-amber-50 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all flex items-center justify-start gap-4 text-lg">
                  <FiCornerUpLeft size={20} /> <span className="flex-1 text-left">Undo Edit</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* State: EDIT */}
        {mode === "edit" && rawPhoto && (
          <div className="w-full flex-1 min-h-[450px] max-w-[600px] flex flex-col items-center relative z-10 animate-in fade-in zoom-in duration-300">
            <div className="w-full min-h-[350px] h-full flex-1 relative bg-slate-900 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl">
               <Cropper
                  image={rawPhoto}
                  crop={crop}
                  zoom={zoom}
                  aspect={4 / 3}
                  onCropChange={setCrop}
                  onCropComplete={onCropComplete}
                  onZoomChange={setZoom}
               />
            </div>
            
            {/* Zoom Slider */}
            <div className="w-full mt-6 px-4 flex items-center gap-4">
               <span className="text-slate-700 font-bold">Zoom</span>
               <input 
                  type="range"
                  value={zoom}
                  min={1}
                  max={3}
                  step={0.1}
                  aria-labelledby="Zoom"
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
               />
            </div>

            <div className="flex gap-6 mt-8 w-full max-w-[400px]">
              <button onClick={() => setMode("result")} className="flex-1 py-3 bg-white border-2 border-slate-300 rounded-full text-slate-600 font-bold hover:bg-slate-50 transition-all">
                Cancel
              </button>
              <button onClick={saveCrop} className="flex-1 py-3 bg-blue-500 border border-blue-500 rounded-full text-white font-bold hover:bg-blue-600 shadow-lg transition-all">
                Save
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
