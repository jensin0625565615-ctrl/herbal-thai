import React, { useState } from 'react';
import { HerbalCategory, HerbalRecipe, ImageCategory } from '../types';
import {
  X,
  Share2,
  Printer,
  QrCode,
  Check,
  AlertTriangle,
  ShieldCheck,
  BookOpen,
  Utensils,
  HeartPulse,
  Info,
  Clock,
  User,
  ExternalLink,
  MessageCircle,
  Facebook,
  Tag,
  Download,
  FileText,
  Camera,
  Trash2,
  Image as ImageIcon
} from 'lucide-react';
import { HealthWarningBanner } from './HealthWarningBanner';
import { QrCodeModal } from './QrCodeModal';
import { PdfExportModal } from './PdfExportModal';
import { normalizeRecipeImages, getRecipeCoverImage, getHerbImageByContext } from '../utils/helpers';

interface RecipeDetailModalProps {
  recipe: HerbalRecipe | null;
  categories: HerbalCategory[];
  onClose: () => void;
  onEditRecipe?: (recipe: HerbalRecipe) => void;
  onDeleteRecipe?: (recipeId: string) => void;
  onOpenAuthModal?: () => void;
  canEdit?: boolean;
}

export const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({
  recipe,
  categories,
  onClose,
  onEditRecipe,
  onDeleteRecipe,
  onOpenAuthModal,
  canEdit = false
}) => {
  const [showQrModal, setShowQrModal] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<ImageCategory | 'all'>('all');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!recipe) return null;

  const category = categories.find((c) => c.id === recipe.category_id);
  const categoryName = category ? category.name : 'ทั่วไป';
  const shareUrl = `${window.location.origin}/?recipe=${recipe.id}#recipe-${recipe.id}`;

  const normalizedImages = normalizeRecipeImages(recipe.images);
  const filteredGallery = selectedGalleryCategory === 'all'
    ? normalizedImages
    : normalizedImages.filter((img) => img.category === selectedGalleryCategory);

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleLineShare = () => {
    const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(
      shareUrl
    )}&text=${encodeURIComponent('ตำรับยาสมุนไพรไทย: ' + recipe.recipe_name)}`;
    window.open(lineUrl, '_blank');
  };

  const handleFacebookShare = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(fbUrl, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fade-in">
      {/* Modal Card Box */}
      <div className="bg-[#F7F5EA] rounded-2xl max-w-4xl w-full my-auto max-h-[92vh] flex flex-col shadow-2xl border border-slate-300 overflow-hidden text-slate-800">
        
        {/* Sticky Header Bar */}
        <div className="bg-[#2E7D32] text-white px-4 sm:px-6 py-3.5 flex items-center justify-between shrink-0 border-b border-emerald-800">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
            <span className="bg-emerald-900/80 px-2.5 py-1 rounded-lg text-emerald-200 border border-emerald-700/60 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-[#C8A951]" />
              {categoryName}
            </span>
            {recipe.is_verified_sample && (
              <span className="bg-[#C8A951] text-[#263238] font-bold text-[10px] px-2 py-0.5 rounded-md flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                VERIFIED SAMPLE
              </span>
            )}
          </div>

          {/* Quick Action Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {canEdit && onEditRecipe ? (
              <button
                onClick={() => onEditRecipe(recipe)}
                className="px-3 py-1 bg-[#C8A951] hover:bg-amber-500 text-[#263238] text-xs font-bold rounded-lg transition-all cursor-pointer shadow-xs flex items-center gap-1"
              >
                <span>แก้ไขตำรับ</span>
              </button>
            ) : onOpenAuthModal ? (
              <button
                onClick={onOpenAuthModal}
                className="px-3 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-bold rounded-lg transition-all cursor-pointer shadow-xs flex items-center gap-1"
                title="เข้าสู่ระบบผู้ดูแลระบบเพื่อทำการแก้ไขตำรับยา"
              >
                <span>🔒 เข้าสู่สิทธิ์ Admin เพื่อแก้ไข</span>
              </button>
            ) : null}

            {onDeleteRecipe && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="p-1.5 rounded-lg bg-rose-800 hover:bg-rose-700 text-rose-100 transition-colors cursor-pointer"
                title="ลบตำรับยาสมุนไพร"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setShowPdfModal(true)}
              className="px-3 py-1 bg-[#C8A951] hover:bg-amber-500 text-[#263238] text-xs font-bold rounded-lg transition-all cursor-pointer shadow-xs flex items-center gap-1"
              title="ส่งออกเอกสาร PDF"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>พิมพ์/PDF</span>
            </button>

            <button
              onClick={() => setShowQrModal(true)}
              className="p-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 transition-colors"
              title="แสดง QR Code"
            >
              <QrCode className="w-4 h-4" />
            </button>

            <button
              onClick={handlePrint}
              className="p-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 transition-colors hidden sm:block"
              title="พิมพ์ตำรับยา"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-emerald-900 hover:bg-rose-700 text-white transition-colors"
              title="ปิด"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Health Warning Top Notification */}
          <HealthWarningBanner compact />

          {/* 1. Recipe Title & Main Hero Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="lg:col-span-7 space-y-3">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {recipe.recipe_name}
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {recipe.short_description}
              </p>

              {/* Share Toolbar */}
              <div className="pt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400 font-medium mr-1">แชร์ตำรับนี้:</span>
                <button
                  onClick={handleLineShare}
                  className="px-3 py-1.5 bg-[#00B900] hover:bg-[#009900] text-white font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  LINE
                </button>
                <button
                  onClick={handleFacebookShare}
                  className="px-3 py-1.5 bg-[#1877F2] hover:bg-[#1260c4] text-white font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  Facebook
                </button>
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-300"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'คัดลอกแล้ว' : 'คัดลอกลิงก์'}</span>
                </button>
              </div>
            </div>

            {/* Main Image */}
            <div className="lg:col-span-5 h-52 sm:h-60 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 relative">
              <img
                src={getRecipeCoverImage(recipe.images, recipe)}
                alt={recipe.recipe_name}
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
          </div>

          {/* 2. Benefits Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
            <h3 className="font-bold text-base text-[#2E7D32] flex items-center gap-2">
              <HeartPulse className="w-5 h-5 text-[#2E7D32]" />
              <span>สรรพคุณทางการแพทย์แผนไทย</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {recipe.benefits.map((b, i) => (
                <div
                  key={i}
                  className="bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-medium flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]"></span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Ingredients & Quantities Table */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-base text-[#2E7D32] flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#2E7D32]" />
              <span>ส่วนผสมและอัตราส่วน (Ingredients)</span>
            </h3>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm text-slate-700">
                <thead className="bg-emerald-900 text-white uppercase text-[11px] font-semibold tracking-wider">
                  <tr>
                    <th className="px-4 py-3">สมุนไพร / ส่วนประกอบ</th>
                    <th className="px-4 py-3 text-center">ปริมาณ</th>
                    <th className="px-4 py-3">หน่วย</th>
                    <th className="px-4 py-3">หมายเหตุเพิ่มเติม</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {recipe.ingredients.map((ing, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                      <td className="px-4 py-3 font-semibold text-slate-900">{ing.herb_name}</td>
                      <td className="px-4 py-3 text-center font-bold text-emerald-800">{ing.quantity}</td>
                      <td className="px-4 py-3 text-slate-600">{ing.unit}</td>
                      <td className="px-4 py-3 text-slate-500 italic">{ing.note || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Preparation Method & Dosage */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Preparation */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <h3 className="font-bold text-base text-[#2E7D32] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#2E7D32]" />
                <span>วิธีเตรียมและวิธีปรุงยา</span>
              </h3>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-xl border border-slate-200">
                {recipe.preparation_method}
              </p>
            </div>

            {/* Dosage */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <h3 className="font-bold text-base text-[#2E7D32] flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#2E7D32]" />
                <span>วิธีรับประทาน / วิธีใช้</span>
              </h3>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed whitespace-pre-line bg-emerald-50/60 p-4 rounded-xl border border-emerald-200 text-emerald-950 font-medium">
                {recipe.dosage}
              </p>
            </div>
          </div>

          {/* 5. Precautions, Contraindications & Drug Interactions */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-5">
            <h3 className="font-bold text-base text-amber-900 flex items-center gap-2 border-b border-slate-100 pb-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span>ข้อห้าม ข้อควรระวัง และกลุ่มบุคคลที่ต้องระมัดระวังพิเศษ</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Contraindications (Red) */}
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-xs sm:text-sm text-rose-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-600"></span>
                  ข้อห้ามใช้ (Contraindications)
                </h4>
                {recipe.contraindications && recipe.contraindications.length > 0 ? (
                  <ul className="list-disc list-inside text-xs sm:text-sm text-rose-950 space-y-1">
                    {recipe.contraindications.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-rose-700 italic">ไม่มีข้อมูลข้อห้ามใช้รุนแรงระบุไว้</p>
                )}
              </div>

              {/* Warnings (Amber) */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-xs sm:text-sm text-amber-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  ข้อควรระวัง (Warnings)
                </h4>
                {recipe.warnings && recipe.warnings.length > 0 ? (
                  <ul className="list-disc list-inside text-xs sm:text-sm text-amber-950 space-y-1">
                    {recipe.warnings.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-amber-700 italic">ไม่มีข้อมูลข้อควรระวังเพิ่มเติม</p>
                )}
              </div>
            </div>

            {/* Drug Interactions */}
            {recipe.drug_interactions && (
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-xs sm:text-sm text-orange-950 space-y-1">
                <span className="font-bold text-orange-900 block">
                  ปฏิกิริยาร่วมกับยาอื่น (Drug Interactions):
                </span>
                <p>{recipe.drug_interactions}</p>
              </div>
            )}

            {/* Special Groups */}
            {recipe.special_groups && recipe.special_groups.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="text-xs font-semibold text-slate-700">
                  กลุ่มบุคคลที่ควรระมัดระวังในการใช้งาน:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {recipe.special_groups.map((group, i) => (
                    <span
                      key={i}
                      className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-lg border border-slate-300 font-medium"
                    >
                      ⚠️ {group}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 6. Source & Reference Information */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 text-xs sm:text-sm text-slate-700">
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#C8A951]" />
              <span>แหล่งอ้างอิงและประวัติข้อมูล</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="space-y-1">
                <div>
                  <strong className="text-slate-900">ประเภทแหล่งข้อมูล: </strong>
                  <span>{recipe.source_type?.join(', ') || 'ไม่ระบุ'}</span>
                </div>
                <div>
                  <strong className="text-slate-900">ชื่อแหล่งอ้างอิง: </strong>
                  <span>{recipe.source_name || 'ไม่ระบุ'}</span>
                </div>
                {recipe.source_url && (
                  <div className="pt-1">
                    <a
                      href={recipe.source_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#2E7D32] hover:underline font-semibold flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      เปิดอ่านอ้างอิงต้นทาง
                    </a>
                  </div>
                )}
              </div>

              <div className="space-y-1 border-t md:border-t-0 md:border-l border-slate-200 pt-3 md:pt-0 md:pl-4 text-xs text-slate-500">
                <div>
                  <strong>บันทึกข้อมูลโดย:</strong> {recipe.created_by}
                </div>
                <div>
                  <strong>วันที่สร้าง:</strong> {new Date(recipe.created_at).toLocaleDateString('th-TH')}
                </div>
                <div>
                  <strong>อัปเดตล่าสุด:</strong> {new Date(recipe.updated_at).toLocaleDateString('th-TH')}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-100 px-6 py-3 border-t border-slate-200 flex items-center justify-end shrink-0 text-xs text-slate-500">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl transition-colors cursor-pointer"
          >
            ปิดหน้าต่าง
          </button>
        </div>

      </div>

      {/* QR Modal Popover */}
      {showQrModal && <QrCodeModal recipe={recipe} onClose={() => setShowQrModal(false)} />}

      {/* PDF Export Modal */}
      {showPdfModal && (
        <PdfExportModal
          isOpen={showPdfModal}
          onClose={() => setShowPdfModal(false)}
          recipe={recipe}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-slate-800">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900">ยืนยันการลบตำรับยา</h3>
                <p className="text-xs text-slate-500">การดำเนินการนี้ไม่สามารถย้อนกลับได้</p>
              </div>
            </div>

            <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
              คุณต้องการลบตำรับยา <strong className="text-rose-700">"{recipe.recipe_name}"</strong> ออกจากระบบใช่หรือไม่?
            </p>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs sm:text-sm hover:bg-slate-100 transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onDeleteRecipe) {
                    onDeleteRecipe(recipe.id);
                  }
                  setShowDeleteConfirm(false);
                  onClose();
                }}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>ยืนยันการลบ</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
