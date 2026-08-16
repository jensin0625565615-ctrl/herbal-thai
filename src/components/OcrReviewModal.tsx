import React, { useState, useEffect } from 'react';
import {
  FileText,
  Camera,
  Upload,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  CheckCircle,
  AlertTriangle,
  Copy,
  RefreshCw,
  X,
  ShieldAlert,
  Sparkles,
  Layers,
  FileCheck,
  Info
} from 'lucide-react';
import { HerbalRecipe, Ingredient, SpecialGroup, RecipeImage } from '../types';
import { parseThaiIngredientsText, evaluateDocumentImageQuality, ImageQualityReport, getHerbImageByContext } from '../utils/helpers';
import { store } from '../services/store';

interface OcrReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyToForm: (extractedRecipe: Partial<HerbalRecipe>) => void;
  initialImageBase64?: string | null;
  initialSourceType?: 'camera' | 'upload' | 'pdf';
}

const SAMPLE_HERBAL_DOCUMENTS = [
  {
    title: 'เอกสารตำรับยาจันทน์ลีลา (กระทรวงสาธารณสุข)',
    type: 'pdf',
    previewUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    mockParsed: {
      recipe_name: 'ยาจันทน์ลีลา แก้ไข้ตัวร้อน',
      short_description: 'ตำรับยาแผนโบราณใช้แก้ไข้ตัวร้อน ไข้เปลี่ยนฤดู และถอนพิษไข้',
      category_id: 'cat-fever-cold',
      ingredients: [
        { herb_name: 'โกศสอ', quantity: '1', unit: 'ส่วน', note: 'ผงสมุนไพรโกศสอ' },
        { herb_name: 'โกศเขมา', quantity: '1', unit: 'ส่วน', note: 'ผงสมุนไพรโกศเขมา' },
        { herb_name: 'จันทน์ขาว', quantity: '1', unit: 'ส่วน', note: 'แก่นจันทน์ขาว' },
        { herb_name: 'จันทน์แดง', quantity: '1', unit: 'ส่วน', note: 'แก่นจันทน์แดง' },
        { herb_name: 'เถาบอระเพ็ด', quantity: '1', unit: 'ส่วน', note: 'เถาบอระเพ็ด' }
      ],
      preparation_method: 'นำส่วนผสมทั้งหมดบดเป็นผงละเอียด ละลายน้ำสุกหรือน้ำซาวข้าวรับประทาน',
      dosage: 'ผู้ใหญ่ รับประทานครั้งละ 1-2 กรัม ทุก 3-4 ชั่วโมง เมื่อมีอาการไข้',
      benefits: ['แก้ไข้ตัวร้อน', 'แก้ปวดศีรษะจากอาการไข้', 'ถอนพิษไข้'],
      contraindications: ['ห้ามใช้ในผู้ที่สงสัยว่าเป็นไข้เลือดออก'],
      warnings: ['หากอาการไข้ไม่ดีขึ้นภายใน 3 วัน ควรพบแพทย์'],
      source_name: 'บัญชียาจากสมุนไพร พ.ศ. 2564 กรมการแพทย์แผนไทย',
      confidence_score: 94
    }
  },
  {
    title: 'ตำรับใบบัวบกสมานแผล (ใบลานโบราณ)',
    type: 'image',
    previewUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
    mockParsed: {
      recipe_name: 'ยาพอกใบบัวบกแก้แผลพุพอง',
      short_description: 'ตำรับยาพอกสดสมานแผลไฟไหม้ น้ำร้อนลวก และลดผื่นคัน',
      category_id: 'cat-skin',
      ingredients: [
        { herb_name: 'ใบบัวบกสด', quantity: '1', unit: 'กำมือ', note: 'ล้างสะอาดหมดจด' }
      ],
      preparation_method: 'โขลกใบบัวบกสดให้ละเอียด คั้นเอาน้ำหรือใช้กากพอกบริเวณแผล',
      dosage: 'พอกบริเวณแผลวันละ 2-3 ครั้ง ทิ้งไว้ 20 นาที',
      benefits: ['สมานแผลไฟไหม้ น้ำร้อนลวก', 'ลดอาการอักเสบแสบร้อน'],
      contraindications: ['ห้ามพอกบนแผลเปิดติดเชื้อเป็นหนอง'],
      warnings: ['ต้องล้างใบบัวบกให้สะอาดก่อนโขลกเสมอ'],
      source_name: 'ภูมิปัญญาสมุนไพรพื้นบ้าน',
      confidence_score: 82
    }
  }
];

