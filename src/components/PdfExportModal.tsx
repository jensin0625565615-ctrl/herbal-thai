import React, { useRef } from 'react';
import { Printer, Download, Eye, X, ShieldAlert, FileText, Calendar, CheckCircle } from 'lucide-react';
import { HerbalRecipe } from '../types';
import { normalizeRecipeImages, getRecipeCoverImage, getHerbImageByContext } from '../utils/helpers';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipe: HerbalRecipe;
  actionType?: 'preview' | 'print' | 'download';
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  onClose,
  recipe,
  actionType = 'preview'
}) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !recipe) return null;

  const imagesList = normalizeRecipeImages(recipe.images);
  const coverUrl = getRecipeCoverImage(recipe.images, recipe);
  const formattedDate = new Date(recipe.updated_at || Date.now()).toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handlePrintDocument = () => {
    const printContent = printRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('โปรดอนุญาตให้เปิด Pop-up เพื่อพิมพ์เอกสาร');
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="th">
        <head>
          <meta charset="UTF-8" />
          <title>เอกสารตำรับยาสมุนไพรไทย - ${recipe.recipe_name}</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&family=Bai+Jamjuree:wght@500;600;700&display=swap" rel="stylesheet">
          <style>
            @page { size: A4 portrait; margin: 15mm; }
            body { font-family: 'Sarabun', sans-serif; background: white; color: #263238; font-size: 11pt; line-height: 1.5; }
            h1, h2, h3, h4 { font-family: 'Bai Jamjuree', sans-serif; }
            @media print {
              .no-print { display: none !important; }
              body { padding: 0; }
            }
          </style>
        </head>
        <body onload="window.print(); window.close();">
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleDownloadPdfBlob = () => {
    const printContent = printRef.current;
    if (!printContent) return;

    const htmlString = `
      <!DOCTYPE html>
      <html lang="th">
        <head>
          <meta charset="UTF-8" />
          <title>เอกสารตำรับยาสมุนไพรไทย - ${recipe.recipe_name}</title>
          <style>
            @page { size: A4 portrait; margin: 20mm; }
            body { font-family: 'Sarabun', 'Tahoma', sans-serif; padding: 20px; line-height: 1.6; color: #263238; }
            h1 { color: #2E7D32; font-size: 20pt; margin-bottom: 5px; }
            .header { border-bottom: 2px solid #2E7D32; padding-bottom: 10px; margin-bottom: 15px; }
            .badge { background: #E8F5E9; color: #2E7D32; padding: 3px 8px; border-radius: 4px; font-size: 9pt; font-weight: bold; }
            table { width: 100%; border-collapse: collapse; margin: 15px 0; }
            th, td { border: 1px solid #D6D2C4; padding: 8px; text-align: left; font-size: 10pt; }
            th { background: #F7F5EA; color: #2E7D32; }
            .warning-box { background: #FFF8E1; border: 1px solid #FFE082; padding: 10px; border-radius: 6px; margin-top: 15px; }
            .footer { margin-top: 30px; font-size: 8pt; text-align: center; color: #78909C; border-top: 1px solid #ECEFF1; pt: 10px; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `;

    const blob = new Blob([htmlString], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ตำรับยา_${recipe.recipe_name.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#F7F5EA] rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-stone-200 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#2E7D32] flex items-center justify-center text-white shadow-sm">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-stone-800 text-base leading-tight">
                เอกสารตำรับยาสมุนไพรไทย (A4 Document PDF)
              </h3>
              <p className="text-xs text-stone-500">
                ตัวอย่างรูปแบบเอกสารมาตรฐานสำหรับการพิมพ์และจัดเก็บ
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintDocument}
              className="px-4 py-2 bg-[#2E7D32] text-white font-bold text-xs rounded-xl hover:bg-[#256628] flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Printer className="w-4 h-4" /> พิมพ์เอกสาร PDF
            </button>
            <button
              onClick={handleDownloadPdfBlob}
              className="px-4 py-2 bg-[#C8A951] text-stone-900 font-bold text-xs rounded-xl hover:bg-[#b09343] flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Download className="w-4 h-4" /> ดาวน์โหลด PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF A4 Document Paper Preview */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-stone-300/60 flex justify-center">
          <div
            ref={printRef}
            className="w-full max-w-[210mm] min-h-[297mm] bg-white text-[#263238] p-8 sm:p-12 shadow-2xl border border-stone-200 rounded-sm font-sans flex flex-col justify-between"
          >
            <div>
              {/* Document Header */}
              <div className="border-b-2 border-[#2E7D32] pb-4 mb-6 flex justify-between items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#2E7D32] flex items-center justify-center text-white shrink-0 shadow">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-[#2E7D32] leading-tight">
                      คลังข้อมูลตำรับยาสมุนไพรไทย
                    </h1>
                    <p className="text-[11px] font-semibold text-stone-500 uppercase tracking-widest">
                      Thai Herbal Knowledge Center • Official Document
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block px-3 py-1 bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold rounded-full mb-1 border border-[#2E7D32]/20">
                    เอกสารรับรองระบบ v2.0
                  </span>
                  <p className="text-[10px] text-stone-400">วันที่จัดทำ: {formattedDate}</p>
                </div>
              </div>

              {/* Recipe Title Banner */}
              <div className="bg-[#F7F5EA] p-5 rounded-xl border border-stone-200 mb-6">
                <div className="flex justify-between items-start gap-2">
                  <h2 className="text-2xl font-bold text-stone-900 leading-snug">
                    {recipe.recipe_name}
                  </h2>
                </div>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  {recipe.short_description}
                </p>
              </div>

              {/* Images Grid inside PDF */}
              <div className="mb-6">
                {imagesList.length <= 1 ? (
                  <div className="w-full rounded-xl overflow-hidden border border-stone-200 h-48 bg-stone-100 shadow-xs">
                    <img
                      src={coverUrl}
                      alt="Cover"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = getHerbImageByContext(
                          recipe.recipe_name,
                          recipe.category_id,
                          recipe.ingredients,
                          recipe.short_description
                        );
                      }}
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-1 rounded-lg overflow-hidden border border-stone-200 h-32 bg-stone-100">
                      <img
                        src={coverUrl}
                        alt="Cover"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = getHerbImageByContext(
                            recipe.recipe_name,
                            recipe.category_id,
                            recipe.ingredients,
                            recipe.short_description
                          );
                        }}
                      />
                    </div>
                    {imagesList.slice(1, 3).map((img, i) => (
                      <div key={i} className="rounded-lg overflow-hidden border border-stone-200 h-32 bg-stone-100">
                        <img
                          src={img.url}
                          alt={`Herb ${i}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = getHerbImageByContext(
                              recipe.recipe_name,
                              recipe.category_id,
                              recipe.ingredients,
                              recipe.short_description
                            );
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Ingredients Table */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-[#2E7D32] mb-2 flex items-center gap-1.5 border-b border-stone-200 pb-1">
                  <span>🍃 ส่วนผสมประกอบตำรับ (Ingredients)</span>
                </h3>
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-[#E8F5E9] text-[#2E7D32] border border-stone-300">
                      <th className="p-2 border border-stone-300 w-12 text-center">ลำดับ</th>
                      <th className="p-2 border border-stone-300 font-bold">ชื่อสมุนไพร / วัตถุดิบ</th>
                      <th className="p-2 border border-stone-300 w-24 text-center">ปริมาณ</th>
                      <th className="p-2 border border-stone-300 w-24 text-center">หน่วยวัด</th>
                      <th className="p-2 border border-stone-300">หมายเหตุส่วนผสม</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recipe.ingredients.map((ing, idx) => (
                      <tr key={idx} className="border border-stone-200 hover:bg-stone-50">
                        <td className="p-2 border border-stone-200 text-center text-stone-500 font-mono">
                          {idx + 1}
                        </td>
                        <td className="p-2 border border-stone-200 font-semibold text-stone-800">
                          {ing.herb_name}
                        </td>
                        <td className="p-2 border border-stone-200 text-center font-mono font-medium">
                          {ing.quantity}
                        </td>
                        <td className="p-2 border border-stone-200 text-center">{ing.unit}</td>
                        <td className="p-2 border border-stone-200 text-stone-500 italic">
                          {ing.note || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Preparation & Dosage Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                  <h4 className="text-xs font-bold text-stone-800 mb-1.5 text-[#2E7D32]">
                    🥣 วิธีทำ / วิธีปรุงยา (Preparation Method)
                  </h4>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    {recipe.preparation_method}
                  </p>
                </div>

                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                  <h4 className="text-xs font-bold text-stone-800 mb-1.5 text-[#2E7D32]">
                    🥄 วิธีรับประทาน / ขนาดใช้ (Dosage & Use)
                  </h4>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    {recipe.dosage}
                  </p>
                </div>
              </div>

              {/* Benefits List */}
              <div className="mb-6 p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                <h4 className="text-xs font-bold text-[#2E7D32] mb-2">✨ สรรพคุณทางยา (Benefits)</h4>
                <ul className="list-disc list-inside space-y-1 text-xs text-stone-700">
                  {recipe.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

              {/* Safety, Contraindications, Warnings */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {recipe.contraindications && recipe.contraindications.length > 0 && (
                  <div className="p-3 bg-red-50/60 rounded-xl border border-red-200">
                    <h4 className="text-xs font-bold text-red-800 mb-1">🚫 ข้อห้ามใช้ (Contraindications)</h4>
                    <ul className="list-disc list-inside text-xs text-red-700 space-y-0.5">
                      {recipe.contraindications.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {recipe.warnings && recipe.warnings.length > 0 && (
                  <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-200">
                    <h4 className="text-xs font-bold text-amber-800 mb-1">⚠️ ข้อควรระวัง (Warnings)</h4>
                    <ul className="list-disc list-inside text-xs text-amber-800 space-y-0.5">
                      {recipe.warnings.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Source Reference */}
              {recipe.source_name && (
                <div className="p-3 bg-stone-100 rounded-lg text-xs text-stone-600 mb-6">
                  <span className="font-bold text-stone-700">แหล่งอ้างอิง:</span> {recipe.source_name}{' '}
                  {recipe.source_note && <span className="italic">({recipe.source_note})</span>}
                </div>
              )}
            </div>

            {/* Document Footer Warning & Page Counter */}
            <div className="border-t border-stone-200 pt-4 text-center space-y-2">
              <div className="bg-[#FFF8E1] p-3 rounded-lg border border-[#FFE082] text-[10px] text-amber-900 leading-relaxed text-left flex gap-2 items-center">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" />
                <div>
                  <strong className="block font-bold">คำเตือนด้านสุขภาพ (Health Warning)</strong>
                  ข้อมูลในเอกสารนี้จัดทำขึ้นเพื่อการศึกษาและการแพทย์แผนไทย ไม่ควรใช้แทนการวินิจฉัยหรือคำสั่งการรักษาจากแพทย์ผู้เชี่ยวชาญ
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-stone-400 pt-2">
                <span>© คลังข้อมูลตำรับยาสมุนไพรไทย — Thai Herbal Knowledge Center</span>
                <span>หน้า 1 จาก 1</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
