import React, { useState, useRef, useEffect } from 'react';
import { Camera, RefreshCw, Check, X, RotateCw, Image as ImageIcon, ShieldAlert, AlertTriangle } from 'lucide-react';
import { ImageCategory, RecipeImage } from '../types';

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (capturedImage: RecipeImage) => void;
  defaultCategory?: ImageCategory;
}

const CATEGORY_OPTIONS: { id: ImageCategory; label: string }[] = [
  { id: 'cover', label: 'ภาพหน้าปก' },
  { id: 'herb', label: 'ภาพสมุนไพร' },
  { id: 'ingredients', label: 'ภาพส่วนผสม' },
  { id: 'preparation', label: 'ภาพขั้นตอนการทำ' },
  { id: 'document', label: 'ภาพเอกสารต้นฉบับ' },
  { id: 'other', label: 'ภาพอื่นๆ' }
];

export const CameraModal: React.FC<CameraModalProps> = ({
  isOpen,
  onClose,
  onCapture,
  defaultCategory = 'herb'
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ImageCategory>(defaultCategory);
  const [rotation, setRotation] = useState<number>(0);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen && !capturedUrl) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, facingMode]);

  const startCamera = async () => {
    setCameraError(null);
    setIsInitializing(true);
    try {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }

      const newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      });

      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err: any) {
      console.warn('Camera access issue:', err);
      setCameraError('ไม่สามารถเข้าถึงกล้องได้ หรืออุปกรณ์ไม่รองรับการเปิดเว็บแคมในปัจจุบัน ท่านสามารถอัปโหลดไฟล์รูปภาพแทนได้');
    } finally {
      setIsInitializing(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const handleTakeSnapshot = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      setCapturedUrl(dataUrl);
      stopCamera();
    }
  };

  const handleRetake = () => {
    setCapturedUrl(null);
    setRotation(0);
    startCamera();
  };

  const handleToggleCameraFacing = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  const handleRotateImage = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleConfirmImage = () => {
    if (!capturedUrl) return;

    const newImage: RecipeImage = {
      id: `cam-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      url: capturedUrl,
      storage_path: `herbal_recipes/camera/images/img-${Date.now()}.jpg`,
      filename: `photo_${selectedCategory}_${Date.now()}.jpg`,
      category: selectedCategory,
      is_cover: selectedCategory === 'cover',
      uploaded_at: new Date().toISOString(),
      uploaded_by: 'ผู้ถ่ายภาพ (Camera)'
    };

    onCapture(newImage);
    handleCloseModal();
  };

  const handleFallbackFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setCapturedUrl(event.target.result as string);
        stopCamera();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCloseModal = () => {
    stopCamera();
    setCapturedUrl(null);
    setRotation(0);
    setCameraError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#F7F5EA] rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-stone-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#2E7D32]/10 flex items-center justify-center text-[#2E7D32]">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-stone-800 text-base">ระบบถ่ายรูปสมุนไพร/เอกสาร (Camera Interface)</h3>
              <p className="text-xs text-stone-500">ถ่ายภาพสมุนไพร ส่วนผสม หรือเอกสารตำรับสดจากอุปกรณ์</p>
            </div>
          </div>
          <button
            onClick={handleCloseModal}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category selector */}
        <div className="px-6 py-3 bg-stone-100/70 border-b border-stone-200 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-bold text-stone-600 shrink-0">หมวดหมู่ภาพ:</span>
          <div className="flex gap-1.5">
            {CATEGORY_OPTIONS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#2E7D32] text-white shadow-sm'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-[#2E7D32]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Viewport Area */}
        <div className="p-6 flex-1 flex flex-col items-center justify-center min-h-[320px] bg-stone-900 relative">
          {cameraError ? (
            <div className="p-6 text-center max-w-md bg-stone-800 rounded-xl border border-stone-700 text-stone-200">
              <ShieldAlert className="w-12 h-12 text-[#C8A951] mx-auto mb-3" />
              <p className="text-sm mb-4 leading-relaxed">{cameraError}</p>
              <label className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2E7D32] text-white rounded-xl text-xs font-bold cursor-pointer hover:bg-[#256628] transition-colors shadow-md">
                <ImageIcon className="w-4 h-4" /> เลือกรูปจากคลังภาพ / ไฟล์
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFallbackFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          ) : capturedUrl ? (
            /* Preview mode */
            <div className="relative max-w-full max-h-[380px] overflow-hidden rounded-xl bg-black border border-stone-700">
              <img
                src={capturedUrl}
                alt="Captured Preview"
                style={{ transform: `rotate(${rotation}deg)` }}
                className="max-h-[380px] w-auto object-contain transition-transform duration-300"
              />
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[11px] text-white font-medium flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-green-400" /> ถ่ายภาพแล้ว
              </div>
            </div>
          ) : (
            /* Live Camera view */
            <div className="relative w-full max-w-lg aspect-video rounded-xl bg-black overflow-hidden border border-stone-800 flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              {isInitializing && (
                <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-white text-xs gap-2">
                  <RefreshCw className="w-6 h-6 animate-spin text-[#C8A951]" />
                  <span>กำลังเปิดกล้อง...</span>
                </div>
              )}
              
              {/* Target framing guide */}
              <div className="absolute inset-8 border-2 border-dashed border-white/40 rounded-xl pointer-events-none flex items-center justify-center">
                <span className="bg-black/50 text-white/80 text-[10px] px-2 py-0.5 rounded backdrop-blur">
                  จัดตำแหน่งสมุนไพรให้อยู่ในกรอบ
                </span>
              </div>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Footer controls */}
        <div className="p-4 bg-white border-t border-stone-200 flex items-center justify-between">
          {!capturedUrl ? (
            <>
              <button
                type="button"
                onClick={handleToggleCameraFacing}
                disabled={!!cameraError}
                className="p-2 text-stone-600 hover:text-stone-900 border border-stone-200 rounded-xl text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
              >
                <RefreshCw className="w-4 h-4" /> สลับกล้องหน้า/หลัง
              </button>

              <button
                type="button"
                onClick={handleTakeSnapshot}
                disabled={!!cameraError || isInitializing}
                className="px-6 py-2.5 bg-[#2E7D32] text-white font-bold text-sm rounded-xl shadow-md hover:bg-[#256628] flex items-center gap-2 transition-all disabled:opacity-50"
              >
                <Camera className="w-5 h-5" /> ถ่ายภาพ
              </button>

              <label className="p-2 text-stone-600 hover:text-stone-900 border border-stone-200 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-colors">
                <ImageIcon className="w-4 h-4" /> เลือกระบุไฟล์
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFallbackFileUpload}
                  className="hidden"
                />
              </label>
            </>
          ) : (
            <>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleRotateImage}
                  className="px-3 py-2 border border-stone-200 rounded-xl text-stone-700 text-xs font-semibold hover:bg-stone-100 flex items-center gap-1.5 transition-colors"
                >
                  <RotateCw className="w-4 h-4" /> หมุนภาพ 90°
                </button>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="px-3 py-2 border border-stone-200 rounded-xl text-stone-700 text-xs font-semibold hover:bg-stone-100 flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" /> ถ่ายใหม่
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmImage}
                className="px-6 py-2.5 bg-[#2E7D32] text-white font-bold text-sm rounded-xl shadow-md hover:bg-[#256628] flex items-center gap-2 transition-all"
              >
                <Check className="w-5 h-5" /> ยืนยันใช้ภาพนี้
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
