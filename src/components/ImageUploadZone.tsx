import React, { useState } from 'react';
import { Upload, X, Star, Trash2, Camera, MoveUp, MoveDown, CheckCircle, Image as ImageIcon } from 'lucide-react';
import { ImageCategory, RecipeImage } from '../types';

interface ImageUploadZoneProps {
  images: RecipeImage[];
  onChange: (images: RecipeImage[]) => void;
  onOpenCamera: () => void;
}

const CATEGORY_LABELS: Record<ImageCategory, string> = {
  cover: 'ภาพหน้าปก',
  herb: 'ภาพสมุนไพร',
  ingredients: 'ภาพส่วนผสม',
  preparation: 'ขั้นตอนการทำ',
  document: 'เอกสารต้นฉบับ',
  other: 'อื่นๆ'
};

export const ImageUploadZone: React.FC<ImageUploadZoneProps> = ({
  images,
  onChange,
  onOpenCamera
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const compressImageFile = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1280;
          let width = img.width;
          let height = img.height;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressed = canvas.toDataURL('image/jpeg', 0.88);
            resolve(compressed);
          } else {
            resolve(e.target?.result as string);
          }
        };
        img.onerror = () => {
          resolve(e.target?.result as string);
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);

    const validFiles: File[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.size > 15 * 1024 * 1024) {
        setUploadError(`ไฟล์ ${file.name} มีขนาดเกิน 15MB`);
        continue;
      }
      if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
        setUploadError(`ไฟล์ ${file.name} ไม่ใช่ฟอร์แมตรูปภาพที่รองรับ (jpg, png, webp)`);
        continue;
      }
      validFiles.push(file);
    }

    if (images.length + validFiles.length > 20) {
      setUploadError('สามารถบันทึกได้สูงสุดไม่เกิน 20 รูปต่อหนึ่งตำรับ');
    }

    const newImages: RecipeImage[] = [];

    for (let index = 0; index < validFiles.length; index++) {
      const file = validFiles[index];
      const dataUrl = await compressImageFile(file);
      const isFirstImage = images.length === 0 && index === 0;

      newImages.push({
        id: `up-${Date.now()}-${index}`,
        url: dataUrl,
        storage_path: `herbal_recipes/upload/images/${file.name}`,
        filename: file.name,
        category: isFirstImage ? 'cover' : 'herb',
        is_cover: isFirstImage,
        uploaded_at: new Date().toISOString(),
        uploaded_by: 'ผู้ดูแลระบบ (Admin)'
      });
    }

    onChange([...images, ...newImages]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleSetCover = (id: string) => {
    const updated = images.map((img) => ({
      ...img,
      is_cover: img.id === id,
      category: img.id === id ? ('cover' as ImageCategory) : img.category === 'cover' ? 'herb' : img.category
    }));
    onChange(updated);
  };

  const handleChangeCategory = (id: string, category: ImageCategory) => {
    const updated = images.map((img) => {
      if (img.id === id) {
        return {
          ...img,
          category,
          is_cover: category === 'cover'
        };
      }
      return img;
    });
    onChange(updated);
  };

  const handleDeleteImage = (id: string) => {
    const filtered = images.filter((img) => img.id !== id);
    if (filtered.length > 0 && !filtered.some((img) => img.is_cover)) {
      filtered[0].is_cover = true;
      filtered[0].category = 'cover';
    }
    onChange(filtered);
  };

  const handleMoveImage = (index: number, direction: 'up' | 'down') => {
    const newIdx = direction === 'up' ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= images.length) return;

    const copy = [...images];
    const temp = copy[index];
    copy[index] = copy[newIdx];
    copy[newIdx] = temp;
    onChange(copy);
  };

  return (
    <div className="space-y-4">
      {/* Upload Buttons and Drop Area */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={onOpenCamera}
          className="flex-1 py-3 px-4 bg-white border border-[#2E7D32] text-[#2E7D32] font-bold rounded-xl text-xs shadow-xs hover:bg-[#2E7D32]/5 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Camera className="w-4 h-4" /> 📷 ถ่ายรูปจากกล้อง (Webcam / Mobile)
        </button>

        <label className="flex-1 py-3 px-4 bg-[#2E7D32] text-white font-bold rounded-xl text-xs shadow-xs hover:bg-[#256628] flex items-center justify-center gap-2 cursor-pointer transition-all">
          <Upload className="w-4 h-4" /> 📁 เลือกรูปภาพจากอุปกรณ์
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
        </label>
      </div>

      {/* Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-5 text-center transition-all ${
          isDragging
            ? 'border-[#2E7D32] bg-[#E8F5E9]/50 scale-[0.99]'
            : 'border-slate-300 bg-white/60 hover:border-slate-400'
        }`}
      >
        <ImageIcon className="w-7 h-7 text-slate-400 mx-auto mb-1.5" />
        <p className="text-xs font-semibold text-slate-700">
          ลากไฟล์รูปภาพมาวางที่นี่ หรือเลือกภาพจากคลังแนะนำด้านบน
        </p>
        <p className="text-[10px] text-slate-400 mt-0.5">
          รองรับไฟล์ JPG, PNG, WEBP ขนาดไม่เกิน 10MB ต่อไฟล์ (สูงสุด 20 ภาพต่อหนึ่งตำรับ)
        </p>
      </div>

      {uploadError && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-xs font-medium">
          {uploadError}
        </div>
      )}

      {/* Images List */}
      {images.length > 0 && (
        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs font-bold text-slate-700 border-b border-slate-200 pb-2">
            <span>รูปภาพที่บันทึกไว้ ({images.length} รายการ)</span>
            <span className="text-[10px] text-slate-400 font-normal">
              สามารถเปลี่ยนหมวดหมู่หรือกำหนดภาพหน้าปกได้
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {images.map((img, idx) => (
              <div
                key={img.id || idx}
                className={`relative bg-white rounded-xl p-2.5 border shadow-xs flex gap-3 items-center transition-all ${
                  img.is_cover ? 'border-[#C8A951] ring-2 ring-[#C8A951]/30 shadow-xs' : 'border-slate-200'
                }`}
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-100 shrink-0 relative">
                  <img src={img.url} alt="Herb item" className="w-full h-full object-cover" />
                  {img.is_cover && (
                    <span className="absolute top-1 left-1 bg-[#C8A951] text-stone-900 font-bold text-[9px] px-1.5 py-0.5 rounded shadow-xs">
                      หน้าปก
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between h-20">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block truncate">
                      {img.filename || `Image #${idx + 1}`}
                    </span>

                    {/* Category Selector */}
                    <select
                      value={img.category}
                      onChange={(e) => handleChangeCategory(img.id, e.target.value as ImageCategory)}
                      className="mt-1 w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                    >
                      <option value="cover">ภาพหน้าปก</option>
                      <option value="herb">ภาพสมุนไพร</option>
                      <option value="ingredients">ภาพส่วนผสม</option>
                      <option value="preparation">ภาพขั้นตอนการทำ</option>
                      <option value="document">ภาพเอกสารต้นฉบับ</option>
                      <option value="other">ภาพอื่นๆ</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleSetCover(img.id)}
                      className={`text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                        img.is_cover
                          ? 'text-[#C8A951]'
                          : 'text-slate-400 hover:text-[#C8A951]'
                      }`}
                    >
                      <Star className={`w-3 h-3 ${img.is_cover ? 'fill-[#C8A951]' : ''}`} />
                      {img.is_cover ? 'ภาพหน้าปก' : 'ตั้งเป็นหน้าปก'}
                    </button>

                    <div className="flex items-center gap-1 text-slate-400">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveImage(idx, 'up')}
                        className="p-1 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                        title="ขยับขึ้น"
                      >
                        <MoveUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === images.length - 1}
                        onClick={() => handleMoveImage(idx, 'down')}
                        className="p-1 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                        title="ขยับลง"
                      >
                        <MoveDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteImage(img.id)}
                        className="p-1 text-rose-400 hover:text-rose-600 ml-1 cursor-pointer"
                        title="ลบภาพ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
