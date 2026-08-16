import React from 'react';
import { HerbalCategory, HerbalRecipe } from '../types';
import { BookOpen, AlertTriangle, ShieldCheck, Tag, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { getRecipeCoverImage, getHerbImageByContext } from '../utils/helpers';

interface RecipeCardProps {
  recipe: HerbalRecipe;
  categories: HerbalCategory[];
  onSelect: (recipe: HerbalRecipe) => void;
  showStatusBadge?: boolean;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  categories,
  onSelect,
  showStatusBadge = false
}) => {
  const category = categories.find((c) => c.id === recipe.category_id);
  const categoryName = category ? category.name : 'ทั่วไป';

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return { label: 'เผยแพร่แล้ว', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'pending_review':
        return { label: 'รอตรวจสอบ', bg: 'bg-amber-100 text-amber-800 border-amber-300' };
      case 'draft':
        return { label: 'แบบร่าง', bg: 'bg-slate-100 text-slate-700 border-slate-300' };
      case 'archived':
        return { label: 'เก็บถาวร', bg: 'bg-rose-100 text-rose-800 border-rose-300' };
      default:
        return { label: status, bg: 'bg-slate-100 text-slate-700' };
    }
  };

  const statusInfo = getStatusBadge(recipe.status);
  const coverUrl = getRecipeCoverImage(recipe.images, recipe);

  return (
    <div
      onClick={() => onSelect(recipe)}
      className="group bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-500/60 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden cursor-pointer transform hover:-translate-y-1"
    >
      {/* Card Header Image Area */}
      <div className="relative h-44 sm:h-48 w-full bg-slate-100 overflow-hidden">
        <img
          src={coverUrl}
          alt={recipe.recipe_name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = getHerbImageByContext(
              recipe.recipe_name,
              recipe.category_id,
              recipe.ingredients,
              recipe.short_description
            );
          }}
        />

        {/* Category Overlay Tag */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="bg-emerald-900/80 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-lg border border-emerald-500/30 shadow-xs flex items-center gap-1">
            <Tag className="w-3 h-3 text-[#C8A951]" />
            {categoryName}
          </span>
          {recipe.is_verified_sample && (
            <span className="bg-[#C8A951] text-[#263238] font-bold text-[10px] px-2 py-1 rounded-lg shadow-xs flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              VERIFIED
            </span>
          )}
        </div>

        {/* Status Badge for Admin View */}
        {showStatusBadge && (
          <div className="absolute top-3 right-3 z-10">
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border shadow-xs ${statusInfo.bg}`}>
              {statusInfo.label}
            </span>
          </div>
        )}
      </div>

      {/* Card Body Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          <h3 className="font-bold text-slate-800 text-base sm:text-lg group-hover:text-[#2E7D32] transition-colors leading-snug line-clamp-2">
            {recipe.recipe_name}
          </h3>

          <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
            {recipe.short_description}
          </p>
        </div>

        {/* Benefits Badges */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            สรรพคุณหลัก:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {recipe.benefits.slice(0, 3).map((benefit, idx) => (
              <span
                key={idx}
                className="bg-emerald-50 text-emerald-800 text-[11px] px-2 py-0.5 rounded-md border border-emerald-200/60 line-clamp-1 max-w-full"
              >
                {benefit}
              </span>
            ))}
            {recipe.benefits.length > 3 && (
              <span className="text-[10px] text-slate-400 self-center">
                +{recipe.benefits.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Card Footer Meta */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          {recipe.contraindications && recipe.contraindications.length > 0 ? (
            <span className="text-amber-700 flex items-center gap-1 text-[11px] font-medium bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/80">
              <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
              มีข้อห้าม/ระวัง
            </span>
          ) : (
            <span className="text-emerald-700 text-[11px] flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              มีแหล่งอ้างอิง
            </span>
          )}

          <div className="text-[#2E7D32] font-semibold text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            <span>ดูรายละเอียด</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};
