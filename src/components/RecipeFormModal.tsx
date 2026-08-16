import React, { useState } from 'react';
import {
  HerbalCategory,
  HerbalRecipe,
  Ingredient,
  RecipeStatus,
  RecipeImage,
  SourceType,
  SpecialGroup
} from '../types';
import {
  X,
  Plus,
  Trash2,
  Save,
  AlertCircle,
  Check,
  BookOpen,
  Utensils,
  Clock,
  HeartPulse,
  AlertTriangle,
  ShieldCheck,
  Image as ImageIcon,
  Camera,
  Upload,
  FileText,
  Sparkles,
  Eye,
  Printer
} from 'lucide-react';
import { CameraModal } from './CameraModal';
import { ImageUploadZone } from './ImageUploadZone';
import { OcrReviewModal } from './OcrReviewModal';
import { PdfExportModal } from './PdfExportModal';
import { normalizeRecipeImages, getHerbImageByContext } from '../utils/helpers';

interface RecipeFormModalProps {
  initialRecipe?: HerbalRecipe | null;
  categories: HerbalCategory[];
  onClose: () => void;
  onSave: (recipeData: any) => void;
  userRole: string;
}

export const RecipeFormModal: React.FC<RecipeFormModalProps> = ({
  initialRecipe,
  categories,
  onClose,
  onSave,
  userRole
}) => {
  // Form state initialized from initialRecipe if editing
  const [recipeName, setRecipeName] = useState(initialRecipe?.recipe_name || '');
  const [shortDescription, setShortDescription] = useState(initialRecipe?.short_description || '');
  const [categoryId, setCategoryId] = useState(initialRecipe?.category_id || (categories[0]?.id || ''));
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [customCategoryName, setCustomCategoryName] = useState('');

  // Ingredients repeater state
  const [ingredients, setIngredients] = useState<Ingredient[]>(
    initialRecipe?.ingredients || [{ herb_name: '', quantity: '', unit: '', note: '' }]
  );

  const [preparationMethod, setPreparationMethod] = useState(initialRecipe?.preparation_method || '');
  const [dosage, setDosage] = useState(initialRecipe?.dosage || '');

  // Benefits tags
  const [benefitsText, setBenefitsText] = useState(initialRecipe?.benefits?.join(', ') || '');

  // Contraindications & Warnings
  const [contraindicationsText, setContraindicationsText] = useState(
    initialRecipe?.contraindications?.join(', ') || ''
  );
  const [warningsText, setWarningsText] = useState(initialRecipe?.warnings?.join(', ') || '');
  const [drugInteractions, setDrugInteractions] = useState(initialRecipe?.drug_interactions || '');

  // Special Groups checkboxes
  const ALL_SPECIAL_GROUPS: SpecialGroup[] = [
    'เด็ก',
    'ผู้สูงอายุ',
    'หญิงตั้งครรภ์',
    'หญิงให้นมบุตร',
    'ผู้มีโรคประจำตัว',
    'ผู้แพ้สมุนไพร',
    'ผู้ใช้ยาประจำ',
    'อื่นๆ'
  ];
  const [selectedSpecialGroups, setSelectedSpecialGroups] = useState<SpecialGroup[]>(
    initialRecipe?.special_groups || []
  );

  // Sources
  const ALL_SOURCE_TYPES: SourceType[] = [
    'ตำรา',
    'งานวิจัย',
    'หน่วยงานราชการ',
    'ภูมิปัญญาท้องถิ่น',
    'ผู้เชี่ยวชาญ',
    'แหล่งข้อมูลอื่น'
  ];
  const [selectedSourceTypes, setSelectedSourceTypes] = useState<SourceType[]>(
    initialRecipe?.source_type || ['ตำรา']
  );
  const [sourceName, setSourceName] = useState(initialRecipe?.source_name || '');
  const [sourceUrl, setSourceUrl] = useState(initialRecipe?.source_url || '');
  const [sourceNote, setSourceNote] = useState(initialRecipe?.source_note || '');

  // Images System
  const [recipeImages, setRecipeImages] = useState<RecipeImage[]>(
    normalizeRecipeImages(initialRecipe?.images)
  );

  // Modals Visibility
  const [isCameraOpen, setIsCameraOpen] = useState<boolean>(false);
  const [isOcrOpen, setIsOcrOpen] = useState<boolean>(false);
  const [isPdfOpen, setIsPdfOpen] = useState<boolean>(false);
  const [ocrInitialImage, setOcrInitialImage] = useState<string | null>(null);

  // Status
  const [status, setStatus] = useState<RecipeStatus>(
    initialRecipe?.status || 'published'
  );

  // Error validation states
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Ingredient Repeater Actions
  const handleAddIngredient = () => {
    setIngredients([...ingredients, { herb_name: '', quantity: '', unit: '', note: '' }]);
  };

  const handleRemoveIngredient = (index: number) => {
    if (ingredients.length === 1) return;
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleIngredientChange = (index: number, field: keyof Ingredient, value: string) => {
    const updated = [...ingredients];
    updated[index][field] = value;
    setIngredients(updated);
  };

  // Checkbox toggles
  const toggleSpecialGroup = (group: SpecialGroup) => {
    if (selectedSpecialGroups.includes(group)) {
      setSelectedSpecialGroups(selectedSpecialGroups.filter((g) => g !== group));
    } else {
      setSelectedSpecialGroups([...selectedSpecialGroups, group]);
    }
  };

  const toggleSourceType = (st: SourceType) => {
    if (selectedSourceTypes.includes(st)) {
      setSelectedSourceTypes(selectedSourceTypes.filter((s) => s !== st));
    } else {
      setSelectedSourceTypes([...selectedSourceTypes, st]);
    }
  };

  const formRef = React.useRef<HTMLFormElement>(null);
  const recipeNameInputRef = React.useRef<HTMLInputElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const name = recipeName.trim() || 'ตำรับยาสมุนไพรใหม่';
    
    // Process ingredients with fallback if completely empty
    let validIngredients = ingredients.filter((ing) => ing.herb_name.trim() !== '');
    if (validIngredients.length === 0) {
      validIngredients = [{ herb_name: name, quantity: '1', unit: 'ส่วน', note: '' }];
    }

    // Process benefits with fallback if empty
    let benefits = benefitsText
      .split(',')
      .map((b) => b.trim())
      .filter((b) => b.length > 0);
    if (benefits.length === 0) {
      benefits = ['บำรุงร่างกาย', 'บรรเทาอาการตามตำรับ'];
    }

    const contraindications = contraindicationsText
      .split(',')
      .map((c) => c.trim())
      .filter((c) => c.length > 0);
    const warnings = warningsText
      .split(',')
      .map((w) => w.trim())
      .filter((w) => w.length > 0);

    let finalCategoryId = categoryId;
    let newCategoryNameStr: string | undefined = undefined;

    if (isCustomCategory && customCategoryName.trim()) {
      const trimmedName = customCategoryName.trim();
      const existing = categories.find((c) => c.name.toLowerCase() === trimmedName.toLowerCase());
      if (existing) {
        finalCategoryId = existing.id;
      } else {
        newCategoryNameStr = trimmedName;
      }
    }

    const recipePayload = {
      recipe_name: name,
      short_description: shortDescription.trim() || `${name} - ตำรับยาสมุนไพรไทย`,
      category_id: finalCategoryId || (categories[0]?.id || 'cat-1'),
      new_category_name: newCategoryNameStr,
      ingredients: validIngredients,
      preparation_method: preparationMethod.trim() || 'ล้างสมุนไพรให้สะอาด ต้มน้ำดื่มหรือชงตามอัตราส่วน',
      dosage: dosage.trim() || 'รับประทานครั้งละ 1 แก้ว วันละ 2-3 ครั้ง ก่อนหรือหลังอาหาร',
      benefits: benefits,
      contraindications: contraindications.length > 0 ? contraindications : undefined,
      warnings: warnings.length > 0 ? warnings : undefined,
      drug_interactions: drugInteractions.trim() || undefined,
      special_groups: selectedSpecialGroups,
      source_type: selectedSourceTypes,
      source_name: sourceName.trim() || undefined,
      source_url: sourceUrl.trim() || undefined,
      source_note: sourceNote.trim() || undefined,
      images: (() => {
        let finalImages = [...recipeImages];
        if (finalImages.length === 0) {
          const matchedUrl = getHerbImageByContext(name, finalCategoryId, validIngredients, shortDescription);
          finalImages = [
            {
              id: `cover-auto-${Date.now()}`,
              url: matchedUrl,
              storage_path: `herbal_recipes/covers/${name}.jpg`,
              filename: `${name}.jpg`,
              category: 'cover',
              is_cover: true,
              uploaded_at: new Date().toISOString(),
              uploaded_by: 'ระบบเทียบภาพสมุนไพรอัตโนมัติ'
            }
          ];
        } else if (!finalImages.some((img) => img.is_cover)) {
          finalImages[0].is_cover = true;
          finalImages[0].category = 'cover';
        }
        return finalImages;
      })(),
      status: status || 'published'
    };

    onSave(recipePayload);
  };

  const handleApplyOcrData = (extracted: Partial<HerbalRecipe>) => {
    if (extracted.recipe_name) setRecipeName(extracted.recipe_name);
    if (extracted.short_description) setShortDescription(extracted.short_description);
    if (extracted.category_id) setCategoryId(extracted.category_id);
    if (extracted.ingredients && extracted.ingredients.length > 0) setIngredients(extracted.ingredients);
    if (extracted.preparation_method) setPreparationMethod(extracted.preparation_method);
    if (extracted.dosage) setDosage(extracted.dosage);
    if (extracted.benefits && extracted.benefits.length > 0) setBenefitsText(extracted.benefits.join(', '));
    if (extracted.contraindications) setContraindicationsText(extracted.contraindications.join(', '));
    if (extracted.warnings) setWarningsText(extracted.warnings.join(', '));
    if (extracted.source_name) setSourceName(extracted.source_name);
    if (extracted.images && extracted.images.length > 0) {
      setRecipeImages(normalizeRecipeImages(extracted.images));
    }
    
    // Safety requirement: Always save as Draft
    setStatus('draft');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fade-in">
      <div className="bg-[#F7F5EA] rounded-2xl max-w-4xl w-full my-auto max-h-[92vh] flex flex-col shadow-2xl border border-slate-300 overflow-hidden text-slate-800">
        {/* Header */}
        <div className="bg-[#2E7D32] text-white px-6 py-4 flex items-center justify-between shrink-0 border-b border-emerald-800">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#C8A951]" />
            <h2 className="font-bold text-base sm:text-lg">
              {initialRecipe ? 'แก้ไขตำรับยาสมุนไพร' : 'เพิ่มตำรับยาสมุนไพรใหม่'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-emerald-900 hover:bg-rose-700 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form ref={formRef} onSubmit={handleSubmit} className="p-4 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Top Validation Error Alert */}
          {Object.keys(errors).length > 0 && (
            <div className="p-4 bg-rose-50 border border-rose-300 rounded-2xl text-rose-800 text-xs sm:text-sm flex items-start gap-3 shadow-sm animate-shake">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-bold text-rose-900">กรุณาตรวจสอบข้อมูลและระบุช่องที่จำเป็น (*) ดังต่อไปนี้:</h4>
                <ul className="list-disc list-inside space-y-0.5 text-rose-700 font-medium">
                  {Object.values(errors).map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Thai Herbal OCR Assistant Bar */}
          <div className="bg-emerald-900 text-white p-4 rounded-2xl border border-emerald-800 shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C8A951] flex items-center justify-center text-stone-900 shrink-0 shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-amber-200 leading-tight">
                  ผู้ช่วยอ่านเอกสารสมุนไพร (Thai Herbal OCR Assistant)
                </h4>
                <p className="text-xs text-emerald-100">
                  สแกนรูปภาพหรือ PDF ถอดความและจัดโครงสร้างลงแบบฟอร์มให้อัตโนมัติ (บันทึกเป็น Draft เพื่อตรวจสอบ)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setIsCameraOpen(true)}
                className="px-3.5 py-2 bg-white text-emerald-900 font-bold text-xs rounded-xl shadow hover:bg-emerald-50 flex items-center gap-1.5 transition-all"
              >
                <Camera className="w-4 h-4 text-[#2E7D32]" />
                <span>📷 OCR จากกล้อง</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOcrOpen(true)}
                className="px-3.5 py-2 bg-[#C8A951] text-stone-900 font-bold text-xs rounded-xl shadow hover:bg-amber-400 flex items-center gap-1.5 transition-all"
              >
                <Upload className="w-4 h-4 text-stone-900" />
                <span>📁 OCR จากรูปภาพ</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOcrOpen(true)}
                className="px-3.5 py-2 bg-emerald-800 border border-emerald-700 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 flex items-center gap-1.5 transition-all"
              >
                <FileText className="w-4 h-4 text-amber-300" />
                <span>📄 OCR จาก PDF</span>
              </button>
            </div>
          </div>

          {/* Section 1: ข้อมูลพื้นฐาน */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-sm sm:text-base text-[#2E7D32] border-b border-slate-100 pb-2">
              1. ข้อมูลพื้นฐานตำรับยา
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  ชื่อตำรับยา
                </label>
                <input
                  ref={recipeNameInputRef}
                  type="text"
                  placeholder="เช่น ยาขมิ้นชันบรรเทาอาการท้องอืดท้องเฟ้อ"
                  value={recipeName}
                  onChange={(e) => setRecipeName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-[#2E7D32] focus:outline-hidden"
                />
                {errors.recipeName && <p className="text-xs text-rose-600 mt-1">{errors.recipeName}</p>}
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">
                    หมวดหมู่สมุนไพร
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !isCustomCategory;
                      setIsCustomCategory(next);
                      if (!next) {
                        setCustomCategoryName('');
                      }
                    }}
                    className="text-xs text-[#2E7D32] hover:text-[#1e5221] font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    {isCustomCategory ? '← เลือกจากรายการเดิม' : '✏️ พิมพ์หมวดหมู่เอง'}
                  </button>
                </div>

                {isCustomCategory ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="พิมพ์ชื่อหมวดหมู่ใหม่ เช่น ยาปรับธาตุ..."
                      value={customCategoryName}
                      onChange={(e) => setCustomCategoryName(e.target.value)}
                      className="w-full bg-slate-50 border border-[#2E7D32] rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-[#2E7D32] focus:outline-hidden"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomCategory(false);
                        setCustomCategoryName('');
                      }}
                      className="px-3 py-2 text-xs bg-stone-200 hover:bg-stone-300 text-stone-700 font-semibold rounded-xl transition-colors cursor-pointer shrink-0"
                    >
                      ยกเลิก
                    </button>
                  </div>
                ) : (
                  <select
                    value={categoryId}
                    onChange={(e) => {
                      if (e.target.value === '__NEW__') {
                        setIsCustomCategory(true);
                      } else {
                        setCategoryId(e.target.value);
                      }
                    }}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-[#2E7D32] focus:outline-hidden"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                    <option value="__NEW__" className="font-bold text-[#2E7D32]">
                      ➕ พิมพ์เพิ่มหมวดหมู่ใหม่...
                    </option>
                  </select>
                )}
                {errors.categoryId && <p className="text-xs text-rose-600 mt-1">{errors.categoryId}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  รหัสเอกสารอ้างอิง / เวอร์ชัน
                </label>
                <div className="px-3.5 py-2 bg-stone-100 border border-stone-200 rounded-xl text-xs font-mono text-stone-600">
                  {initialRecipe?.id ? `ID: ${initialRecipe.id}` : 'สร้างใหม่ (Auto-generated)'}
                </div>
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  คำอธิบายสั้นๆ
                </label>
                <textarea
                  rows={2}
                  placeholder="สรุปวัตถุประสงค์และสรรพคุณสั้นๆ ของตำรับยานี้..."
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-[#2E7D32] focus:outline-hidden"
                />
                {errors.shortDescription && (
                  <p className="text-xs text-rose-600 mt-1">{errors.shortDescription}</p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: ส่วนผสม (IngredientRepeater) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="font-bold text-sm sm:text-base text-[#2E7D32]">
                2. รายการส่วนผสม (Ingredients)
              </h3>
              <button
                type="button"
                onClick={handleAddIngredient}
                className="px-3 py-1.5 bg-emerald-50 text-[#2E7D32] hover:bg-emerald-100 font-semibold text-xs rounded-xl flex items-center gap-1 border border-emerald-300 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                เพิ่มสมุนไพร
              </button>
            </div>

            {errors.ingredients && <p className="text-xs text-rose-600">{errors.ingredients}</p>}

            <div className="space-y-3">
              {ingredients.map((ing, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 items-center"
                >
                  <div className="col-span-12 sm:col-span-4 space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500 sm:hidden">
                      ชื่อสมุนไพร
                    </label>
                    <input
                      type="text"
                      placeholder="ชื่อสมุนไพร เช่น ขมิ้นชัน"
                      value={ing.herb_name}
                      onChange={(e) => handleIngredientChange(idx, 'herb_name', e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>

                  <div className="col-span-5 sm:col-span-2 space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500 sm:hidden">
                      ปริมาณ
                    </label>
                    <input
                      type="text"
                      placeholder="เช่น 500"
                      value={ing.quantity}
                      onChange={(e) => handleIngredientChange(idx, 'quantity', e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-center focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>

                  <div className="col-span-5 sm:col-span-2 space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500 sm:hidden">หน่วย</label>
                    <input
                      type="text"
                      placeholder="มก./กรัม/ส่วน"
                      value={ing.unit}
                      onChange={(e) => handleIngredientChange(idx, 'unit', e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>

                  <div className="col-span-10 sm:col-span-3 space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500 sm:hidden">
                      หมายเหตุ
                    </label>
                    <input
                      type="text"
                      placeholder="หมายเหตุเพิ่มเติม"
                      value={ing.note || ''}
                      onChange={(e) => handleIngredientChange(idx, 'note', e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>

                  <div className="col-span-2 sm:col-span-1 text-right">
                    <button
                      type="button"
                      onClick={() => handleRemoveIngredient(idx)}
                      disabled={ingredients.length === 1}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 disabled:opacity-30 hover:bg-rose-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3 & 4: วิธีเตรียม & วิธีใช้ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <h3 className="font-bold text-sm text-[#2E7D32]">
                3. วิธีเตรียมและปรุงยา
              </h3>
              <textarea
                rows={4}
                placeholder="อธิบายขั้นตอนการทำ การต้ม การบด หรือการสกัด..."
                value={preparationMethod}
                onChange={(e) => setPreparationMethod(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs sm:text-sm focus:ring-2 focus:ring-[#2E7D32]"
              />
              {errors.preparationMethod && (
                <p className="text-xs text-rose-600">{errors.preparationMethod}</p>
              )}
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <h3 className="font-bold text-sm text-[#2E7D32]">
                4. วิธีรับประทาน / วิธีใช้
              </h3>
              <textarea
                rows={4}
                placeholder="ปริมาณการกิน ความถี่ เวลาที่รับประทาน หรือวิธีใช้ภายนอก..."
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs sm:text-sm focus:ring-2 focus:ring-[#2E7D32]"
              />
              {errors.dosage && <p className="text-xs text-rose-600">{errors.dosage}</p>}
            </div>
          </div>

          {/* Section: ระบบถ่ายรูปและจัดการคลังภาพสมุนไพร (Media System) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-[#2E7D32] border-b border-slate-100 pb-2 flex items-center justify-between">
              <span>🖼️ คลังรูปภาพสมุนไพร (Herb & Document Media Gallery)</span>
              <span className="text-xs font-normal text-slate-500">
                รองรับหลายรูปภาพต่อตำรับ พร้อมจำแนกประเภทและภาพหน้าปก
              </span>
            </h3>

            <ImageUploadZone
              images={recipeImages}
              onChange={(updated) => setRecipeImages(updated)}
              onOpenCamera={() => setIsCameraOpen(true)}
            />
          </div>

          {/* Section 5: สรรพคุณ */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <h3 className="font-bold text-sm text-[#2E7D32]">
              5. สรรพคุณหลัก (แยกด้วยเครื่องหมายจุลภาค ,)
            </h3>
            <input
              type="text"
              placeholder="ขับลม, บรรเทาอาการท้องอืด, ช่วยย่อยอาหาร"
              value={benefitsText}
              onChange={(e) => setBenefitsText(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:ring-2 focus:ring-[#2E7D32]"
            />
            {errors.benefits && <p className="text-xs text-rose-600">{errors.benefits}</p>}
          </div>

          {/* Section 6: ข้อห้ามและข้อควรระวัง */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-amber-900 border-b border-slate-100 pb-2">
              6. ข้อห้าม ข้อควรระวัง และกลุ่มเสี่ยง
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-rose-800">
                  ข้อห้ามใช้ (แยกด้วยเครื่องหมายจุลภาค ,)
                </label>
                <input
                  type="text"
                  placeholder="ห้ามใช้ในผู้ที่มีท่อน้ำดีอุดตัน, ห้ามใช้ในผู้แพ้ขมิ้น"
                  value={contraindicationsText}
                  onChange={(e) => setContraindicationsText(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-amber-800">
                  ข้อควรระวัง (แยกด้วยเครื่องหมายจุลภาค ,)
                </label>
                <input
                  type="text"
                  placeholder="ระวังการใช้ติดต่อกันเกิน 3 เดือน, ควรปรึกษาแพทย์"
                  value={warningsText}
                  onChange={(e) => setWarningsText(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700">
                  ข้อควรระวังเกี่ยวกับยาที่ใช้ร่วมกัน (Drug Interactions)
                </label>
                <input
                  type="text"
                  placeholder="ระวังการใช้ร่วมกับยาต้านการแข็งตัวของเลือด Warfarin"
                  value={drugInteractions}
                  onChange={(e) => setDrugInteractions(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              {/* Special Groups */}
              <div className="md:col-span-2 space-y-2 pt-2 border-t border-slate-100">
                <label className="text-xs font-semibold text-slate-700 block">
                  กลุ่มบุคคลที่ควรระมัดระวังเป็นพิเศษ:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ALL_SPECIAL_GROUPS.map((group) => {
                    const isSelected = selectedSpecialGroups.includes(group);
                    return (
                      <button
                        key={group}
                        type="button"
                        onClick={() => toggleSpecialGroup(group)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-100 border-amber-400 text-amber-900 font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '} {group}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Section 7: แหล่งอ้างอิง */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-[#2E7D32] border-b border-slate-100 pb-2">
              7. แหล่งอ้างอิงอ้างอิงข้อมูล (Source Reference)
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 block">
                ประเภทแหล่งข้อมูล:
              </label>
              <div className="flex flex-wrap gap-2">
                {ALL_SOURCE_TYPES.map((st) => {
                  const isSelected = selectedSourceTypes.includes(st);
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => toggleSourceType(st)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-800 border-emerald-900 text-white font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {st}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">ชื่อเอกสาร / แหล่งอ้างอิง</label>
                <input
                  type="text"
                  placeholder="เช่น บัญชียาจากสมุนไพร กรมการแพทย์แผนไทย"
                  value={sourceName}
                  onChange={(e) => setSourceName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">หมายเหตุเกี่ยวกับแหล่งข้อมูล</label>
                <input
                  type="text"
                  placeholder="เช่น ตำรับยาสมุนไพรในบัญชียาหลักแห่งชาติ"
                  value={sourceNote}
                  onChange={(e) => setSourceNote(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>
            </div>
          </div>



          {/* Bottom Actions */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setIsPdfOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#C8A951] text-stone-900 font-bold text-xs sm:text-sm hover:bg-amber-400 transition-all flex items-center gap-1.5 shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>ดูตัวอย่าง PDF</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs sm:text-sm hover:bg-slate-100 transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#236327] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Save className="w-4 h-4 text-[#C8A951]" />
                <span>บันทึกข้อมูลตำรับยา</span>
              </button>
            </div>
          </div>

        </form>
      </div>

      {/* Camera Modal */}
      {isCameraOpen && (
        <CameraModal
          isOpen={isCameraOpen}
          onClose={() => setIsCameraOpen(false)}
          onCapture={(capturedImage) => {
            setRecipeImages((prev) => [...prev, capturedImage]);
            setOcrInitialImage(capturedImage.url);
          }}
        />
      )}

      {/* OCR Review Modal */}
      {isOcrOpen && (
        <OcrReviewModal
          isOpen={isOcrOpen}
          onClose={() => setIsOcrOpen(false)}
          onApplyToForm={handleApplyOcrData}
          initialImageBase64={ocrInitialImage}
        />
      )}

      {/* PDF Export Modal Preview */}
      {isPdfOpen && (
        <PdfExportModal
          isOpen={isPdfOpen}
          onClose={() => setIsPdfOpen(false)}
          recipe={{
            id: initialRecipe?.id || `draft-${Date.now()}`,
            recipe_name: recipeName || 'ตำรับยาสมุนไพรใหม่',
            short_description: shortDescription || 'คำอธิบายสรุปตำรับยาสมุนไพร',
            category_id: categoryId,
            ingredients: ingredients,
            preparation_method: preparationMethod || 'ระบุขั้นตอนการทำ',
            dosage: dosage || 'ระบุขนาดรับประทาน',
            benefits: benefitsText.split(',').map((b) => b.trim()).filter(Boolean),
            contraindications: contraindicationsText.split(',').map((c) => c.trim()).filter(Boolean),
            warnings: warningsText.split(',').map((w) => w.trim()).filter(Boolean),
            images: recipeImages,
            status: status,
            created_at: initialRecipe?.created_at || new Date().toISOString(),
            updated_at: new Date().toISOString(),
            created_by: 'ผู้บันทึกข้อมูล',
            updated_by: 'ผู้แก้ไขข้อมูล'
          }}
        />
      )}
    </div>
  );
};