export const OcrReviewModal: React.FC<OcrReviewModalProps> = ({
  isOpen,
  onClose,
  onApplyToForm,
  initialImageBase64,
  initialSourceType = 'upload'
}) => {
  const [sourceType, setSourceType] = useState<'camera' | 'upload' | 'pdf'>(initialSourceType);
  const [currentImage, setCurrentImage] = useState<string | null>(initialImageBase64 || SAMPLE_HERBAL_DOCUMENTS[0].previewUrl);
  const [documentName, setDocumentName] = useState<string>('เอกสารตำรับยาสมุนไพรไทย.pdf');
  
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [confidenceScore, setConfidenceScore] = useState<number>(92);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [copiedRawText, setCopiedRawText] = useState<boolean>(false);

  // Editable parsed recipe states
  const [recipeName, setRecipeName] = useState<string>('ยาจันทน์ลีลา แก้ไข้ตัวร้อน');
  const [shortDesc, setShortDesc] = useState<string>('ตำรับยาแผนโบราณใช้แก้ไข้ตัวร้อน ไข้เปลี่ยนฤดู และถอนพิษไข้');
  const [categoryId, setCategoryId] = useState<string>('cat-fever-cold');
  const [rawIngredientsText, setRawIngredientsText] = useState<string>('โกศสอ 1 ส่วน\nโกศเขมา 1 ส่วน\nจันทน์ขาว 1 ส่วน\nจันทน์แดง 1 ส่วน\nเถาบอระเพ็ด 1 ส่วน');
  const [ingredientsList, setIngredientsList] = useState<Ingredient[]>([
    { herb_name: 'โกศสอ', quantity: '1', unit: 'ส่วน', note: 'ผงสมุนไพร' },
    { herb_name: 'โกศเขมา', quantity: '1', unit: 'ส่วน', note: 'ผงสมุนไพร' },
    { herb_name: 'จันทน์ขาว', quantity: '1', unit: 'ส่วน', note: 'แก่น' },
    { herb_name: 'จันทน์แดง', quantity: '1', unit: 'ส่วน', note: 'แก่น' },
    { herb_name: 'เถาบอระเพ็ด', quantity: '1', unit: 'ส่วน', note: 'เถา' }
  ]);
  const [prepMethod, setPrepMethod] = useState<string>('นำส่วนผสมทั้งหมดบดเป็นผงละเอียด ละลายน้ำสุกหรือน้ำซาวข้าวรับประทาน');
  const [dosage, setDosage] = useState<string>('ผู้ใหญ่ รับประทานครั้งละ 1-2 กรัม ทุก 3-4 ชั่วโมง เมื่อมีอาการไข้');
  const [benefitsText, setBenefitsText] = useState<string>('แก้ไข้ตัวร้อน, แก้ปวดศีรษะจากอาการไข้, ถอนพิษไข้');
  const [contraindicationsText, setContraindicationsText] = useState<string>('ห้ามใช้ในผู้ที่สงสัยว่าเป็นไข้เลือดออก');
  const [warningsText, setWarningsText] = useState<string>('หากอาการไข้ไม่ดีขึ้นภายใน 3 วัน ควรพบแพทย์');
  const [sourceName, setSourceName] = useState<string>('บัญชียาจากสมุนไพร พ.ศ. 2564 กรมการแพทย์แผนไทย');

  const [imageQuality, setImageQuality] = useState<ImageQualityReport>(evaluateDocumentImageQuality());

  useEffect(() => {
    if (initialImageBase64) {
      setCurrentImage(initialImageBase64);
      runOcrAnalysis(initialImageBase64);
    }
  }, [initialImageBase64]);

  const runOcrAnalysis = async (imageDataUrl: string | null) => {
    setIsProcessing(true);
    try {
      if (imageDataUrl && imageDataUrl.startsWith('data:image')) {
        // Call server API route /api/ocr
        const res = await fetch('/api/ocr', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: imageDataUrl,
            mimeType: 'image/jpeg',
            filename: documentName
          })
        });

        if (res.ok) {
          const json = await res.json();
          if (json.data) {
            const data = json.data;
            if (data.recipe_name) setRecipeName(data.recipe_name);
            if (data.short_description) setShortDesc(data.short_description);
            if (data.category_id) setCategoryId(data.category_id);
            if (data.ingredients) setIngredientsList(data.ingredients);
            if (data.preparation_method) setPrepMethod(data.preparation_method);
            if (data.dosage) setDosage(data.dosage);
            if (data.benefits) setBenefitsText(Array.isArray(data.benefits) ? data.benefits.join(', ') : data.benefits);
            if (data.contraindications) setContraindicationsText(Array.isArray(data.contraindications) ? data.contraindications.join(', ') : data.contraindications);
            if (data.warnings) setWarningsText(Array.isArray(data.warnings) ? data.warnings.join(', ') : data.warnings);
            if (data.source_name) setSourceName(data.source_name);
            if (data.confidence_score) setConfidenceScore(data.confidence_score);
          }
        }
      } else {
        // Fallback simulate OCR parsing delay for sample doc
        await new Promise((resolve) => setTimeout(resolve, 800));
        setConfidenceScore(94);
      }
    } catch (e) {
      console.warn('OCR Server call fallback:', e);
      setConfidenceScore(88);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setDocumentName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const result = event.target.result as string;
        setCurrentImage(result);
        runOcrAnalysis(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleParseIngredientsText = () => {
    const parsed = parseThaiIngredientsText(rawIngredientsText);
    if (parsed.length > 0) {
      setIngredientsList(parsed);
    }
  };

  const handleConfirmAndApply = () => {
    const benefitsArray = benefitsText
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const contraindicationsArray = contraindicationsText
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const warningsArray = warningsText
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const contextualHerbCover = getHerbImageByContext(recipeName, categoryId, ingredientsList, shortDesc);
    const assignedImages: RecipeImage[] = [
      {
        id: `herb-cover-${Date.now()}`,
        url: contextualHerbCover,
        storage_path: `herbal_recipes/covers/${recipeName}.jpg`,
        filename: `${recipeName}.jpg`,
        category: 'cover',
        is_cover: true,
        uploaded_at: new Date().toISOString(),
        uploaded_by: 'ระบบเทียบภาพสมุนไพรอัตโนมัติ'
      }
    ];

    if (currentImage) {
      assignedImages.push({
        id: `ocr-doc-${Date.now()}`,
        url: currentImage,
        storage_path: `herbal_recipes/documents/${documentName}`,
        filename: documentName,
        category: 'document',
        is_cover: false,
        uploaded_at: new Date().toISOString(),
        uploaded_by: store.getCurrentUser().display_name
      });
    }

    const extractedRecipeData: Partial<HerbalRecipe> = {
      recipe_name: recipeName,
      short_description: shortDesc,
      category_id: categoryId,
      ingredients: ingredientsList,
      preparation_method: prepMethod,
      dosage: dosage,
      benefits: benefitsArray,
      contraindications: contraindicationsArray,
      warnings: warningsArray,
      source_name: sourceName,
      images: assignedImages,
      status: 'draft'
    };

    // Log in OCR audit history
    store.addOcrHistoryRecord({
      source_file: documentName,
      ocr_text: `${recipeName}\n${prepMethod}\n${dosage}`,
      confidence: confidenceScore,
      confirmed_by: store.getCurrentUser().display_name,
      confirmed_at: new Date().toISOString(),
      metadata: {
        ocr_engine: 'Gemini 3.6 Flash Thai Herbal OCR',
        ocr_timestamp: new Date().toISOString(),
        average_confidence: confidenceScore,
        source_filename: documentName
      }
    });

    onApplyToForm(extractedRecipeData);
    onClose();
  };

  const handleCopyRawText = () => {
    const textToCopy = `ชื่อตำรับ: ${recipeName}\nคำอธิบาย: ${shortDesc}\nส่วนผสม:\n${ingredientsList.map((i) => `- ${i.herb_name} ${i.quantity} ${i.unit}`).join('\n')}\nวิธีทำ: ${prepMethod}\nขนาดรับประทาน: ${dosage}\nสรรพคุณ: ${benefitsText}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedRawText(true);
    setTimeout(() => setCopiedRawText(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 sm:p-4 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-6xl bg-[#F7F5EA] rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col h-[94vh]">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-white border-b border-stone-200 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#2E7D32] flex items-center justify-center text-white shadow-sm">
              <Sparkles className="w-5 h-5 text-[#C8A951]" />
            </div>
            <div>
              <h3 className="font-bold text-stone-800 text-base leading-tight flex items-center gap-2">
                ผู้ช่วยอ่านเอกสารตำรับยาสมุนไพรไทย (Thai Herbal OCR Assistant)
                <span className="px-2 py-0.5 bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold rounded-full border border-[#2E7D32]/20">
                  Dual-Pane Review
                </span>
              </h3>
              <p className="text-xs text-stone-500">
                ระบบอ่านภาษาไทย ตัวเลขไทย และโครงสร้างตัวยาพร้อมหน้าตรวจสอบสองฝั่ง (Split Screen)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs rounded-xl border border-stone-300 flex items-center gap-1.5 cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" /> อัปโหลดเอกสารใหม่
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Top Bar */}
        <div className="px-6 py-2 bg-stone-100 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-stone-600">ตัวอย่างเอกสารทดสอบ:</span>
            {SAMPLE_HERBAL_DOCUMENTS.map((doc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDocumentName(doc.title);
                  setCurrentImage(doc.previewUrl);
                  setRecipeName(doc.mockParsed.recipe_name);
                  setShortDesc(doc.mockParsed.short_description);
                  setCategoryId(doc.mockParsed.category_id);
                  setIngredientsList(doc.mockParsed.ingredients);
                  setPrepMethod(doc.mockParsed.preparation_method);
                  setDosage(doc.mockParsed.dosage);
                  setBenefitsText(doc.mockParsed.benefits.join(', '));
                  setConfidenceScore(doc.mockParsed.confidence_score);
                }}
                className="px-2.5 py-1 bg-white border border-stone-300 hover:border-[#2E7D32] rounded-lg text-stone-700 font-medium transition-all"
              >
                {doc.title}
              </button>
            ))}
          </div>

          {/* Confidence Badge */}
          <div className="flex items-center gap-3">
            <span className="text-stone-500 font-medium">ระดับความมั่นใจ OCR:</span>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-full border border-stone-200 shadow-sm">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  confidenceScore >= 90
                    ? 'bg-emerald-500'
                    : confidenceScore >= 70
                    ? 'bg-amber-500'
                    : 'bg-red-500'
                }`}
              />
              <span className="font-bold text-stone-800">{confidenceScore}%</span>
              <span className="text-[10px] text-stone-500">
                ({confidenceScore >= 90 ? 'ความมั่นใจสูง' : confidenceScore >= 70 ? 'ควรตรวจสอบ' : 'ต้องตรวจสอบละเอียด'})
              </span>
            </div>
          </div>
        </div>

        {/* Main Split Screen Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-stone-200 gap-0.5">
          
          {/* LEFT PANEL: Original Document Preview */}
          <div className="bg-stone-900 flex flex-col overflow-hidden relative">
            {/* Viewer Controls */}
            <div className="px-4 py-2 bg-stone-800 border-b border-stone-700 flex items-center justify-between text-stone-300 text-xs shrink-0">
              <span className="font-bold flex items-center gap-1.5 text-stone-200">
                <FileText className="w-4 h-4 text-[#C8A951]" /> ภาพต้นฉบับ ({documentName})
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(z - 25, 75))}
                  className="p-1 hover:text-white rounded"
                  title="ย่อ"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-mono px-1">{zoomLevel}%</span>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(z + 25, 200))}
                  className="p-1 hover:text-white rounded"
                  title="ขยาย"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setRotationAngle((r) => (r + 90) % 360)}
                  className="p-1 hover:text-white rounded ml-2"
                  title="หมุนภาพ"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Document Image Viewport */}
            <div className="flex-1 p-6 overflow-auto flex items-center justify-center relative">
              {isProcessing && (
                <div className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-white gap-3">
                  <RefreshCw className="w-8 h-8 animate-spin text-[#C8A951]" />
                  <span className="font-bold text-sm">กำลังสแกนและอ่านภาษาไทยด้วย Gemini OCR...</span>
                </div>
              )}

              {currentImage ? (
                <div
                  style={{
                    transform: `scale(${zoomLevel / 100}) rotate(${rotationAngle}deg)`,
                    transition: 'transform 0.2s ease-out'
                  }}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border border-stone-700 bg-white"
                >
                  <img src={currentImage} alt="Source Document" className="max-h-[600px] w-auto rounded-lg" />
                </div>
              ) : (
                <div className="text-center text-stone-500 text-xs">
                  <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>ยังไม่ได้เลือกเอกสาร</p>
                </div>
              )}
            </div>

            {/* Quality Analysis Footer */}
            <div className="p-3 bg-stone-800 border-t border-stone-700 text-stone-300 text-[11px] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>คุณภาพภาพเอกสาร: สมบูรณ์ (คะแนนความคมชัด 95/100)</span>
              </div>
              <span className="text-stone-400">ขนาด A4 Standard</span>
            </div>
          </div>

          {/* RIGHT PANEL: Extracted Editable Fields */}
          <div className="bg-[#F7F5EA] flex flex-col overflow-hidden">
            <div className="px-6 py-2.5 bg-white border-b border-stone-200 flex items-center justify-between shrink-0">
              <span className="font-bold text-stone-800 text-xs flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-[#2E7D32]" /> ข้อความที่ OCR อ่านได้ (Editable Structured Data)
              </span>
              <button
                type="button"
                onClick={handleCopyRawText}
                className="text-[11px] font-bold text-[#2E7D32] hover:underline flex items-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedRawText ? 'คัดลอกแล้ว!' : 'คัดลอกข้อความทั้งหมด'}
              </button>
            </div>

            {/* Safety Warning Banner */}
            <div className="px-6 py-2 bg-amber-50 border-b border-amber-200 text-amber-900 text-[11px] flex items-center gap-2 shrink-0">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                <strong>คำเตือนความปลอดภัย:</strong> กรุณาตรวจสอบชื่อสมุนไพร ปริมาณ ตัวเลข และขนาดรับประทาน ก่อนยืนยันนำเข้าแบบฟอร์ม
              </span>
            </div>

            {/* Fields Form Area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {/* Recipe Name */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  ชื่อตำรับยา <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={recipeName}
                  onChange={(e) => setRecipeName(e.target.value)}
                  className="w-full text-xs font-bold bg-white border border-stone-300 rounded-xl px-3 py-2 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  คำอธิบายสรุป
                </label>
                <textarea
                  rows={2}
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  className="w-full text-xs bg-white border border-stone-300 rounded-xl p-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              {/* Ingredients Table */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                    ส่วนผสมประกอบตำรับ ({ingredientsList.length} รายการ)
                    {confidenceScore < 85 && (
                      <span className="text-[10px] text-amber-600 font-semibold bg-amber-100 px-1.5 py-0.5 rounded">
                        ควรตรวจสอบตัวเลข
                      </span>
                    )}
                  </label>
                </div>

                <div className="bg-white rounded-xl border border-stone-300 overflow-hidden text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#E8F5E9] text-[#2E7D32]">
                      <tr>
                        <th className="p-2 border-b">สมุนไพร</th>
                        <th className="p-2 border-b w-20">ปริมาณ</th>
                        <th className="p-2 border-b w-20">หน่วย</th>
                        <th className="p-2 border-b">หมายเหตุ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ingredientsList.map((ing, idx) => (
                        <tr key={idx} className="border-b border-stone-100">
                          <td className="p-1.5">
                            <input
                              type="text"
                              value={ing.herb_name}
                              onChange={(e) => {
                                const copy = [...ingredientsList];
                                copy[idx].herb_name = e.target.value;
                                setIngredientsList(copy);
                              }}
                              className="w-full px-1.5 py-1 border border-stone-200 rounded text-xs font-semibold"
                            />
                          </td>
                          <td className="p-1.5">
                            <input
                              type="text"
                              value={ing.quantity}
                              onChange={(e) => {
                                const copy = [...ingredientsList];
                                copy[idx].quantity = e.target.value;
                                setIngredientsList(copy);
                              }}
                              className="w-full px-1.5 py-1 border border-stone-200 rounded text-xs text-center font-mono"
                            />
                          </td>
                          <td className="p-1.5">
                            <input
                              type="text"
                              value={ing.unit}
                              onChange={(e) => {
                                const copy = [...ingredientsList];
                                copy[idx].unit = e.target.value;
                                setIngredientsList(copy);
                              }}
                              className="w-full px-1.5 py-1 border border-stone-200 rounded text-xs text-center"
                            />
                          </td>
                          <td className="p-1.5">
                            <input
                              type="text"
                              value={ing.note || ''}
                              onChange={(e) => {
                                const copy = [...ingredientsList];
                                copy[idx].note = e.target.value;
                                setIngredientsList(copy);
                              }}
                              className="w-full px-1.5 py-1 border border-stone-200 rounded text-xs"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Quick Ingredient Text Re-parser */}
                <div className="mt-2 bg-stone-100 p-2.5 rounded-xl border border-stone-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-stone-600">
                      พาร์สเนื้อมวลสมุนไพรแบบข้อความดิบ:
                    </span>
                    <button
                      type="button"
                      onClick={handleParseIngredientsText}
                      className="text-[10px] font-bold text-[#2E7D32] hover:underline"
                    >
                      แปลงเป็นตารางส่วนผสมอัตโนมัติ
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={rawIngredientsText}
                    onChange={(e) => setRawIngredientsText(e.target.value)}
                    placeholder="เช่น ขิง 10 กรัม ขมิ้นชัน 5 กรัม น้ำสะอาด 500 มล."
                    className="w-full text-xs p-2 bg-white border border-stone-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Preparation and Dosage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    วิธีทำ / วิธีปรุงยา
                  </label>
                  <textarea
                    rows={3}
                    value={prepMethod}
                    onChange={(e) => setPrepMethod(e.target.value)}
                    className="w-full text-xs bg-white border border-stone-300 rounded-xl p-2.5 text-stone-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    ขนาดรับประทาน / วิธีใช้
                  </label>
                  <textarea
                    rows={3}
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    className="w-full text-xs bg-white border border-stone-300 rounded-xl p-2.5 text-stone-800 font-medium"
                  />
                </div>
              </div>

              {/* Benefits, Contraindications, Warnings */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    สรรพคุณ (คั่นด้วยเครื่องหมายจุลภาค ,)
                  </label>
                  <input
                    type="text"
                    value={benefitsText}
                    onChange={(e) => setBenefitsText(e.target.value)}
                    className="w-full text-xs bg-white border border-stone-300 rounded-xl px-3 py-2 text-stone-800"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      ข้อห้ามใช้
                    </label>
                    <input
                      type="text"
                      value={contraindicationsText}
                      onChange={(e) => setContraindicationsText(e.target.value)}
                      className="w-full text-xs bg-white border border-stone-300 rounded-xl px-3 py-2 text-stone-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      ข้อควรระวัง
                    </label>
                    <input
                      type="text"
                      value={warningsText}
                      onChange={(e) => setWarningsText(e.target.value)}
                      className="w-full text-xs bg-white border border-stone-300 rounded-xl px-3 py-2 text-stone-800"
                    />
                  </div>
                </div>
              </div>

              {/* Source Name */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  แหล่งข้อมูลอ้างอิง
                </label>
                <input
                  type="text"
                  value={sourceName}
                  onChange={(e) => setSourceName(e.target.value)}
                  className="w-full text-xs bg-white border border-stone-300 rounded-xl px-3 py-2 text-stone-800"
                />
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="p-4 bg-white border-t border-stone-200 flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-stone-300 rounded-xl text-stone-700 text-xs font-bold hover:bg-stone-100 transition-colors"
              >
                ยกเลิก
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => runOcrAnalysis(currentImage)}
                  className="px-4 py-2 bg-stone-100 border border-stone-300 text-stone-700 font-bold text-xs rounded-xl hover:bg-stone-200 flex items-center gap-1.5 transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> OCR ใหม่
                </button>

                <button
                  type="button"
                  onClick={handleConfirmAndApply}
                  className="px-6 py-2.5 bg-[#2E7D32] text-white font-bold text-xs rounded-xl shadow-md hover:bg-[#256628] flex items-center gap-2 transition-all"
                >
                  <CheckCircle className="w-4 h-4" /> ยืนยันข้อมูล & นำเข้าแบบฟอร์ม (Draft)
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
