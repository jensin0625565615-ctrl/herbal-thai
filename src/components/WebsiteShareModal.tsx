import React, { useState } from 'react';
import { X, Copy, Check, QrCode, Share2, Download, Upload, RefreshCw } from 'lucide-react';
import { store } from '../services/store';

interface WebsiteShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WebsiteShareModal: React.FC<WebsiteShareModalProps> = ({
  isOpen,
  onClose
}) => {
  const [copiedDataLink, setCopiedDataLink] = useState(false);
  const [copiedSimpleLink, setCopiedSimpleLink] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const simpleUrl = window.location.origin || window.location.href;
  const fullDataUrl = store.getShareableDataUrl();
  const siteTitle = 'คลังข้อมูลตำรับยาสมุนไพรไทย - Thai Herbal Knowledge Center';
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(fullDataUrl)}`;

  const handleCopyDataLink = () => {
    navigator.clipboard.writeText(fullDataUrl).then(() => {
      setCopiedDataLink(true);
      setTimeout(() => setCopiedDataLink(false), 2500);
    }).catch(() => {
      const textArea = document.createElement('textarea');
      textArea.value = fullDataUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedDataLink(true);
      setTimeout(() => setCopiedDataLink(false), 2500);
    });
  };

  const handleCopySimpleLink = () => {
    navigator.clipboard.writeText(simpleUrl).then(() => {
      setCopiedSimpleLink(true);
      setTimeout(() => setCopiedSimpleLink(false), 2500);
    });
  };

  const handleExportJson = () => {
    const pkg = store.exportDataPackage();
    const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thai_herbal_recipes_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonText = event.target?.result as string;
        const parsed = JSON.parse(jsonText);
        store.importDataPackage(parsed);
        setImportStatus('นำเข้าข้อมูลสำเร็จแล้ว!');
        setTimeout(() => setImportStatus(null), 3000);
      } catch (err) {
        setImportStatus('ไฟล์ไม่ถูกต้อง กรุณาเลือกไฟล์ JSON ของตำรับยา');
        setTimeout(() => setImportStatus(null), 3000);
      }
    };
    reader.readAsText(file);
  };

  const lineShareUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(fullDataUrl)}`;
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullDataUrl)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-emerald-100 relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#2E7D32] to-[#1e5221] p-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-[#C8A951]" />
            </div>
            <div>
              <h3 className="font-bold text-base leading-tight">แชร์เว็บไซต์ & ซิงค์ข้อมูลตำรับยา</h3>
              <p className="text-xs text-emerald-100 font-light mt-0.5">ส่งต่อข้อมูลตำรับยาอัปเดตล่าสุดให้เพื่อนหรือลูกค้าเปิดดูได้ทันที</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 overflow-y-auto">
          {importStatus && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl text-center animate-fadeIn">
              {importStatus}
            </div>
          )}

          {/* Recommended Option: Data Link */}
          <div className="p-4 bg-emerald-50/80 border-2 border-emerald-500/30 rounded-2xl space-y-2 relative">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold">
                ⭐ แนะนำสำหรับส่งให้เพื่อน
              </span>
              {copiedDataLink && <span className="text-emerald-700 font-bold text-xs animate-bounce">✓ คัดลอกสำเร็จ!</span>}
            </div>
            <h4 className="text-xs font-bold text-stone-800">
              ลิงก์แชร์พร้อมข้อมูลตำรับยาอัปเดตล่าสุด
            </h4>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              เมื่อเพื่อนกดเปิดลิงก์นี้ ระบบจะดึงข้อมูลตำรับยาทั้งหมดที่คุณเพิ่มหรือแก้ไขเข้าไปแสดงผลในเครื่องของเพื่อนทันที
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleCopyDataLink}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                  copiedDataLink
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#2E7D32] hover:bg-[#236327] text-white'
                }`}
              >
                {copiedDataLink ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>คัดลอกลิงก์ข้อมูลล่าสุดแล้ว!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>คัดลอกลิงก์แชร์พร้อมข้อมูลอัปเดต</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Share Buttons */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-700">แชร์ผ่านโซเชียลมีเดีย</label>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={lineShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#00B900] hover:bg-[#009900] text-white py-2.5 px-4 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.608.391.084.922.258 1.057.592.121.303.079.778.039 1.085l-.171 1.027c-.053.303-.242 1.186 1.039.647 1.281-.54 6.911-4.069 9.428-6.967 1.739-1.907 2.572-3.843 2.572-6.002z" />
                </svg>
                <span>ส่งเข้า LINE</span>
              </a>

              <a
                href={facebookShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white py-2.5 px-4 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>แชร์ลง Facebook</span>
              </a>
            </div>
          </div>

          {/* Backup / Export / Import Data */}
          <div className="pt-2 border-t border-stone-100 space-y-2">
            <label className="text-xs font-bold text-stone-700 flex items-center justify-between">
              <span>สำรอง & นำเข้าไฟล์ข้อมูล (Backup / Import)</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleExportJson}
                className="py-2 px-3 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>ดาวน์โหลดไฟล์ (.json)</span>
              </button>

              <label className="py-2 px-3 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>นำเข้าไฟล์ (.json)</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportJsonFile}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Simple Link Option */}
          <div className="space-y-1 pt-1 border-t border-stone-100">
            <label className="text-xs text-stone-500 font-semibold flex items-center justify-between">
              <span>หรือ คัดลอกลิงก์หน้าแรกทั่วไป</span>
              {copiedSimpleLink && <span className="text-emerald-600 text-[11px]">คัดลอกแล้ว</span>}
            </label>
            <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-xl p-2 pl-3">
              <input
                type="text"
                readOnly
                value={simpleUrl}
                className="bg-transparent text-xs text-stone-600 w-full focus:outline-hidden font-mono"
              />
              <button
                onClick={handleCopySimpleLink}
                className="px-2.5 py-1 bg-stone-200 hover:bg-stone-300 text-stone-700 rounded-lg text-xs font-bold cursor-pointer transition-colors shrink-0"
              >
                คัดลอก
              </button>
            </div>
          </div>

          {/* QR Code Section Toggle */}
          <div className="border-t border-stone-100 pt-3">
            <button
              onClick={() => setShowQr(!showQr)}
              className="w-full py-2 px-3 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-[#2E7D32]" />
              <span>{showQr ? 'ซ่อน QR Code สแกนเข้าสู่ระบบ' : 'แสดง QR Code ให้สแกนเข้าสู่ระบบ'}</span>
            </button>

            {showQr && (
              <div className="mt-4 p-4 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col items-center justify-center animate-fadeIn text-center">
                <div className="p-3 bg-white rounded-xl shadow-md border border-stone-200 mb-2">
                  <img src={qrImageUrl} alt="QR Code" className="w-40 h-40 object-contain" />
                </div>
                <p className="text-xs font-bold text-stone-700 mt-1">{siteTitle}</p>
                <p className="text-[11px] text-stone-500">สแกนเปิดบนมือถือเพื่อโหลดข้อมูลล่าสุดได้ทันที</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-stone-50 border-t border-stone-100 text-center shrink-0">
          <button
            onClick={onClose}
            className="text-xs text-stone-500 hover:text-stone-700 font-medium cursor-pointer"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
};
