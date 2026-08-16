import React from 'react';
import { HerbalCategory } from '../types';
import { Layers, ArrowRight, Leaf, Folder } from 'lucide-react';

interface CategoriesPageProps {
  categories: HerbalCategory[];
  onSelectCategory: (categoryId: string) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({
  categories,
  onSelectCategory
}) => {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-[#2E7D32] text-white p-6 sm:p-8 rounded-3xl shadow-md border border-emerald-800 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#C8A951]">
          <Layers className="w-4 h-4" />
          <span>จำแนกตามระบบการรักษา</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          หมวดหมู่ตำรับยาสมุนไพรไทย
        </h1>
        <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl">
          จัดกลุ่มยาสมุนไพรตามกลุ่มอาการ ระบบทางเดินอาหาร ระบบทางเดินหายใจ และการดูแลสุขภาพเฉพาะด้าน
        </p>
      </div>

      {/* Categories Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className="group bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-500/80 p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4 cursor-pointer transform hover:-translate-y-1"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#2E7D32] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Leaf className="w-6 h-6 text-[#2E7D32]" />
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#2E7D32] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">
                  {cat.description || 'ตำรับยาสมุนไพรในหมวดหมู่นี้'}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                {cat.recipe_count || 0} ตำรับยา
              </span>
              <div className="text-[#2E7D32] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>ค้นหาในหมวดนี้</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
