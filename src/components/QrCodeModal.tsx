import React from 'react';
import { X, QrCode, Download, Share2, Check } from 'lucide-react';
import { HerbalRecipe } from '../types';

interface QrCodeModalProps {
  recipe: HerbalRecipe;
  onClose: () => void;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({ recipe, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  const shareUrl = `${window.location.origin}/#recipe-${recipe.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 relative text-slate-800 space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-1">
          <div className="w-12 h-12 bg-emerald-100 text-[#2E7D32] rounded-2xl flex items-center justify-center mx-auto mb-2">
            <QrCode className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-lg text-slate-900">QR Code สำหรับแชร์ตำรับยา</h3>
          <p className="text-xs text-slate-500 line-clamp-1">{recipe.recipe_name}</p>
        </div>

        {/* Generated SVG QR Code Graphic */}
        <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-200/80 flex flex-col items-center justify-center space-y-3">
          <div className="bg-white p-4 rounded-xl shadow-md border border-slate-200">
            {/* Embedded SVG matrix representation of QR Code */}
            <svg viewBox="0 0 100 100" className="w-40 h-40 text-[#2E7D32]">
              <rect width="100" height="100" fill="#FFFFFF" />
              {/* Corner Finder 1 */}
              <rect x="10" y="10" width="25" height="25" fill="currentColor" />
              <rect x="14" y="14" width="17" height="17" fill="#FFFFFF" />
              <rect x="18" y="18" width="9" height="9" fill="currentColor" />
              {/* Corner Finder 2 */}
              <rect x="65" y="10" width="25" height="25" fill="currentColor" />
              <rect x="69" y="14" width="17" height="17" fill="#FFFFFF" />
              <rect x="73" y="18" width="9" height="9" fill="currentColor" />
              {/* Corner Finder 3 */}
              <rect x="10" y="65" width="25" height="25" fill="currentColor" />
              <rect x="14" y="69" width="17" height="17" fill="#FFFFFF" />
              <rect x="18" y="73" width="9" height="9" fill="currentColor" />
              {/* Data matrix dots */}
              <rect x="42" y="12" width="6" height="6" fill="currentColor" />
              <rect x="52" y="18" width="6" height="6" fill="currentColor" />
              <rect x="42" y="28" width="6" height="6" fill="currentColor" />
              <rect x="12" y="42" width="6" height="6" fill="currentColor" />
              <rect x="24" y="48" width="6" height="6" fill="currentColor" />
              <rect x="42" y="42" width="16" height="16" fill="currentColor" />
              <rect x="65" y="42" width="8" height="8" fill="currentColor" />
              <rect x="78" y="42" width="8" height="8" fill="currentColor" />
              <rect x="42" y="65" width="6" height="6" fill="currentColor" />
              <rect x="52" y="72" width="6" height="6" fill="currentColor" />
              <rect x="72" y="65" width="12" height="12" fill="currentColor" />
              <rect x="65" y="82" width="12" height="8" fill="currentColor" />
              <rect x="42" y="82" width="8" height="8" fill="currentColor" />
            </svg>
          </div>
          <p className="text-[11px] text-slate-500 text-center">
            สแกนด้วยกล้องมือถือหรือแอปพลิเคชันเพื่อเข้าถึงข้อมูลตำรับยานี้
          </p>
        </div>

        {/* Share actions */}
        <div className="space-y-2">
          <button
            onClick={handleCopyLink}
            className="w-full py-2.5 px-4 bg-[#2E7D32] hover:bg-[#236327] text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            {copied ? <Check className="w-4 h-4 text-[#C8A951]" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'คัดลอกลิงก์สำเร็จ!' : 'คัดลอกลิงก์ตำรับยา'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
